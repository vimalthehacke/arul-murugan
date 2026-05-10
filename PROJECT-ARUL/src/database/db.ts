import * as SQLite from 'expo-sqlite';

const DB_NAME = 'artificial_insemination_v1.db';
const SCHEMA_VERSION = 1;

export const getDB = async () => {
  return await SQLite.openDatabaseAsync(DB_NAME);
};

export const initDB = async () => {
  const db = await getDB();
  
  // Enable WAL mode and Foreign Keys
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
  `);

  // Create Tables with Soft Delete (is_deleted/deleted_at)
  await db.execAsync(`
    -- Cows Table
    CREATE TABLE IF NOT EXISTS cows (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      tag_number TEXT UNIQUE NOT NULL,
      breed TEXT,
      age TEXT,
      color TEXT,
      village TEXT,
      owner_name TEXT,
      phone TEXT,
      image_uri TEXT,
      is_deleted INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      deleted_at DATETIME
    );

    -- Insemination Records Table
    CREATE TABLE IF NOT EXISTS insemination_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      cow_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      semen_batch TEXT,
      bull_id TEXT,
      technician_name TEXT,
      status TEXT DEFAULT 'pending',
      pregnancy_result TEXT DEFAULT 'pending', -- pending, positive, negative
      pregnancy_check_date TEXT,
      expected_calving_date TEXT,
      calf_image_uri TEXT,
      notes TEXT,
      is_deleted INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      deleted_at DATETIME,
      FOREIGN KEY (cow_id) REFERENCES cows (id) ON DELETE CASCADE
    );

    -- Reminders Table
    CREATE TABLE IF NOT EXISTS reminders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      remind_at DATETIME NOT NULL,
      is_completed INTEGER DEFAULT 0,
      type TEXT, -- e.g., 'PD_CHECK', 'DRY_OFF', 'CALVING'
      ref_id INTEGER, -- link to cow or insemination
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Settings Table
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    -- Deleted Records Tracking (for restoration audit)
    CREATE TABLE IF NOT EXISTS deleted_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      table_name TEXT NOT NULL,
      original_id INTEGER NOT NULL,
      data_json TEXT NOT NULL,
      deleted_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Backups Tracking
    CREATE TABLE IF NOT EXISTS backups (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT NOT NULL,
      size_bytes INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Indices for Performance
    CREATE INDEX IF NOT EXISTS idx_cows_tag ON cows (tag_number);
    CREATE INDEX IF NOT EXISTS idx_cows_deleted ON cows (is_deleted);
    CREATE INDEX IF NOT EXISTS idx_insem_cow_id ON insemination_records (cow_id);
    CREATE INDEX IF NOT EXISTS idx_insem_date ON insemination_records (date);
    CREATE INDEX IF NOT EXISTS idx_reminders_date ON reminders (remind_at);
  `);
};
