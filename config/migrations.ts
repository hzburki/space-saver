// // Create media table
// await db.execAsync(`
//         CREATE TABLE IF NOT EXISTS media (
//           id INTEGER PRIMARY KEY AUTOINCREMENT,
//           url TEXT NOT NULL,
//           timestamp INTEGER NOT NULL,
//           size_in_bytes INTEGER NOT NULL,
//           type TEXT NOT NULL CHECK(type IN ('image', 'video')),
//           status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending', 'kept', 'deleted')),
//           updated_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
//           created_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now'))
//         );
//       `);

// // Create user_session table
// await db.execAsync(`
//         CREATE TABLE IF NOT EXISTS user_session (
//           id INTEGER PRIMARY KEY AUTOINCREMENT,
//           media_deleted INTEGER NOT NULL DEFAULT 0,
//           media_kept INTEGER NOT NULL DEFAULT 0,
//           media_deleted_bytes INTEGER NOT NULL DEFAULT 0,
//           session_start INTEGER NOT NULL,
//           session_end INTEGER,
//           session_date TEXT NOT NULL,
//           created_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
//           deleted_at INTEGER
//         );
//       `);

// // Create session_activity table
// await db.execAsync(`
//         CREATE TABLE IF NOT EXISTS session_activity (
//           id INTEGER PRIMARY KEY AUTOINCREMENT,
//           media_id INTEGER NOT NULL,
//           user_session_id INTEGER NOT NULL,
//           action TEXT NOT NULL CHECK(action IN ('keep', 'delete')),
//           created_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
//           updated_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
//           FOREIGN KEY (media_id) REFERENCES media(id),
//           FOREIGN KEY (user_session_id) REFERENCES user_session(id)
//         );
//       `);
//     }

// // Create app_state table (single row table for app state tracking)
// await db.execAsync(`
//         CREATE TABLE IF NOT EXISTS app_state (
//           id INTEGER PRIMARY KEY DEFAULT 1 CHECK(id = 1),
//           last_media_download_timestamp INTEGER,
//           created_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
//           updated_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now'))
//         );
//       `);

// // Insert initial app_state row if it doesn't exist
// await db.execAsync(`
//         INSERT OR IGNORE INTO app_state (id, last_media_download_timestamp)
//         VALUES (1, NULL);
//       `);

// // Create monthly_media_count table to track media counts per month
// await db.execAsync(`
//     CREATE TABLE IF NOT EXISTS monthly_media_count (
//       id INTEGER PRIMARY KEY AUTOINCREMENT,
//       year INTEGER NOT NULL,
//       month INTEGER NOT NULL CHECK(month >= 0 AND month <= 11),
//       count INTEGER NOT NULL DEFAULT 0,
//       updated_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
//       created_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
//       UNIQUE(year, month)
//     );
//   `);

// // Create index for faster lookups
// await db.execAsync(`
//     CREATE INDEX IF NOT EXISTS idx_monthly_media_count_year_month 
//     ON monthly_media_count(year, month);
//   `);