// Простой in-memory rate limiter для serverless (Vercel)
// В продакшене с несколькими инстансами лучше Redis/Upstash

type RateEntry = {
  count: number;
  resetAt: number;
};

const store = new Map<string, RateEntry>();

const WINDOW_MS = 60_000; // 1 минута
const MAX_REQUESTS = 5; // 5 заявок в минуту с одного IP

export function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = store.get(ip);

  if (!entry || now > entry.resetAt) {
    store.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  if (entry.count >= MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

export function getRateLimitHeaders() {
  return {
    'X-RateLimit-Limit': String(MAX_REQUESTS),
    'X-RateLimit-Window': String(WINDOW_MS / 1000),
  };
}

// Очистка старых записей раз в 5 минут
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of store.entries()) {
    if (now > entry.resetAt) {
      store.delete(key);
    }
  }
}, 5 * 60_000);