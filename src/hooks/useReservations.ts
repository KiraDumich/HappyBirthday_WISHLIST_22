import {useCallback, useEffect, useRef, useState} from 'react';
import type {RealtimeChannel, SupabaseClient} from '@supabase/supabase-js';
import {getSupabaseClient, normalizeSecretCode} from '../lib/supabase';

const LOCAL_STORAGE_KEY = 'bday22_wishlist_reservations_v1';
const BROADCAST_CHANNEL_NAME = 'bday22_wishlist_sync';
const MIN_CODE_LENGTH = 2;

interface LocalReservationRecord {
  gift_id: string;
  secret_code: string;
  created_at: string;
}

export interface ActionResult {
  ok: boolean;
  error?: string;
  message?: string;
  conflict?: boolean;
}

function readLocalReservations(): Record<string, LocalReservationRecord> {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, LocalReservationRecord>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeLocalReservations(map: Record<string, LocalReservationRecord>) {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

function formatSupabaseError(err: unknown, fallback: string): string {
  const errorObj = err as {code?: string; message?: string; details?: string; status?: number} | null;
  const code = String(errorObj?.code ?? '');
  const message = String(errorObj?.message ?? '').toLowerCase();
  const status = Number(errorObj?.status ?? 0);

  if (message.includes('secret api key') || message.includes('forbidden use of secret')) {
    return 'В настройках указан Secret key (sb_secret_...). Для сайта нужен Publishable key (sb_publishable_...).';
  }

  if (status === 401 || message.includes('invalid api key') || message.includes('no api key')) {
    return 'Неверный ключ Supabase (проверь VITE_SUPABASE_ANON_KEY в настройках деплоя).';
  }

  if (code === '42501' || message.includes('row-level security') || message.includes('permission denied')) {
    return 'Supabase заблокировал запись (проверь RLS-политики таблицы reservations).';
  }

  if (code === '42P01' || code === 'PGRST205' || status === 404) {
    return 'Таблица reservations не найдена или неверный URL базы (убери /rest/v1/ в конце адреса).';
  }

  if (message.includes('failed to fetch') || message.includes('networkerror') || message.includes('load failed')) {
    return 'Не удалось подключиться к Supabase. Проверь интернет или VPN и попробуй ещё раз.';
  }

  return fallback;
}

export function useReservations() {
  const [reservedIds, setReservedIds] = useState<Set<string>>(() => new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [pendingGiftId, setPendingGiftId] = useState<string | null>(null);

  const clientRef = useRef<SupabaseClient | null>(null);
  const isRealtimeSubscribedRef = useRef(false);
  const inFlightRef = useRef(false);
  const broadcastRef = useRef<BroadcastChannel | null>(null);
  const mountedRef = useRef(true);

  const loadFromLocal = useCallback(() => {
    const map = readLocalReservations();
    setReservedIds(new Set(Object.keys(map)));
    setLoadError(null);
    setIsLoading(false);
  }, []);

  const fetchFromSupabase = useCallback(async (client: SupabaseClient, silent = false) => {
    if (!silent) {
      setIsLoading(true);
    }
    try {
      const {data, error} = await client
        .from('reservations')
        .select('gift_id');

      if (error) {
        throw error;
      }

      if (!mountedRef.current) return;
      const next = new Set<string>(
        (data ?? [])
          .map((row: {gift_id?: string}) => row.gift_id)
          .filter((id): id is string => typeof id === 'string' && id.length > 0),
      );
      setReservedIds(next);
      setLoadError(null);
    } catch (err) {
      if (!mountedRef.current) return;
      console.error('Failed to load reservations:', err);
      setLoadError(
        formatSupabaseError(
          err,
          'Не удалось загрузить актуальные брони. Попробуйте обновить список.',
        ),
      );
    } finally {
      if (mountedRef.current && !silent) {
        setIsLoading(false);
      }
    }
  }, []);

  const refreshReservations = useCallback(async () => {
    const client = clientRef.current ?? (await getSupabaseClient());
    if (client) {
      clientRef.current = client;
      await fetchFromSupabase(client, false);
    } else {
      loadFromLocal();
    }
  }, [fetchFromSupabase, loadFromLocal]);

  useEffect(() => {
    mountedRef.current = true;
    let channel: RealtimeChannel | null = null;
    let pollTimer: number | null = null;

    const handleLocalSync = () => {
      if (!mountedRef.current || clientRef.current) return;
      loadFromLocal();
    };

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'hidden') return;
      if (clientRef.current) {
        void fetchFromSupabase(clientRef.current, true);
      } else {
        loadFromLocal();
      }
    };

    const handleOnline = () => {
      if (clientRef.current) {
        void fetchFromSupabase(clientRef.current, true);
      }
    };

    async function init() {
      const client = await getSupabaseClient();
      if (!mountedRef.current) return;

      clientRef.current = client;

      if (!client) {
        // Fallback mode: localStorage + BroadcastChannel across tabs
        loadFromLocal();
        if (typeof BroadcastChannel !== 'undefined') {
          try {
            const bc = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
            bc.onmessage = handleLocalSync;
            broadcastRef.current = bc;
          } catch {
            // BroadcastChannel unavailable
          }
        }
        window.addEventListener('storage', handleLocalSync);
        return;
      }

      await fetchFromSupabase(client, false);
      if (!mountedRef.current) return;

      const uniqueChannelName = `reservations-sync-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`;

      channel = client
        .channel(uniqueChannelName)
        .on(
          'postgres_changes',
          {event: '*', schema: 'public', table: 'reservations'},
          (payload) => {
            if (!mountedRef.current) return;

            if (payload.eventType === 'INSERT') {
              const newId = (payload.new as {gift_id?: string} | null)?.gift_id;
              if (newId) {
                setReservedIds((prev) => {
                  if (prev.has(newId)) return prev;
                  const next = new Set(prev);
                  next.add(newId);
                  return next;
                });
              } else {
                void fetchFromSupabase(client, true);
              }
            } else if (payload.eventType === 'DELETE') {
              const oldId = (payload.old as {gift_id?: string} | null)?.gift_id;
              if (oldId) {
                setReservedIds((prev) => {
                  if (!prev.has(oldId)) return prev;
                  const next = new Set(prev);
                  next.delete(oldId);
                  return next;
                });
              } else {
                void fetchFromSupabase(client, true);
              }
            } else {
              void fetchFromSupabase(client, true);
            }
          },
        )
        .subscribe((status) => {
          if (!mountedRef.current) return;
          const subscribed = status === 'SUBSCRIBED';
          isRealtimeSubscribedRef.current = subscribed;

          if (subscribed) {
            // Control refetch after subscribing so nothing changed during handshake is missed
            void fetchFromSupabase(client, true);
          }
        });

      // Fallback polling every 5 seconds when WebSocket is not subscribed and tab is active
      pollTimer = window.setInterval(() => {
        if (
          mountedRef.current &&
          document.visibilityState === 'visible' &&
          !isRealtimeSubscribedRef.current &&
          clientRef.current
        ) {
          void fetchFromSupabase(clientRef.current, true);
        }
      }, 5000);
    }

    void init();

    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    window.addEventListener('focus', handleVisibilityOrFocus);
    window.addEventListener('online', handleOnline);

    return () => {
      mountedRef.current = false;
      isRealtimeSubscribedRef.current = false;

      if (pollTimer !== null) {
        window.clearInterval(pollTimer);
      }
      if (channel && clientRef.current) {
        void clientRef.current.removeChannel(channel);
      }
      if (broadcastRef.current) {
        broadcastRef.current.close();
        broadcastRef.current = null;
      }
      window.removeEventListener('storage', handleLocalSync);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      window.removeEventListener('focus', handleVisibilityOrFocus);
      window.removeEventListener('online', handleOnline);
    };
  }, [fetchFromSupabase, loadFromLocal]);

  const reserveGift = useCallback(
    async (giftId: string, rawCode: string): Promise<ActionResult> => {
      const normalized = normalizeSecretCode(rawCode);
      if (normalized.length < MIN_CODE_LENGTH) {
        return {
          ok: false,
          error: `Кодовое слово должно быть не короче ${MIN_CODE_LENGTH} символов.`,
        };
      }

      if (inFlightRef.current) {
        return {ok: false, error: 'Запрос уже выполняется, секунду...'};
      }

      inFlightRef.current = true;
      setPendingGiftId(giftId);

      try {
        const client = clientRef.current ?? (await getSupabaseClient());

        if (!client) {
          const map = readLocalReservations();
          if (map[giftId]) {
            setReservedIds((prev) => new Set(prev).add(giftId));
            return {
              ok: false,
              conflict: true,
              message:
                'Ой, этот подарок только что успел занять кто-то другой! Список уже обновлён.',
            };
          }

          map[giftId] = {
            gift_id: giftId,
            secret_code: normalized,
            created_at: new Date().toISOString(),
          };
          writeLocalReservations(map);
          broadcastRef.current?.postMessage({type: 'sync'});
          setReservedIds((prev) => new Set(prev).add(giftId));
          return {
            ok: true,
            message: 'Подарок забронирован! Не забудь своё кодовое слово.',
          };
        }

        const {error} = await client.from('reservations').insert({
          gift_id: giftId,
          secret_code: normalized,
        });

        if (error) {
          if (error.code === '23505') {
            setReservedIds((prev) => new Set(prev).add(giftId));
            return {
              ok: false,
              conflict: true,
              message:
                'Ой, этот подарок только что успел занять кто-то другой! Список уже обновлён.',
            };
          }
          throw error;
        }

        setReservedIds((prev) => new Set(prev).add(giftId));
        return {
          ok: true,
          message: 'Подарок забронирован! Не забудь своё кодовое слово.',
        };
      } catch (err) {
        console.error('Failed to reserve gift:', err);
        return {
          ok: false,
          error: formatSupabaseError(
            err,
            'Не удалось сохранить бронь. Проверь интернет и попробуй ещё раз.',
          ),
        };
      } finally {
        inFlightRef.current = false;
        setPendingGiftId(null);
      }
    },
    [],
  );

  const cancelReservation = useCallback(
    async (giftId: string, rawCode: string): Promise<ActionResult> => {
      const normalized = normalizeSecretCode(rawCode);
      if (normalized.length < MIN_CODE_LENGTH) {
        return {
          ok: false,
          error: 'Введи кодовое слово, которое указывала при бронировании.',
        };
      }

      if (inFlightRef.current) {
        return {ok: false, error: 'Запрос уже выполняется, секунду...'};
      }

      inFlightRef.current = true;
      setPendingGiftId(giftId);

      try {
        const client = clientRef.current ?? (await getSupabaseClient());

        if (!client) {
          const map = readLocalReservations();
          const record = map[giftId];
          if (!record) {
            setReservedIds((prev) => {
              const next = new Set(prev);
              next.delete(giftId);
              return next;
            });
            return {
              ok: true,
              message: 'Этот подарок уже свободен — статус обновлён.',
            };
          }

          if (normalizeSecretCode(record.secret_code) !== normalized) {
            return {
              ok: false,
              error: 'Кодовое слово не подошло. Проверь написание и попробуй снова.',
            };
          }

          delete map[giftId];
          writeLocalReservations(map);
          broadcastRef.current?.postMessage({type: 'sync'});
          setReservedIds((prev) => {
            const next = new Set(prev);
            next.delete(giftId);
            return next;
          });
          return {
            ok: true,
            message: 'Бронь снята — подарок снова свободен для других гостей.',
          };
        }

        const {data, error: selectError} = await client
          .from('reservations')
          .select('gift_id, secret_code')
          .eq('gift_id', giftId)
          .maybeSingle();

        if (selectError) {
          throw selectError;
        }

        if (!data) {
          setReservedIds((prev) => {
            const next = new Set(prev);
            next.delete(giftId);
            return next;
          });
          return {
            ok: true,
            message: 'Этот подарок уже свободен — статус обновлён.',
          };
        }

        const storedCode = normalizeSecretCode(String(data.secret_code ?? ''));
        if (storedCode !== normalized) {
          return {
            ok: false,
            error: 'Кодовое слово не подошло. Проверь написание и попробуй снова.',
          };
        }

        const {error: deleteError} = await client
          .from('reservations')
          .delete()
          .eq('gift_id', giftId);

        if (deleteError) {
          throw deleteError;
        }

        setReservedIds((prev) => {
          const next = new Set(prev);
          next.delete(giftId);
          return next;
        });

        return {
          ok: true,
          message: 'Бронь снята — подарок снова свободен для других гостей.',
        };
      } catch (err) {
        console.error('Failed to cancel reservation:', err);
        return {
          ok: false,
          error: formatSupabaseError(err, 'Не удалось снять бронь. Попробуй чуть позже.'),
        };
      } finally {
        inFlightRef.current = false;
        setPendingGiftId(null);
      }
    },
    [],
  );

  return {
    reservedIds,
    isLoading,
    loadError,
    pendingGiftId,
    reserveGift,
    cancelReservation,
    refreshReservations,
  };
}
