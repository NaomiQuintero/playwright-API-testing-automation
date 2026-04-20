import { test } from '../../fixtures/base';
import { ProductsService } from '../../fixtures/services/productsService';
import { expectSuccessStatus, expectErrorWithMessage, expectResponseWithinAcceptableRange, expectFieldEquals, expectNonEmptyList, expectHasPropertyWithType, expectUniqueFieldValues } from '../../utils/assertions';
import products from '../../test-data/products.json';
import { expect } from '@playwright/test';

test.describe('PRODUCTS - Retrieval & Data Validation', () => {

    test('TC-001 - Get all products', async ({ apiClient }) => {
        const productsService = new ProductsService(apiClient);
        const response = await productsService.getAllProducts();
        const responseBody = await response.json();

        expectSuccessStatus(response, 200);
        expectNonEmptyList(responseBody.products);
    });

    test('TC-002 - Get product by valid ID', async ({ apiClient }) => {
        const productsService = new ProductsService(apiClient);
        const response = await productsService.getProductById(1);
        const responseBody = await response.json();

        expectSuccessStatus(response, 200);
        expectHasPropertyWithType(responseBody, 'id', 'number');
        expectHasPropertyWithType(responseBody, 'title', 'string');
        expectHasPropertyWithType(responseBody, 'price', 'number');
        expectHasPropertyWithType(responseBody, 'category', 'string');
        expectFieldEquals(responseBody, 'id', products.product1Data.id);
        expectFieldEquals(responseBody, 'title', products.product1Data.title);
        expectFieldEquals(responseBody, 'price', products.product1Data.price);
        expect(responseBody.price).toBeGreaterThan(0);
    })

    test('TC-003 - Get product by non-existent ID', async ({ apiClient }) => {
        const productsService = new ProductsService(apiClient);
        const response = await productsService.getProductById(products.nonExistentProductId);

        await expectErrorWithMessage(response, 404, `Product with id '${products.nonExistentProductId}' not found`);
    });

    test('TC-004 Validate unique ID across products list', async ({ apiClient }) => {
        const productsService = new ProductsService(apiClient);
        const response = await productsService.getAllProducts();
        const responseBody = await response.json();

        expectSuccessStatus(response, 200);
        expectUniqueFieldValues(responseBody.products, 'id');

    });

    test('TC-005 Validate products consistency between list and single product endpoint', async ({ apiClient }) => {
        const productsService = new ProductsService(apiClient);
        const listResponse = await productsService.getAllProducts();

        expectSuccessStatus(listResponse, 200);
        const listBody = await listResponse.json();
        const productIdSelected = listBody.products[0].id;

        expectNonEmptyList(listBody.products);

        const productResponse = await productsService.getProductById(productIdSelected);

        expectSuccessStatus(productResponse, 200);
        const productBody = await productResponse.json();

        expectFieldEquals(productBody, 'id', productIdSelected);
        expectFieldEquals(productBody, 'title', listBody.products[0].title);
        expectFieldEquals(productBody, 'price', listBody.products[0].price);
    });

    test('TC-006 Validate response time for products within acceptable limits', async ({ apiClient }) => {
        const productsService = new ProductsService(apiClient);
        const startTime = Date.now();
        const response = await productsService.getAllProducts();
        const durationMs = Date.now() - startTime;

        // Note: Response time may slightly exceed 500ms due to network or API variability.
        // A soft assertion is used to avoid flaky failures while still monitoring performance behavior.
        expectSuccessStatus(response, 200);
        expectResponseWithinAcceptableRange(durationMs);
    });

    test('TC-007 Get all product categories', async ({ apiClient }) => {
        const productsService = new ProductsService(apiClient);
        const response = await productsService.getProductsCategories();
        const responseBody = await response.json();

        expectSuccessStatus(response, 200);
        expectNonEmptyList(responseBody);   
    });

    test ('TC-008 Validate category from single product is included in categories list', async ({ apiClient }) => {
        const productsService = new ProductsService(apiClient);
        const categoriesResponse = await productsService.getProductsCategories();
        const categoriesBody = await categoriesResponse.json();

        expectSuccessStatus(categoriesResponse, 200);
        expectNonEmptyList(categoriesBody);

        const productResponse = await productsService.getProductById(2);
        const productBody = await productResponse.json();

        expectSuccessStatus(productResponse, 200);
        expectHasPropertyWithType(productBody, 'category', 'string');
        expect(categoriesBody.some((category: {slug:string}) => category.slug === productBody.category)).toBeTruthy();
    });


});
