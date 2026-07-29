// lib/rate-limit.ts
const requests = new Map<string, { count: number; reset: number }>();

const WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS = 20;

export function rateLimit(ip: string) {
    const now = Date.now();

    const current = requests.get(ip);

    if (!current || current.reset < now) {
        requests.set(ip, {
            count: 1,
            reset: now + WINDOW_MS,
        });

        return true;
    }

    if (current.count >= MAX_REQUESTS) {
        return false;
    }

    current.count++;

    return true;
}