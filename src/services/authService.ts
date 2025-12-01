import jwt from 'jsonwebtoken'
import { db } from '../config/database'
import { User, OAuthUserInfo } from '../types'

class AuthService {
  generateToken(userId: string, email: string): string {
    return jwt.sign(
      { userId, email },
      process.env.JWT_SECRET as string,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    )
  }

  async findOrCreateUser(oauthUser: OAuthUserInfo): Promise<User> {
    // Check if user exists
    const existingUser = await db.query(
      'SELECT * FROM users WHERE oauth_provider = $1 AND oauth_id = $2',
      ['google', oauthUser.id]
    )

    if (existingUser.rows.length > 0) {
      return existingUser.rows[0]
    }

    // Create new user
    const newUser = await db.query(
      `INSERT INTO users (email, name, avatar, oauth_provider, oauth_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [oauthUser.email, oauthUser.name, oauthUser.picture, 'google', oauthUser.id]
    )

    return newUser.rows[0]
  }

  async getUserById(userId: string): Promise<User | null> {
    const result = await db.query(
      'SELECT id, email, name, avatar, oauth_provider, oauth_id, created_at, updated_at FROM users WHERE id = $1',
      [userId]
    )

    return result.rows.length > 0 ? result.rows[0] : null
  }
}

export const authService = new AuthService()
