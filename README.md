# Playwright End-to-End Test Authoring

> A complete, runnable reference for writing, configuring, and running cross-browser web application tests using the Playwright Test framework.

## Overview

### What is this?

This repository demonstrates the standard workflow for authoring automated end-to-end (E2E) tests with [Playwright](https://playwright.dev). It walks through every step — from initializing a project and configuring browsers, to writing tests with role-based locators and auto-retrying assertions, to executing tests and reviewing HTML reports.

### Why use this?

Writing reliable E2E tests across multiple browsers is hard. Selectors break, race conditions appear, and maintaining test infrastructure takes effort. Playwright solves these problems with auto-waiting locators, web-first assertions, and built-in multi-browser support. This repository gives you a working starting point so you don't have to figure out the conventions and patterns from scratch.

### When to use this?

Use this workflow when you need to:

- Create a new E2E test suite for a web application
- Add Playwright tests to an existing project
- Verify user-facing behavior across Chromium, Firefox, and WebKit
- Set up CI-ready test infrastructure with reporting and tracing

**Example use cases:**

- Testing a TodoMVC-style application with CRUD operations
- Verifying form submissions, navigation flows, and UI state
- Cross-browser regression testing before releases
- Setting up a test automation baseline for a new web project

---

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (included with Node.js)

### Installation

```bash
git clone https://github.com/leeroopedia/workflow-microsoft-playwright-end-to-end-test-authoring.git
cd workflow-microsoft-playwright-end-to-end-test-authoring
npm install
npx playwright install
```

### Basic Usage

```bash
# Run all tests across all configured browsers
npx playwright test

# Run tests in a specific browser
npx playwright test --project=chromium

# Run a specific test file
npx playwright test tests/todomvc/adding-todos.spec.ts

# Run in headed mode (see the browser)
npx playwright test --headed

# View the HTML report after a run
npx playwright show-report
```

---

## Project Structure

```
workflow-microsoft-playwright-end-to-end-test-authoring/
├── README.md                          # This file
├── package.json                       # Dependencies and scripts
├── playwright.config.ts               # Test runner configuration
├── tests/
│   ├── todomvc/                       # TodoMVC application tests
│   │   ├── adding-todos.spec.ts       # Adding todo items
│   │   ├── completing-todos.spec.ts   # Marking todos complete
│   │   ├── editing-todos.spec.ts      # Editing existing todos
│   │   ├── deleting-todos.spec.ts     # Removing todos
│   │   └── filtering-todos.spec.ts    # Filtering by status
│   ├── svgomg/                        # SVGOMG UI tests (advanced patterns)
│   │   └── svgomg.spec.ts            # Menu, download, file upload tests
│   └── fixtures/                      # Shared test fixtures
│       └── todomvc-fixture.ts         # Custom fixture with base URL navigation
├── docs/
│   └── workflow-steps.md              # Detailed workflow step descriptions
└── .gitignore
```

**Why this structure?**

This mirrors how real Playwright projects are organized: a root `playwright.config.ts`, a `tests/` directory grouped by application or feature, and shared fixtures extracted to a `fixtures/` subdirectory. The two example test suites (TodoMVC and SVGOMG) demonstrate different testing patterns — basic CRUD operations and more advanced interactions like file uploads and downloads.

---

## Configuration

The `playwright.config.ts` file controls all test runner behavior. Key sections:

### Browser Projects

Tests run across three browser engines by default:

| Project | Browser Engine | Device Profile |
|---------|---------------|----------------|
| `chromium` | Chromium | Desktop Chrome |
| `firefox` | Firefox | Desktop Firefox |
| `webkit` | WebKit | Desktop Safari |

### Key Parameters

| Parameter | Description | Default |
|-----------|-------------|---------|
| `testDir` | Directory containing test files | `./tests` |
| `timeout` | Maximum time per test (ms) | `30000` |
| `expect.timeout` | Maximum time for assertions (ms) | `5000` |
| `retries` | Number of retries on failure | `0` (local), `2` (CI) |
| `workers` | Parallel worker count | auto (local), `1` (CI) |
| `trace` | When to capture traces | `on-first-retry` |
| `baseURL` | Base URL for `page.goto('/')` | — |
| `screenshot` | When to capture screenshots | `only-on-failure` |

### Environment Variables

| Variable | Description |
|----------|-------------|
| `CI` | Set automatically in CI; enables retries, limits workers |
| `BASE_URL` | Override the default base URL for tests |

---

## Detailed Usage

### Step-by-Step Guide

This workflow follows six steps, each demonstrated in the codebase:

#### Step 1: Project Initialization

Install Playwright and download browser binaries:

```bash
npm init playwright@latest   # Scaffold a new project (interactive)
# OR for existing projects:
npm install -D @playwright/test
npx playwright install        # Download Chromium, Firefox, WebKit
```

#### Step 2: Test Configuration

Edit `playwright.config.ts` to define browsers, timeouts, and reporters:

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  retries: process.env.CI ? 2 : 0,
  use: {
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
```

#### Step 3: Test File Creation

Create `.spec.ts` files with `test()` and `test.describe()`:

```typescript
import { test, expect } from '@playwright/test';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://example.com');
  });

  test('should do something', async ({ page }) => {
    // test body
  });
});
```

#### Step 4: Element Location and Interaction

Use role-based and text-based locators for resilient element selection:

```typescript
// Preferred: semantic locators
await page.getByRole('textbox', { name: 'Email' }).fill('user@example.com');
await page.getByRole('button', { name: 'Submit' }).click();
await page.getByText('Welcome back').click();
await page.getByTestId('nav-menu').click();

// Filtering and chaining
await page.getByRole('listitem').filter({ hasText: 'Important' }).click();
```

#### Step 5: Assertion and Verification

Use auto-retrying web-first assertions:

```typescript
// Element assertions
await expect(page.getByText('Success')).toBeVisible();
await expect(page.getByRole('textbox')).toHaveValue('hello');
await expect(page.getByRole('checkbox')).toBeChecked();

// Page assertions
await expect(page).toHaveURL(/dashboard/);
await expect(page).toHaveTitle('My App');

// List assertions
await expect(page.locator('.item')).toHaveText(['First', 'Second', 'Third']);
```

#### Step 6: Test Execution and Reporting

```bash
# Run all tests
npx playwright test

# Filter by file or test name
npx playwright test adding-todos
npx playwright test --grep "should add"

# Target a specific browser
npx playwright test --project=firefox

# Debug mode (step through tests)
npx playwright test --debug

# Generate and view HTML report
npx playwright test --reporter=html
npx playwright show-report
```

### Advanced Options

```bash
# Run with tracing enabled for all tests
npx playwright test --trace=on

# Retry failed tests
npx playwright test --retries=2

# Run in a specific shard (for CI parallelism)
npx playwright test --shard=1/3

# Update visual snapshots
npx playwright test --update-snapshots

# Set custom timeout
npx playwright test --timeout=60000
```

---

## Development

### Running Tests

```bash
# All tests, all browsers
npm test

# Specific browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Single file
npx playwright test tests/todomvc/adding-todos.spec.ts
```

### Viewing Reports

```bash
npx playwright show-report
```

### Debugging

```bash
# Step-through debugger
npx playwright test --debug

# Show browser window
npx playwright test --headed

# Verbose logging
DEBUG=pw:api npx playwright test
```

---

## References

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Playwright Test API Reference](https://playwright.dev/docs/api/class-test)
- [Locators Guide](https://playwright.dev/docs/locators)
- [Assertions Guide](https://playwright.dev/docs/test-assertions)
- [Playwright GitHub Repository](https://github.com/microsoft/playwright)

---

## License

MIT
