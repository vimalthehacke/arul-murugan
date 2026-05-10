import { getDB } from '../db';

export const SettingsRepo = {
  async set(key: string, value: string): Promise<void> {
    const db = await getDB();
    await db.runAsync(
      'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = ?',
      [key, value, value]
    );
  },

  async get(key: string): Promise<string | null> {
    const db = await getDB();
    const result = await db.getFirstAsync<{ value: string }>(
      'SELECT value FROM settings WHERE key = ?',
      [key]
    );
    return result ? result.value : null;
  }
};
