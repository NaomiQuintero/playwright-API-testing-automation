import { ApiClient } from '../apiClient';
import { ENV } from '../../config/env';

export class AuthService {
  constructor(private client: ApiClient) { }

  async login(body: { username: string; password?: string }) {
    return this.client.post(ENV.endpoints.authLogin, body);
  }

  async getAuthUser(token: string) {
    return this.client.get(ENV.endpoints.authMe, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
  }

  async refreshToken(body: { refreshToken: string }) {
    return this.client.post(ENV.endpoints.authRefresh, body);
  }
}