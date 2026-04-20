import { APIRequestContext } from '@playwright/test';

  type APIRequestOptions = {
    headers?: Record<string, string>;
  }

export class ApiClient {
  constructor(private request: APIRequestContext) {}
  
  async get(endpoint: string, options?: APIRequestOptions) {
    return this.request.get( endpoint, options );
  }

  async post(endpoint: string, body: object, options? : APIRequestOptions) {
    return this.request.post(endpoint, { data: body, ...options });
  }

  async put(endpoint: string, body: object, options? : APIRequestOptions) {
    return this.request.put(endpoint, { data: body, ...options });
  }

  async delete(endpoint: string,options? : APIRequestOptions) {
    return this.request.delete(endpoint, options);
  }
}