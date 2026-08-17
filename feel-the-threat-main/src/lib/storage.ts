/**
 * Hardened LocalStorage utility wrapper.
 * Prevents application runtime crashes caused by restricted storage access,
 * third-party iframe cookie policies, private browsing modes, or DOMExceptions.
 */

const memoryStore: Record<string, string> = {};

function isLocalStorageAvailable(): boolean {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return false;
    }
    const testKey = "__phisplay_storage_test__";
    window.localStorage.setItem(testKey, testKey);
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

const hasStorage = isLocalStorageAvailable();

export const safeLocalStorage = {
  getItem(key: string, defaultValue: string | null = null): string | null {
    try {
      if (hasStorage) {
        return window.localStorage.getItem(key) ?? defaultValue;
      }
      return memoryStore[key] ?? defaultValue;
    } catch {
      return memoryStore[key] ?? defaultValue;
    }
  },

  setItem(key: string, value: string): void {
    try {
      if (hasStorage) {
        window.localStorage.setItem(key, value);
      } else {
        memoryStore[key] = value;
      }
    } catch {
      memoryStore[key] = value;
    }
  },

  removeItem(key: string): void {
    try {
      if (hasStorage) {
        window.localStorage.removeItem(key);
      } else {
        delete memoryStore[key];
      }
    } catch {
      delete memoryStore[key];
    }
  },

  getKeys(): string[] {
    try {
      if (hasStorage) {
        return Object.keys(window.localStorage);
      }
      return Object.keys(memoryStore);
    } catch {
      return Object.keys(memoryStore);
    }
  },
};
