import { Request } from 'express'

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  oauth_provider: string
  oauth_id: string
  created_at: Date
  updated_at: Date
}

export interface AuthRequest extends Request {
  user?: User
}

export interface JWTPayload {
  userId: string
  email: string
}

export interface OAuthTokenResponse {
  access_token: string
  id_token?: string
  expires_in: number
  token_type: string
}

export interface OAuthUserInfo {
  id: string
  email: string
  name: string
  picture?: string
}
