import axios from 'axios'
import { OAuthTokenResponse, OAuthUserInfo } from '../types'

class OAuthService {
  private clientId: string
  private clientSecret: string
  private redirectUri: string

  constructor() {
    this.clientId = process.env.OAUTH_CLIENT_ID || ''
    this.clientSecret = process.env.OAUTH_CLIENT_SECRET || ''
    this.redirectUri = process.env.OAUTH_REDIRECT_URI || ''
  }

  async exchangeCodeForToken(code: string): Promise<OAuthTokenResponse> {
    try {
      const response = await axios.post('https://oauth2.googleapis.com/token', {
        code,
        client_id: this.clientId,
        client_secret: this.clientSecret,
        redirect_uri: this.redirectUri,
        grant_type: 'authorization_code',
      })

      return response.data
    } catch (error) {
      console.error('OAuth token exchange error:', error)
      throw new Error('Failed to exchange authorization code')
    }
  }

  async getUserInfo(accessToken: string): Promise<OAuthUserInfo> {
    try {
      const response = await axios.get('https://www.googleapis.com/oauth2/v2/userinfo', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })

      return {
        id: response.data.id,
        email: response.data.email,
        name: response.data.name,
        picture: response.data.picture,
      }
    } catch (error) {
      console.error('OAuth user info error:', error)
      throw new Error('Failed to fetch user information')
    }
  }
}

export const oauthService = new OAuthService()
