import {createClient, type SupabaseClient} from '@supabase/supabase-js';

interface SupabaseRuntimeConfig {
  url: string;
  anonKey: string;
}

let cachedClient: SupabaseClient | null = null;
let clientPromise: Promise<SupabaseClient | null> | null = null;

/**
 * Cleans up accidental quotes, spaces, angle brackets, or Markdown link formatting in Supabase URLs.
 */
export function sanitizeSupabaseUrl(rawUrl: string): string {
  if (!rawUrl) return '';
  let cleaned = rawUrl.trim();

  // Handle Markdown link syntax like [https://xxx.supabase.co](https://xxx.supabase.co)
  const markdownMatch = cleaned.match(/\((https?:\/\/[^)\s]+)\)/);
  if (markdownMatch?.[1]) {
    cleaned = markdownMatch[1];
  }

  // Strip surrounding quotes, angle brackets, or brackets
  cleaned = cleaned.replace(/^["'`<\[]+/, '').replace(/["'`>\]]+$/, '').trim();

  // Remove trailing slashes
  cleaned = cleaned.replace(/\/+$/, '');

  if (!/^https?:\/\/.+/.test(cleaned)) {
    return '';
  }

  // Strip accidental /rest/v1 or other path suffixes so Supabase JS always gets the project root URL
  try {
    const parsed = new URL(cleaned);
    return parsed.origin;
  } catch {
    return cleaned.replace(/\/rest\/v1$/i, '');
  }
}

/**
 * Cleans accidental quotes, whitespace, or pasted labels (e.g. "publishable_key sb_publishable_...")
 * from an anon/publishable key.
 */
function sanitizeKey(rawKey: string): string {
  if (!rawKey) return '';
  const cleaned = rawKey.trim().replace(/^["'`]+/, '').replace(/["'`]+$/, '').trim();

  const publishableMatch = cleaned.match(/sb_publishable_[A-Za-z0-9_-]+/);
  if (publishableMatch?.[0]) {
    return publishableMatch[0];
  }

  const jwtMatch = cleaned.match(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/);
  if (jwtMatch?.[0]) {
    return jwtMatch[0];
  }

  return cleaned;
}

/**
 * Normalizes a guest's secret reservation codeword:
 * trims outer spaces, collapses multiple internal spaces, and lowercases.
 */
export function normalizeSecretCode(code: string): string {
  return code.trim().replace(/\s+/g, ' ').toLowerCase();
}

function getBuildTimeConfig(): SupabaseRuntimeConfig {
  const buildUrl =
    typeof __BUILD_SUPABASE_URL__ !== 'undefined' ? __BUILD_SUPABASE_URL__ : '';
  const buildKey =
    typeof __BUILD_SUPABASE_ANON_KEY__ !== 'undefined'
      ? __BUILD_SUPABASE_ANON_KEY__
      : '';

  const envUrl =
    (import.meta.env.VITE_SUPABASE_URL as string | undefined) || buildUrl || '';
  const envKey =
    (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ||
    (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ||
    buildKey ||
    '';

  return {
    url: sanitizeSupabaseUrl(envUrl),
    anonKey: sanitizeKey(envKey),
  };
}

async function fetchRuntimeConfig(): Promise<SupabaseRuntimeConfig> {
  try {
    const response = await fetch('/api/supabase-config', {
      headers: {Accept: 'application/json'},
      cache: 'no-store',
    });
    if (!response.ok) {
      return {url: '', anonKey: ''};
    }
    const data = (await response.json()) as Partial<SupabaseRuntimeConfig>;
    return {
      url: sanitizeSupabaseUrl(data.url || ''),
      anonKey: sanitizeKey(data.anonKey || ''),
    };
  } catch {
    return {url: '', anonKey: ''};
  }
}

/**
 * Lazily resolves and caches a singleton Supabase client.
 * Checks build-time env first (Vercel), then falls back to /api/supabase-config (AI Studio / Cloud Run).
 * Returns null if Supabase credentials are not configured (triggering localStorage fallback).
 */
export async function getSupabaseClient(): Promise<SupabaseClient | null> {
  if (cachedClient) {
    return cachedClient;
  }

  if (!clientPromise) {
    clientPromise = (async () => {
      let config = getBuildTimeConfig();

      if (!config.url || !config.anonKey) {
        config = await fetchRuntimeConfig();
      }

      if (!config.url || !config.anonKey) {
        return null;
      }

      cachedClient = createClient(config.url, config.anonKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
        realtime: {
          params: {
            eventsPerSecond: 5,
          },
        },
      });

      return cachedClient;
    })();
  }

  return clientPromise;
}
