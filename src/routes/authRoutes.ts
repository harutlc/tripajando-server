import { Router } from 'express'
import { handleOAuthCallback, getCurrentUser, logout } from '../controllers/authController'
import { authenticate } from '../middleware/auth'

const router = Router()

router.post('/oauth/callback', handleOAuthCallback)
router.get('/me', authenticate, getCurrentUser)
router.post('/logout', authenticate, logout)

export default router
