import { getDB } from '../db';
import { Cow } from '../types';

export const CowRepo = {
  async add(cow: Cow): Promise<number> {
    const db = await getDB();
    const result = await db.runAsync(
      \`INSERT INTO cows (name, tag_number, breed, age, color, village, owner_name, phone, image_uri) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)\`,
      [cow.name, cow.tag_number, cow.breed || '', cow.age || '', cow.color || '', cow.village || '', cow.owner_name || '', cow.phone || '', cow.image_uri || '']
    );
    return result.lastInsertRowId;
  },

  async getAll(options: { search?: string, village?: string } = {}): Promise<Cow[]> {
    const db = await getDB();
    let query = 'SELECT * FROM cows WHERE is_deleted = 0';
    const params: any[] = [];

    if (options.search) {
      query += ' AND (name LIKE ? OR tag_number LIKE ?)';
      params.push(\`%\${options.search}%\`, \`%\${options.search}%\`);
    }

    if (options.village) {
      query += ' AND village = ?';
      params.push(options.village);
    }

    query += ' ORDER BY created_at DESC';
    return await db.getAllAsync<Cow>(query, params);
  },

  async getById(id: number): Promise<Cow | null> {
    const db = await getDB();
    return await db.getFirstAsync<Cow>('SELECT * FROM cows WHERE id = ?', [id]);
  },

  async update(id: number, cow: Partial<Cow>): Promise<void> {
    const db = await getDB();
    await db.runAsync(
      \`UPDATE cows SET 
        name = COALESCE(?, name),
        tag_number = COALESCE(?, tag_number),
        breed = COALESCE(?, breed),
        age = COALESCE(?, age),
        color = COALESCE(?, color),
        village = COALESCE(?, village),
        owner_name = COALESCE(?, owner_name),
        phone = COALESCE(?, phone),
        image_uri = COALESCE(?, image_uri),
        updated_at = CURRENT_TIMESTAMP
       WHERE id = ?\`,
      [cow.name, cow.tag_number, cow.breed, cow.age, cow.color, cow.village, cow.owner_name, cow.phone, cow.image_uri, id]
    );
  },

  async softDelete(id: number): Promise<void> {
    const db = await getDB();
    await db.runAsync('UPDATE cows SET is_deleted = 1, deleted_at = CURRENT_TIMESTAMP WHERE id = ?', [id]);
  },

  async restore(id: number): Promise<void> {
    const db = await getDB();
    await db.runAsync('UPDATE cows SET is_deleted = 0, deleted_at = NULL WHERE id = ?', [id]);
  },

  async getVillages(): Promise<string[]> {
    const db = await getDB();
    const result = await db.getAllAsync<{ village: string }>('SELECT DISTINCT village FROM cows WHERE is_deleted = 0 AND village != ""');
    return result.map(r => r.village);
  }
};
