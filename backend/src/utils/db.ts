/**
 * Database Utilities
 * Helper functions for Cloudflare D1 operations
 * 
 * Database schema includes:
 * - users: Store user profiles (income, credit_score, preferences)
 * - sessions: Track financing simulations and user activity
 * - recommendations: Store car recommendations and history
 */

// Type definitions for database records
export interface User {
  id: number;
  name: string;
  income: number;
  credit_score: number;
  preferences: string;
  created_at: string;
}

export interface Session {
  id: number;
  user_id: number;
  plan_type: string;
  monthly_payment: number;
  interest_rate: number;
  created_at: string;
}

export interface Recommendation {
  id: number;
  model_name: string;
  budget_range: string;
  lifestyle_tag: string;
  created_at: string;
}

/**
 * Create a new user
 */
export async function createUser(
  db: D1Database,
  name: string,
  income: number,
  creditScore: number,
  preferences: string
): Promise<D1Result> {
  try {
    const result = await db
      .prepare(
        `INSERT INTO users (name, income, credit_score, preferences, created_at) 
         VALUES (?, ?, ?, ?, datetime('now'))`
      )
      .bind(name, income, creditScore, preferences)
      .run();

    return result;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

/**
 * Get user by ID
 */
export async function getUserById(db: D1Database, id: number): Promise<User | null> {
  try {
    const result = await db
      .prepare('SELECT * FROM users WHERE id = ?')
      .bind(id)
      .first<User>();

    return result;
  } catch (error) {
    console.error('Error getting user:', error);
    throw error;
  }
}

/**
 * Get all users
 */
export async function getAllUsers(db: D1Database): Promise<User[]> {
  try {
    const result = await db
      .prepare('SELECT * FROM users ORDER BY created_at DESC')
      .all<User>();

    return result.results || [];
  } catch (error) {
    console.error('Error getting all users:', error);
    throw error;
  }
}

/**
 * Update user profile
 */
export async function updateUser(
  db: D1Database,
  id: number,
  updates: Partial<Omit<User, 'id' | 'created_at'>>
): Promise<D1Result> {
  try {
    const fields = Object.keys(updates);
    const values = Object.values(updates);
    
    const setClause = fields.map((field) => `${field} = ?`).join(', ');
    
    const result = await db
      .prepare(`UPDATE users SET ${setClause} WHERE id = ?`)
      .bind(...values, id)
      .run();

    return result;
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
}

/**
 * Save a financing session
 */
export async function saveSession(
  db: D1Database,
  data: {
    userId: number;
    planType: string;
    monthlyPayment: number;
    interestRate: number;
  }
): Promise<D1Result> {
  try {
    const { userId, planType, monthlyPayment, interestRate } = data;

    const result = await db
      .prepare(
        `INSERT INTO sessions (user_id, plan_type, monthly_payment, interest_rate, created_at) 
         VALUES (?, ?, ?, ?, datetime('now'))`
      )
      .bind(userId, planType, monthlyPayment, interestRate)
      .run();

    return result;
  } catch (error) {
    console.error('Error saving session:', error);
    throw error;
  }
}

/**
 * Get user sessions (history)
 */
export async function getUserSessions(
  db: D1Database,
  userId: number,
  limit: number = 10
): Promise<Session[]> {
  try {
    const result = await db
      .prepare(
        `SELECT * FROM sessions 
         WHERE user_id = ? 
         ORDER BY created_at DESC 
         LIMIT ?`
      )
      .bind(userId, limit)
      .all<Session>();

    return result.results || [];
  } catch (error) {
    console.error('Error getting user sessions:', error);
    throw error;
  }
}

/**
 * Get all sessions for analytics
 */
export async function getAllSessions(
  db: D1Database,
  limit: number = 50
): Promise<Session[]> {
  try {
    const result = await db
      .prepare(
        `SELECT * FROM sessions 
         ORDER BY created_at DESC 
         LIMIT ?`
      )
      .bind(limit)
      .all<Session>();

    return result.results || [];
  } catch (error) {
    console.error('Error getting all sessions:', error);
    throw error;
  }
}

/**
 * Save a car recommendation to history
 */
export async function saveRecommendation(
  db: D1Database,
  modelName: string,
  budgetRange: string,
  lifestyleTag: string
): Promise<D1Result> {
  try {
    const result = await db
      .prepare(
        `INSERT INTO recommendations (model_name, budget_range, lifestyle_tag, created_at) 
         VALUES (?, ?, ?, datetime('now'))`
      )
      .bind(modelName, budgetRange, lifestyleTag)
      .run();

    return result;
  } catch (error) {
    console.error('Error saving recommendation:', error);
    throw error;
  }
}

/**
 * Get all recommendations
 */
export async function getAllRecommendations(
  db: D1Database,
  limit: number = 20
): Promise<Recommendation[]> {
  try {
    const result = await db
      .prepare(
        `SELECT * FROM recommendations 
         ORDER BY created_at DESC 
         LIMIT ?`
      )
      .bind(limit)
      .all<Recommendation>();

    return result.results || [];
  } catch (error) {
    console.error('Error getting recommendations:', error);
    throw error;
  }
}

/**
 * Get popular car models (most recommended)
 */
export async function getPopularModels(
  db: D1Database,
  limit: number = 5
): Promise<Array<{ model_name: string; count: number }>> {
  try {
    const result = await db
      .prepare(
        `SELECT model_name, COUNT(*) as count 
         FROM recommendations 
         GROUP BY model_name 
         ORDER BY count DESC 
         LIMIT ?`
      )
      .bind(limit)
      .all<{ model_name: string; count: number }>();

    return result.results || [];
  } catch (error) {
    console.error('Error getting popular models:', error);
    throw error;
  }
}

/**
 * Delete old sessions (data cleanup)
 */
export async function cleanupOldSessions(
  db: D1Database,
  daysToKeep: number = 90
): Promise<D1Result> {
  try {
    const result = await db
      .prepare(
        `DELETE FROM sessions 
         WHERE created_at < datetime('now', '-' || ? || ' days')`
      )
      .bind(daysToKeep)
      .run();

    return result;
  } catch (error) {
    console.error('Error cleaning up sessions:', error);
    throw error;
  }
}

/**
 * Get database statistics
 */
export async function getStats(db: D1Database): Promise<{
  totalUsers: number;
  totalSessions: number;
  totalRecommendations: number;
}> {
  try {
    const users = await db.prepare('SELECT COUNT(*) as count FROM users').first<{ count: number }>();
    const sessions = await db.prepare('SELECT COUNT(*) as count FROM sessions').first<{ count: number }>();
    const recommendations = await db.prepare('SELECT COUNT(*) as count FROM recommendations').first<{ count: number }>();

    return {
      totalUsers: users?.count || 0,
      totalSessions: sessions?.count || 0,
      totalRecommendations: recommendations?.count || 0,
    };
  } catch (error) {
    console.error('Error getting stats:', error);
    throw error;
  }
}