import { test } from '../../fixtures/base';
import { CartService } from '../../fixtures/services/cartService';
import { expectSuccessStatus, expectErrorWithMessage, expectResponseWithinAcceptableRange, expectFieldEquals, expectNonEmptyList, expectHasPropertyWithType  } from '../../utils/assertions';
import carts from '../../test-data/cart.json';
import { expect } from '@playwright/test';

test.describe('CART - Cart Operations', () => {

    test('TC-001 - Get carts list', async ({ apiClient }) => {
        const cartService = new CartService(apiClient);
        const response = await cartService.getCartList();
        const responseBody = await response.json();

        expectSuccessStatus(response, 200);
        expectNonEmptyList(responseBody.carts);
    });

    test('TC-002 - Get cart by valid ID', async ({ apiClient }) => {
        const cartService = new CartService(apiClient);
        const response = await cartService.getCartById(1);
        const responseBody = await response.json();

        expectSuccessStatus(response, 200);
        expectFieldEquals(responseBody, 'id', carts.cartId1);
        expectHasPropertyWithType(responseBody, 'products', 'object');
        expectNonEmptyList(responseBody.products);
    });

    test('TC-003 - Get associated user cart by valid user ID', async ({ apiClient }) => {
        const cartService = new CartService(apiClient);
        const response = await cartService.getCartByUserId(carts.validProductData.userId);
        const responseBody = await response.json();

        expectSuccessStatus(response, 200);
        expectNonEmptyList(responseBody.carts);

        for (const cart of responseBody.carts) {
            expectFieldEquals(cart, 'userId', carts.validProductData.userId);
            expectHasPropertyWithType(cart, 'products', 'object');
        }
    });

    test('TC-004 - Get cart by non-existent user ID', async ({ apiClient }) => {
        const cartService = new CartService(apiClient);
        const response = await cartService.getCartByUserId(carts.nonExistentUserId);

        await expectErrorWithMessage(response, 404, `User with id '${carts.nonExistentUserId}' not found`);
    });

    test('TC-005 - Validate cart contains valid product IDs and quantities greater than zero', async ({ apiClient }) => {
        const cartService = new CartService(apiClient);
        const response = await cartService.getCartById(1);
        const responseBody = await response.json();

        expectSuccessStatus(response, 200);
        expectNonEmptyList(responseBody.products);
        
        for (const product of responseBody.products) {
            expectHasPropertyWithType(product, 'id', 'number');
            expectHasPropertyWithType(product, 'quantity', 'number');
            expect(product.quantity).toBeGreaterThan(0);
            expect(product.id).toBeGreaterThan(0);
        }
        });

    test('TC-006 - Validate total cart value is equal to sum of total product prices', async ({ apiClient }) => {
        const cartService = new CartService(apiClient);
        const cartResponse = await cartService.getCartById(1);
        const cartBody = await cartResponse.json();

        expectSuccessStatus(cartResponse, 200);
        expectHasPropertyWithType(cartBody, 'products', 'object');
        expectNonEmptyList(cartBody.products);

        let calculatedTotal = 0;
        for(const product of cartBody.products) {
            expectHasPropertyWithType(product, 'total', 'number');
            expect(product.total).toBeGreaterThan(0);
            expectHasPropertyWithType(product, 'quantity', 'number');
            expect(product.quantity).toBeGreaterThan(0);
            calculatedTotal += product.total;
        }

        // Soft assertion allows small decimal differences caused by rounding.
        expect.soft(cartBody.total).toBeCloseTo(calculatedTotal, 2);
    });
    
    test('TC-007 Add new cart with valid data', async ({ apiClient }) => {
        const cartService = new CartService(apiClient);
        const response = await cartService.addNewCart(carts.validProductData);
        const responseBody = await response.json();

        expectSuccessStatus(response, 201);
        expectFieldEquals(responseBody, 'userId', carts.validProductData.userId);
        expectHasPropertyWithType(responseBody, 'id', 'number');
        expectHasPropertyWithType(responseBody, 'products', 'object');
        expectNonEmptyList(responseBody.products);
    });

    test('TC-008 - Validate carts response time is within acceptable range', async ({ apiClient }) => {
        const cartService = new CartService(apiClient);
        const startTime = Date.now();
        const response = await cartService.getCartList();
        const durationMs = Date.now() - startTime;

        // This is a non-blocking performance check against a public external API.
        // Response time may vary depending on network conditions and third-party service latency.
        expectSuccessStatus(response, 200);
        expectResponseWithinAcceptableRange(durationMs, 1000);
    });
});
