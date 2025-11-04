# NestJS and Next.js with Playwright E2E Testing

This is a full-stack monorepo example featuring a Next.js frontend, a NestJS backend, and end-to-end (E2E) testing using Playwright. It demonstrates how to set up and run comprehensive E2E tests that cover both UI interactions and API endpoints.

## Project Structure

This monorepo includes the following packages/apps:

### Apps and Packages

- `apps/web`: A [Next.js](https://nextjs.org/) frontend application
- `apps/backend`: A [NestJS](https://nestjs.com/) backend API server
- `packages/e2e`: Playwright-based end-to-end tests for both UI and API

Each package/app is 100% [TypeScript](https://www.typescriptlang.org/).

### Utilities

This monorepo has some additional tools already setup for you:

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Prettier](https://prettier.io) for code formatting
- [Turborepo](https://turborepo.com/) for task orchestration and caching

## Getting Started

### Prerequisites

- Node.js >= 18
- pnpm (recommended) or npm/yarn

### Installation

1. Clone the repository:

```sh
git clone <repository-url>
cd nestjs-nextjs-playwright
```

2. Install dependencies:

```sh
pnpm install
```

### Development

Start both the frontend and backend in development mode:

```sh
pnpm run dev
```

This will start:

- Next.js app on `http://localhost:3000`
- NestJS API on `http://localhost:8000`

### Building

Build all apps and packages:

```sh
pnpm run build
```

## End-to-End Testing with Playwright

This project includes comprehensive E2E tests that validate both UI interactions and API functionality.

### Running E2E Tests

1. Make sure both frontend and backend are running (see Development section above)

2. Run all E2E tests:

```sh
pnpm run test
```

Or run tests for a specific package:

```sh
pnpm run test --filter=e2e
```

### Test Structure

The E2E tests are organized into two main categories:

#### UI Tests (`packages/e2e/tests/ui/`)

Test user interface interactions in the browser:

```typescript
// Example: Home page navigation test
test("Home page should has navigation links", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText(
    "NestJS and Next.js Playwright Example"
  );
  await expect(page.locator("nav a", { hasText: "Users" })).toBeVisible();
  await expect(page.locator("nav a", { hasText: "Posts" })).toBeVisible();
});
```

#### API Tests (`packages/e2e/tests/api/`)

Test backend API endpoints directly:

```typescript
// Example: Users API test
test("GET /users should return an array of users", async ({ request }) => {
  const response = await request.get("/users");
  expect(response.ok()).toBeTruthy();

  const users = await response.json();
  expect(users).toBeInstanceOf(Array);
});

test("POST /users should create a new user", async ({ request }) => {
  const payload = {
    name: "John Doe",
    email: "john@example.com",
  };
  const response = await request.post("/users", {
    data: payload,
  });
  expect(response.ok()).toBeTruthy();

  const user = await response.json();
  expect(user).toHaveProperty("name", payload.name);
  expect(user).toHaveProperty("email", payload.email);
});
```

### Playwright Configuration

The tests are configured in `packages/e2e/playwright.config.ts` with separate projects for UI and API tests:

- **UI Tests**: Run against `http://localhost:3000` (Next.js frontend)
- **API Tests**: Run against `http://localhost:8000` (NestJS backend)

### Viewing Test Results

After running tests, view the HTML report:

```sh
npx playwright show-report
```

## Useful Links

- [Next.js Documentation](https://nextjs.org/docs)
- [NestJS Documentation](https://docs.nestjs.com/)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Turborepo Documentation](https://turborepo.com/docs)
