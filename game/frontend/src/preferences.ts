// Failed writes stay visible to the rest of the game for this page session.
const overrides = new Map<string, string | null>();

export const preferences = {
  getItem(key: string): string | null {
    if (overrides.has(key)) return overrides.get(key) ?? null;
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },

  setItem(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
      overrides.delete(key);
    } catch {
      overrides.set(key, value);
    }
  },

  removeItem(key: string): void {
    try {
      localStorage.removeItem(key);
      overrides.delete(key);
    } catch {
      overrides.set(key, null);
    }
  },
};
