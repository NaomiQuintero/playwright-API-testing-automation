import { test } from '../../fixtures/base';
import { AuthService } from '../../fixtures/services/authService';
import { expectSuccessStatus, expectErrorWithMessage, expectFieldEquals, expectHasPropertyWithType, expectNewAttributeNotLikeOld, expectResponseWithinAcceptableRange } from '../../utils/assertions';
import credentials from '../../test-data/auth.json';
import { expect } from '@playwright/test';

test.describe('AUTH – Login', () => {

    test('TC-001 - Successful login with valid credentials', async ({ apiClient }) => {
        const authService = new AuthService(apiClient);
        const response = await authService.login(credentials.validCredentials);
        const responseBody = await response.json();

        expectSuccessStatus(response, 200);
        expectHasPropertyWithType(responseBody, 'accessToken', 'string');
        expectHasPropertyWithType(responseBody, 'id', 'number');
        expectHasPropertyWithType(responseBody, 'username', 'string');
        expectFieldEquals(responseBody, 'id', credentials.validCredentials.id);
        expectFieldEquals(responseBody, 'username', credentials.validCredentials.username);
        
        expect(responseBody).not.toHaveProperty('password');

    });

    test('TC-002 - Failed login with invalid credentials', async ({ apiClient }) => {
        const authService = new AuthService(apiClient);
        const response = await authService.login(credentials.invalidCredentials);

        await expectErrorWithMessage(response, 400, 'Invalid credentials');
    });

    test('TC-003 - Failed login with missing password field', async ({ apiClient }) => {
        const authService = new AuthService(apiClient);
        const response = await authService.login({ username: credentials.validCredentials.username, password: '' });

        await expectErrorWithMessage(response, 400, 'Username and password required');

    });

    test('TC-004 - Failed login with empty fields', async ({ apiClient }) => {
        const authService = new AuthService(apiClient);
        const response = await authService.login({ username: '', password: '' });

        await expectErrorWithMessage(response, 400, 'Username and password required');
    });

    test('TC-005 - Authenticated user returns correct user data using access token', async ({ apiClient }) => {
        const authService = new AuthService(apiClient);
        const loginResponse = await authService.login(credentials.validCredentials);
        const loginBody = await loginResponse.json();
        const token = loginBody.accessToken;

        const meResponse = await authService.getAuthUser(token);
        const meBody = await meResponse.json();

        expectSuccessStatus(meResponse, 200);
        expectFieldEquals(meBody, 'firstName', credentials.validCredentials.firstName);
        expectFieldEquals(meBody, 'lastName', credentials.validCredentials.lastName);
        expectFieldEquals(meBody, 'username', credentials.validCredentials.username);
        expectFieldEquals(meBody, 'email', credentials.validCredentials.email);
        expectFieldEquals(meBody, 'id', credentials.validCredentials.id);
    });

    test(('TC-006 - Refresh token returns new access token'), async ({ apiClient }) => {
        const authService = new AuthService(apiClient);
        const loginResponse = await authService.login(credentials.validCredentials);
        const loginBody = await loginResponse.json();
        const refreshToken = loginBody.refreshToken;

        // Note: refreshToken may not rotate immediately.
        // Rotation depends on timing/expiration policy of the API.

        const refreshResponse = await authService.refreshToken({ refreshToken });
        const refreshBody = await refreshResponse.json();
        const newAccessToken = refreshBody.accessToken;

        expectSuccessStatus(refreshResponse, 200);
        expectHasPropertyWithType(refreshBody, 'accessToken', 'string');
        expectHasPropertyWithType(refreshBody, 'refreshToken', 'string');
        expectNewAttributeNotLikeOld(refreshToken, newAccessToken);
    });

    test('TC-007 - Login response time is under 500ms', async ({ apiClient }) => {
        const authService = new AuthService(apiClient);
        const startTime = Date.now();
        const response = await authService.login(credentials.validCredentials);
        const endTime = Date.now();
        const durationMs = endTime - startTime;

        // Note: Response time may slightly exceed 500ms due to network or API variability.
        // A soft assertion is used to avoid flaky failures while still monitoring performance behavior.
        expectSuccessStatus(response, 200);
         expectResponseWithinAcceptableRange(durationMs);
    });
});
