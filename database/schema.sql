-- DriveWise (Carma) Database Schema
-- Cloudflare D1 (SQLite) Database

-- Users table: Store user profiles and financial information
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    income REAL NOT NULL,
    credit_score INTEGER NOT NULL CHECK (credit_score >= 300 AND credit_score <= 850),
    preferences TEXT, -- JSON string for storing user preferences
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Sessions table: Track financing simulations and user activity
CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    plan_type TEXT NOT NULL CHECK (plan_type IN ('financing', 'leasing', 'cash')),
    monthly_payment REAL NOT NULL,
    interest_rate REAL NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Recommendations table: Store car recommendations and user interactions
CREATE TABLE IF NOT EXISTS recommendations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    model_name TEXT NOT NULL,
    budget_range TEXT NOT NULL,
    lifestyle_tag TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_created_at ON sessions(created_at);
CREATE INDEX IF NOT EXISTS idx_recommendations_lifestyle ON recommendations(lifestyle_tag);
CREATE INDEX IF NOT EXISTS idx_recommendations_model ON recommendations(model_name);
CREATE INDEX IF NOT EXISTS idx_users_credit_score ON users(credit_score);