import { ApiClient } from '../apiClient';
import { ENV } from '../../config/env';

export class CartService {
  constructor(private client: ApiClient) {}


  async getCartList() {
    return this.client.get(ENV.endpoints.cart);
  } 

  async getCartById(cartId: number) {
    return this.client.get(`${ENV.endpoints.cart}/${cartId}`);
  }

  async getCartByUserId(userId: number) {
    return this.client.get(`${ENV.endpoints.cartByUserId}/${userId}`);
  }
  async addNewCart(body: { userId: number, products: { id: number, quantity: number }[] }) {
    return this.client.post(ENV.endpoints.createCart, body);
  }
}