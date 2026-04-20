import { ApiClient } from '../apiClient';
import { ENV } from '../../config/env';

export class UsersService {
  constructor(private client: ApiClient) {}

  async addNewUser(body: { firstName: string; lastName: string, age: number }) {
    return this.client.post(ENV.endpoints.users + "/add", body);
  }

  async updateUser(userId: number, body: { firstName: string }) {
    return this.client.put(`${ENV.endpoints.users}/${userId}`, body);
  }

  async deleteUser(userId: number) {
    return this.client.delete(`${ENV.endpoints.users}/${userId}`);
  }

  async getAllUsers() {
    return this.client.get(ENV.endpoints.users);
  } 

  async getUserById(userId: number) {
    return this.client.get(`${ENV.endpoints.users}/${userId}`);
  }
}