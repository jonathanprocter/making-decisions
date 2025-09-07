#!/usr/bin/env node

/**
 * Database Initialization Script
 * Creates and initializes the SQLite database with required tables
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// Database path
const DB_PATH = path.join(__dirname, '..', 'database.db');

// Create or connect to database
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Error opening database:', err);
    process.exit(1);
  }
  console.log('✅ Connected to SQLite database');
});

// Initialize database schema
function initializeDatabase() {
  db.serialize(() => {
    // Create users table
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        name TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `, (err) => {
      if (err) {
        console.error('Error creating users table:', err);
      } else {
        console.log('✅ Users table created/verified');
      }
    });

    // Create decisions table
    db.run(`
      CREATE TABLE IF NOT EXISTS decisions (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        model_id TEXT NOT NULL,
        title TEXT NOT NULL,
        inputs TEXT NOT NULL,
        outputs TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `, (err) => {
      if (err) {
        console.error('Error creating decisions table:', err);
      } else {
        console.log('✅ Decisions table created/verified');
      }
    });

    // Create sessions table for persistent sessions
    db.run(`
      CREATE TABLE IF NOT EXISTS sessions (
        sid TEXT PRIMARY KEY,
        sess TEXT NOT NULL,
        expired DATETIME NOT NULL
      )
    `, (err) => {
      if (err) {
        console.error('Error creating sessions table:', err);
      } else {
        console.log('✅ Sessions table created/verified');
      }
    });

    // Create decision_history table for tracking changes
    db.run(`
      CREATE TABLE IF NOT EXISTS decision_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        decision_id INTEGER NOT NULL,
        user_id INTEGER NOT NULL,
        action TEXT NOT NULL,
        changes TEXT,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (decision_id) REFERENCES decisions(id) ON DELETE CASCADE,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `, (err) => {
      if (err) {
        console.error('Error creating decision_history table:', err);
      } else {
        console.log('✅ Decision history table created/verified');
      }
    });

    // Create decision_templates table for saved templates
    db.run(`
      CREATE TABLE IF NOT EXISTS decision_templates (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        model_id TEXT NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        template_data TEXT,
        is_public BOOLEAN DEFAULT 0,
        usage_count INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `, (err) => {
      if (err) {
        console.error('Error creating decision_templates table:', err);
      } else {
        console.log('✅ Decision templates table created/verified');
      }
    });

    // Create analytics table for tracking usage
    db.run(`
      CREATE TABLE IF NOT EXISTS analytics (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        event_type TEXT NOT NULL,
        event_data TEXT,
        ip_address TEXT,
        user_agent TEXT,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
      )
    `, (err) => {
      if (err) {
        console.error('Error creating analytics table:', err);
      } else {
        console.log('✅ Analytics table created/verified');
      }
    });

    // Create indexes for better performance
    const indexes = [
      'CREATE INDEX IF NOT EXISTS idx_users_email ON users(email)',
      'CREATE INDEX IF NOT EXISTS idx_users_username ON users(username)',
      'CREATE INDEX IF NOT EXISTS idx_decisions_user_id ON decisions(user_id)',
      'CREATE INDEX IF NOT EXISTS idx_decisions_model_id ON decisions(model_id)',
      'CREATE INDEX IF NOT EXISTS idx_decisions_status ON decisions(status)',
      'CREATE INDEX IF NOT EXISTS idx_decisions_created_at ON decisions(created_at)',
      'CREATE INDEX IF NOT EXISTS idx_decision_history_decision_id ON decision_history(decision_id)',
      'CREATE INDEX IF NOT EXISTS idx_decision_templates_user_id ON decision_templates(user_id)',
      'CREATE INDEX IF NOT EXISTS idx_analytics_user_id ON analytics(user_id)',
      'CREATE INDEX IF NOT EXISTS idx_analytics_timestamp ON analytics(timestamp)'
    ];

    indexes.forEach((indexQuery, index) => {
      db.run(indexQuery, (err) => {
        if (err) {
          console.error(`Error creating index ${index + 1}:`, err);
        } else {
          console.log(`✅ Index ${index + 1} created/verified`);
        }
      });
    });

    // Add triggers for updated_at columns
    const triggers = [
      `CREATE TRIGGER IF NOT EXISTS update_users_updated_at 
       AFTER UPDATE ON users 
       BEGIN 
         UPDATE users SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id; 
       END`,
      `CREATE TRIGGER IF NOT EXISTS update_decisions_updated_at 
       AFTER UPDATE ON decisions 
       BEGIN 
         UPDATE decisions SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id; 
       END`,
      `CREATE TRIGGER IF NOT EXISTS update_decision_templates_updated_at 
       AFTER UPDATE ON decision_templates 
       BEGIN 
         UPDATE decision_templates SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id; 
       END`
    ];

    triggers.forEach((triggerQuery, index) => {
      db.run(triggerQuery, (err) => {
        if (err) {
          console.error(`Error creating trigger ${index + 1}:`, err);
        } else {
          console.log(`✅ Trigger ${index + 1} created/verified`);
        }
      });
    });
  });
}

// Run initialization
console.log('🚀 Starting database initialization...');
initializeDatabase();

// Close database connection after a delay to ensure all operations complete
setTimeout(() => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err);
    } else {
      console.log('✅ Database initialization complete!');
      console.log('📁 Database location:', DB_PATH);
    }
  });
}, 2000);