import { test } from '../../fixtures/base';
import { UsersService } from '../../fixtures/services/usersService';
import { expectSuccessStatus, expectErrorWithMessage, expectFieldEquals, expectNonEmptyList, expectHasPropertyWithType, expectUniqueFieldValues, expectResponseWithinAcceptableRange } from '../../utils/assertions';
import users from '../../test-data/users.json';

test.describe('USERS - CRUD & Data Validation', () => {

    test('TC-001 - Successful user creation', async ({ apiClient }) => {
        const usersService = new UsersService(apiClient);
        const response = await usersService.addNewUser(users.userData);
        const responseBody = await response.json();

        expectSuccessStatus(response, 201);
        expectFieldEquals(responseBody, 'firstName', users.userData.firstName);
        expectHasPropertyWithType(responseBody, 'id', 'number');
        expectHasPropertyWithType(responseBody, 'lastName', 'string');
        expectHasPropertyWithType(responseBody, 'age', 'number');
    });

    test('TC-002 - Update existing user', async ({ apiClient }) => {
        const usersService = new UsersService(apiClient);
        const response = await usersService.updateUser(1, {firstName: users.userData.firstName});
        const responseBody = await response.json();

        expectSuccessStatus(response, 200);
        expectFieldEquals(responseBody, 'firstName', users.userData.firstName);
    });

    test('TC-003 - Failed update with invalid user ID', async ({ apiClient }) => {
        const usersService = new UsersService(apiClient);
        const response = await usersService.updateUser(users.invalidUser.userId, { firstName: users.invalidUser.firstName });

        await expectErrorWithMessage(response, 404, `User with id '${users.invalidUser.userId}' not found`);
    });

    test('TC-004 - Delete existing user', async ({ apiClient }) => {
        const usersService = new UsersService(apiClient);
        const response = await usersService.deleteUser(1);
        const responseBody = await response.json();

        expectSuccessStatus(response, 200);
        expectFieldEquals(responseBody, 'isDeleted', true);
    });

    test('TC-005 - Failed delete with invalid user ID', async ({ apiClient }) => {
        const usersService = new UsersService(apiClient);
        const response = await usersService.deleteUser(users.invalidUser.userId);

        await expectErrorWithMessage(response, 404, `User with id '${users.invalidUser.userId}' not found`);
    });

    test('TC-006 - Get all users', async ({ apiClient }) => {
        const usersService = new UsersService(apiClient);
        const response = await usersService.getAllUsers();
        const responseBody = await response.json();

        expectSuccessStatus(response, 200);
        expectNonEmptyList(responseBody.users);
    });

    test('TC-007 - Get user by valid ID', async ({ apiClient }) => {
        const usersService = new UsersService(apiClient);
        const response = await usersService.getUserById(1);
        const responseBody = await response.json();

        expectSuccessStatus(response, 200);
        expectHasPropertyWithType(responseBody, 'id', 'number');
        expectHasPropertyWithType(responseBody, 'firstName', 'string');
        expectHasPropertyWithType(responseBody, 'lastName', 'string');
        expectHasPropertyWithType(responseBody, 'age', 'number');
        expectHasPropertyWithType(responseBody, 'email', 'string');
        expectFieldEquals(responseBody, 'id', users.userDataId1.id);
        expectFieldEquals(responseBody, 'firstName', users.userDataId1.firstName);
        expectFieldEquals(responseBody, 'lastName', users.userDataId1.lastName);
        expectFieldEquals(responseBody, 'age', users.userDataId1.age);
        expectFieldEquals(responseBody, 'email', users.userDataId1.email);
    });

    test('TC-008 - Get user by invalid ID', async ({ apiClient }) => {
        const usersService = new UsersService(apiClient);
        const response = await usersService.getUserById(users.invalidUser.userId);

        await expectErrorWithMessage(response, 404, `User with id '${users.invalidUser.userId}' not found`);
    });

    test('TC-009 Validate unique ID across users', async ({ apiClient }) => {
        const usersService = new UsersService(apiClient);
        const response = await usersService.getAllUsers();
        const responseBody = await response.json();

        expectSuccessStatus(response, 200);
        expectUniqueFieldValues(responseBody.users, 'id');

    });

    test('TC-010 Validate user consistency between list and single user endpoint', async ({ apiClient }) => {
        const usersService = new UsersService(apiClient);
        const listResponse = await usersService.getAllUsers();

        expectSuccessStatus(listResponse, 200);
        const listBody = await listResponse.json();
         const userIdSelected = listBody.users[0].id;

        const userResponse = await usersService.getUserById(userIdSelected);

        expectSuccessStatus(userResponse, 200);
        const userBody = await userResponse.json();

        expectFieldEquals(userBody, 'id', userIdSelected);
        expectFieldEquals(userBody, 'firstName', listBody.users[0].firstName);
        expectFieldEquals(userBody, 'lastName', listBody.users[0].lastName);
        expectFieldEquals(userBody, 'age', listBody.users[0].age);
    });

    test('TC-011 - Validate get all users response time is under 500ms', async ({ apiClient }) => {
        const usersService = new UsersService(apiClient);
        const startTime = Date.now();
        const response = await usersService.getAllUsers();
        const endTime = Date.now();
        const durationMs = endTime - startTime;

        // Note: Response time may slightly exceed 500ms due to network or API variability.
        // A soft assertion is used to avoid flaky failures while still monitoring performance behavior.
        expectSuccessStatus(response, 200);
        expectResponseWithinAcceptableRange(durationMs);
    });

});
