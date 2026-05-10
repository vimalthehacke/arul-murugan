import { getDB } from '../db';
import { Reminder } from '../types';

export const ReminderRepo = {
  async add(reminder: Reminder): Promise<number> {
    const db = await getDB();
    const result = await db.runAsync(
      \`INSERT INTO reminders (title, description, remind_at, is_completed, type, ref_id) 
       VALUES (?, ?, ?, ?, ?, ?)\`,
      [reminder.title, reminder.description || '', reminder.remind_at, reminder.is_completed || 0, reminder.type, reminder.ref_id || null]
    );
    return result.lastInsertRowId;
  },

  async getUpcoming(): Promise<Reminder[]> {
    const db = await getDB();
    return await db.getAllAsync<Reminder>(
      'SELECT * FROM reminders WHERE is_completed = 0 AND remind_at >= CURRENT_TIMESTAMP ORDER BY remind_at ASC'
    );
  },

  async markAsCompleted(id: number): Promise<void> {
    const db = await getDB();
    await db.runAsync('UPDATE reminders SET is_completed = 1 WHERE id = ?', [id]);
  }
};
