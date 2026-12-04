/** Storage is browser-only. Keep failed writes in a per-tab overlay, never in SSR memory. */
const pending = new Map<string, string | null>();

export const safeLocalStorage = {
  getItem(key: string, defaultValue: string | null = null): string | null {
    if (typeof window === "undefined") return defaultValue;
    if (pending.has(key)) return pending.get(key) ?? defaultValue;
    try {
      return window.localStorage.getItem(key) ?? defaultValue;
    } catch {
      return defaultValue;
    }
  },
  setItem(key: string, value: string): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(key, value);
      pending.delete(key);
    } catch {
      pending.set(key, value);
    }
  },
  removeItem(key: string): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(key);
      pending.delete(key);
    } catch {
      pending.set(key, null);
    }
  },
  getKeys(): string[] {
    if (typeof window === "undefined") return [];
    const keys = new Set<string>();
    try {
      for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i);
        if (key !== null) keys.add(key);
      }
    } catch {
      /* Storage may be blocked. Include this tab's fallback entries. */
    }
    for (const [key, value] of pending) {
      if (value === null) keys.delete(key);
      else keys.add(key);
    }
    return [...keys];
  },
};
