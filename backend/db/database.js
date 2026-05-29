const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, 'docvault.sqlite');
const db = new Database(DB_PATH);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS documents (
    id TEXT PRIMARY KEY,
    original_name TEXT NOT NULL,
    stored_name TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    size INTEGER NOT NULL,
    upload_date TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'complete'
  );

  CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY,
    message TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('success', 'error', 'info')),
    read INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );
`);

// Document queries
const docQueries = {
  insert: db.prepare(`
    INSERT INTO documents (id, original_name, stored_name, mime_type, size, upload_date, status)
    VALUES (@id, @original_name, @stored_name, @mime_type, @size, @upload_date, @status)
  `),
  findAll: db.prepare(`SELECT * FROM documents ORDER BY upload_date DESC`),
  findById: db.prepare(`SELECT * FROM documents WHERE id = ?`),
  delete: db.prepare(`DELETE FROM documents WHERE id = ?`),
};

// Notification queries
const notifQueries = {
  insert: db.prepare(`
    INSERT INTO notifications (id, message, type, read, created_at)
    VALUES (@id, @message, @type, 0, @created_at)
  `),
  findAll: db.prepare(`SELECT * FROM notifications ORDER BY created_at DESC`),
  findUnreadCount: db.prepare(`SELECT COUNT(*) as count FROM notifications WHERE read = 0`),
  markRead: db.prepare(`UPDATE notifications SET read = 1 WHERE id = ?`),
  markAllRead: db.prepare(`UPDATE notifications SET read = 1`),
  delete: db.prepare(`DELETE FROM notifications WHERE id = ?`),
};

module.exports = { db, docQueries, notifQueries };
