import { expect, APIResponse } from '@playwright/test';

export function expectSuccessStatus(response: APIResponse, expectedStatus: number) {
  expect(response.status()).toBe(expectedStatus);
}

export function expectNonEmptyList(items: object[]) {
  expect(items.length).toBeGreaterThan(0);
}

export async function expectErrorWithMessage(response: APIResponse, status: number, message: string) {
  expect(response.status()).toBe(status);
  const body = await response.json();
  expect(body.message).toContain(message);
}

export function expectFieldEquals(body: Record<string, unknown>, field: string, expectedValue: unknown) {
  expect(body).toHaveProperty(field);
  expect(body[field]).toBe(expectedValue);
}

export function expectResponseWithinAcceptableRange(durationMs: number, expectedMaxDuration: number = 500) {
  expect.soft(durationMs).toBeLessThan(expectedMaxDuration);
}

export function expectHasPropertyWithType(body: Record<string, unknown>, field: string, type: string) {
  expect(body).toHaveProperty(field);
  expect(typeof body[field]).toBe(type);
}

export function expectNewAttributeNotLikeOld(oldValue: unknown, newValue: unknown) {
  expect(newValue).not.toBe(oldValue);
}

export function expectUniqueFieldValues(items: Record<string, unknown>[], field: string) {
  const seenValues = new Set();
  for (const item of items) {
    expect(item).toHaveProperty(field);
    const value = item[field];
    expect(seenValues.has(value)).toBeFalsy();
    seenValues.add(value);
  } 
}
