import { test as base } from '@playwright/test';
import { ApiClient } from './apiClient';

export const test = base.extend<{ apiClient: ApiClient }>({
  apiClient: async ({ request }, use) => {
    const client = new ApiClient(request);
    await use(client);
  },
});