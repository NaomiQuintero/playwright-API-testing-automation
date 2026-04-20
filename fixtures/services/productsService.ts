import { ApiClient } from '../apiClient';
import { ENV } from '../../config/env';

export class ProductsService {
  constructor(private client: ApiClient) {}


  async getAllProducts() {
    return this.client.get(ENV.endpoints.products);
  } 

  async getProductById(productId: number) {
    return this.client.get(`${ENV.endpoints.products}/${productId}`);
  }

  async getProductsCategories() {
    return this.client.get(`${ENV.endpoints.products}/categories`);
  }
}