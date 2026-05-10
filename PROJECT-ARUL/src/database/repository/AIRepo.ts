import { getDB } from '../db';
import { InseminationRecord } from '../types';
import dayjs from 'dayjs';

export const InseminationRepo = {
  async add(record: InseminationRecord): Promise<number> {
    const db = await getDB();
    
    // Calculate Smart Dates
    const aiDate = dayjs(record.date);
    const pdDate = aiDate.add(90, 'day').format('YYYY-MM-DD');
    const calvingDate = aiDate.add(285, 'day').format('YYYY-MM-DD');

    const result = await db.runAsync(
      \`INSERT INTO insemination_records (
        cow_id, date, semen_batch, bull_id, technician_name, status, 
        pregnancy_check_date, expected_calving_date, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)\`,
      [
        record.cow_id, record.date, record.semen_batch || '', 
        record.bull_id || '', record.technician_name || '', record.status,
        pdDate, calvingDate, record.notes || ''
      ]
    );
    return result.lastInsertRowId;
  },

  async getByCowId(cowId: number): Promise<InseminationRecord[]> {
    const db = await getDB();
    return await db.getAllAsync<InseminationRecord>(
      'SELECT * FROM insemination_records WHERE cow_id = ? AND is_deleted = 0 ORDER BY date DESC',
      [cowId]
    );
  },

  async updateResult(id: number, result: 'positive' | 'negative', notes?: string): Promise<void> {
    const db = await getDB();
    await db.runAsync(
      'UPDATE insemination_records SET pregnancy_result = ?, notes = COALESCE(?, notes), updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [result, notes || null, id]
    );
  },

  async softDelete(id: number): Promise<void> {
    const db = await getDB();
    await db.runAsync(
      'UPDATE insemination_records SET is_deleted = 1, deleted_at = CURRENT_TIMESTAMP WHERE id = ?',
      [id]
    );
  },

  async getAll(): Promise<InseminationRecord[]> {
    const db = await getDB();
    return await db.getAllAsync<InseminationRecord>(
      'SELECT * FROM insemination_records WHERE is_deleted = 0 ORDER BY date DESC'
    );
  },

  async getById(id: number): Promise<InseminationRecord | null> {
    const db = await getDB();
    return await db.getFirstAsync<InseminationRecord>(
      'SELECT * FROM insemination_records WHERE id = ?',
      [id]
    );
  }
};
