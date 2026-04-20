# API Testing Portfolio Project 

API test automation project built with Playwright and TypeScript, designed to showcase QA Engineer / SDET junior skills through reusable test structure, custom assertions, service-layer abstraction, and CI execution.

## Project Goal 👩🏻‍💻

This project validates public API endpoints from `DummyJSON` and demonstrates:

- API functional testing
- Negative scenario coverage
- Contract and data validation
- Reusable fixtures and service classes
- Basic performance monitoring with soft assertions
- CI execution with GitHub Actions

## Tech Stack 🛠️ 

- Playwright
- TypeScript
- Node.js
- GitHub Actions

## API Under Test 🧪

- Base URL: `https://dummyjson.com`
- Domains covered:
  - Auth
  - Users
  - Products
  - Carts

## Test Coverage 🔍

The suite currently includes validations for:

- Authentication success and failure scenarios
- Token-based user retrieval and token refresh
- User CRUD contract validation
- Product retrieval, category validation, and endpoint consistency
- Cart retrieval, cart by user, product integrity inside carts, and cart total validation
- Response time checks with soft assertions for public external endpoints

## Framework Design 🪄

The project is organized to keep tests readable and reusable:

- `tests/api`
  Contains the test specs grouped by business domain.
- `fixtures/services`
  Contains service classes responsible for endpoint interaction.
- `fixtures/apiClient.ts`
  Centralizes HTTP methods used by service classes.
- `utils/assertions.ts`
  Contains reusable custom assertions for status, field validation, uniqueness, and response-time checks.
- `test-data`
  Stores static test data in JSON files.
- `config/env.ts`
  Centralizes API base URL and endpoints.

## Notes About the Test Environment 🧾 

This project uses `DummyJSON`, which is a public mock API.

- Create, update, and delete operations validate the API contract only.
- Mutations are simulated and are not intended to persist as real database changes.
- Response times may vary because the suite depends on an external public service.

## How to Run Locally ▶️

Install dependencies:

```bash
npm ci
```

Run the API suite:

```bash
npm run test:api
```

Run type validation:

```bash
npm run type-check
```

Open the HTML report:

```bash
npm run report
```

## CI 🔁 

The project includes a GitHub Actions workflow that:

- Installs dependencies
- Runs the Playwright API tests
- Uploads the Playwright HTML report as an artifact

Workflow file:

- [playwright.yml](./.github/workflows/playwright.yml)

## Why This Project Matters 👩🏻‍💻

This repository was built as a portfolio project to demonstrate junior-level QA Engineer practices such as:

- Writing stable and readable API tests
- Separating test logic from endpoint interaction
- Using reusable assertions and test data
- Documenting limitations of public mock APIs
- Preparing the project to run both locally and in CI

