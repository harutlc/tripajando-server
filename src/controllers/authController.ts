import { Response } from 'express'
import { AuthRequest } from '../types'
import { oauthService } from '../services/oauthService'
import { authService } from '../services/authService'
import { AppError, asyncHandler } from '../middleware/errorHandler'

export const handleOAuthCallback = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const { code } = req.body

    if (!code) {
      throw new AppError('Authorization code is required', 400)
    }

    // Exchange code for token
    const tokenResponse = await oauthService.exchangeCodeForToken(code)

    // Get user info
    const oauthUser = await oauthService.getUserInfo(tokenResponse.access_token)

    // Find or create user in database
    const user = await authService.findOrCreateUser(oauthUser)

    // Generate JWT
    const token = authService.generateToken(user.id, user.email)

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
      },
    })
  }
)

export const getCurrentUser = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    if (!req.user) {
      throw new AppError('User not authenticated', 401)
    }

    res.json({
      id: req.user.id,
      email: req.user.email,
      name: req.user.name,
      avatar: req.user.avatar,
    })
  }
)

export const logout = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    // In a JWT-based system, logout is primarily handled client-side
    // But you could implement token blacklisting here if needed
    res.json({ message: 'Logged out successfully' })
  }
)
