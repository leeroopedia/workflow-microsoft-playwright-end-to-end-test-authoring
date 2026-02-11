# Workflow Steps: End-to-End Test Authoring with Playwright

This document describes each step of the Playwright end-to-end test authoring workflow in detail.

---

## Step 1: Project Initialization

Initialize a new Playwright project by installing the `@playwright/test` package and downloading browser binaries.

**Commands:**
```bash
# Option A: Scaffold a new project (interactive wizard)
npm init playwright@latest

# Option B: Add to an existing project
npm install -D @playwright/test
npx playwright install
```

**What happens:**
- `npm init playwright@latest` creates `playwright.config.ts`, an example test file, and optionally a GitHub Actions CI workflow
- `npx playwright install` downloads Chromium, Firefox, and WebKit browser binaries to a shared cache directory
- Use `npx playwright install --with-deps` on Linux CI to also install system library dependencies

**Key API:**
- `npx playwright install [browser...]` — CLI command backed by `Registry.install()` in `playwright-core`
- Accepts browser names: `chromium`, `firefox`, `webkit`, `chrome`, `msedge`

---

## Step 2: Test Configuration

Configure test behavior through `playwright.config.ts` using the `defineConfig()` helper.

**Configuration merging:**
`defineConfig()` accepts one or more config objects and deep-merges `expect`, `use`, `build`, and `webServer` fields. Multiple configs can override base settings.

**Key options:**

| Category | Options |
|----------|---------|
| **Execution** | `testDir`, `timeout`, `retries`, `workers`, `forbidOnly` |
| **Browser** | `projects` (array of `{ name, use: devices[...] }`) |
| **Debugging** | `trace`, `screenshot`, `video` |
| **Reporting** | `reporter` (html, json, junit, list, dot) |
| **Networking** | `baseURL`, `extraHTTPHeaders`, `ignoreHTTPSErrors` |
| **Server** | `webServer` (auto-start app before tests) |

**Source:** `packages/playwright/src/common/configLoader.ts:L33-88`

---

## Step 3: Test File Creation

Create test files using `test()`, `test.describe()`, and lifecycle hooks.

**Core functions:**

| Function | Purpose |
|----------|---------|
| `test(title, body)` | Define a single test case |
| `test.describe(title, fn)` | Group related tests |
| `test.beforeEach(fn)` | Run before each test in the describe block |
| `test.afterEach(fn)` | Run after each test |
| `test.beforeAll(fn)` | Run once before all tests in the worker |
| `test.afterAll(fn)` | Run once after all tests in the worker |

**Fixtures:**
Each test receives built-in fixtures like `page` (fresh browser page), `context` (browser context), and `request` (API request context). Custom fixtures are created with `test.extend()`.

**Source:** `packages/playwright/src/common/testType.ts:L39-184`

---

## Step 4: Element Location and Interaction

Locate elements using semantic, role-based locators that are resilient to DOM changes.

**Locator hierarchy (most preferred first):**

1. `page.getByRole(role, { name })` — ARIA role + accessible name
2. `page.getByLabel(text)` — form field labels
3. `page.getByPlaceholder(text)` — placeholder text
4. `page.getByText(text)` — visible text content
5. `page.getByTestId(id)` — `data-testid` attribute
6. `page.locator(selector)` — CSS/XPath (last resort)

**Interaction methods:**

| Method | Description |
|--------|-------------|
| `.click()` | Click the element |
| `.fill(value)` | Clear and type into an input |
| `.press(key)` | Press a keyboard key |
| `.check()` / `.uncheck()` | Toggle a checkbox |
| `.selectOption(value)` | Select a dropdown option |
| `.hover()` | Hover over the element |
| `.dblclick()` | Double-click |

All actions auto-wait for the element to be visible, enabled, and stable.

**Chaining and filtering:**
```typescript
page.getByRole('listitem').filter({ hasText: 'Buy milk' }).getByRole('checkbox')
```

**Source:** `packages/playwright-core/src/client/page.ts:L668-698`, `locator.ts:L40-474`

---

## Step 5: Assertion and Verification

Use web-first assertions that automatically retry until the condition is met or timeout expires.

**Element assertions:**

| Assertion | Checks |
|-----------|--------|
| `expect(locator).toBeVisible()` | Element is visible |
| `expect(locator).toBeHidden()` | Element is hidden |
| `expect(locator).toBeEnabled()` | Element is enabled |
| `expect(locator).toBeChecked()` | Checkbox is checked |
| `expect(locator).toHaveText(text)` | Element text content matches |
| `expect(locator).toHaveValue(value)` | Input value matches |
| `expect(locator).toHaveAttribute(name, value)` | Attribute matches |
| `expect(locator).toHaveCount(n)` | Number of matching elements |
| `expect(locator).toContainText(text)` | Text content contains substring |

**Page assertions:**

| Assertion | Checks |
|-----------|--------|
| `expect(page).toHaveURL(url)` | Page URL matches (string or regex) |
| `expect(page).toHaveTitle(title)` | Page title matches |

**Default timeout:** 5000ms (configurable via `expect.timeout` in config).

**Source:** `packages/playwright/src/matchers/expect.ts:L83-155`, `matchers.ts:L160-397`

---

## Step 6: Test Execution and Reporting

Run tests and analyze results through reporters.

**CLI commands:**

```bash
npx playwright test                        # Run all tests
npx playwright test --project=chromium     # Single browser
npx playwright test --grep "pattern"       # Filter by name
npx playwright test --headed               # Show browser
npx playwright test --debug                # Step-through debugger
npx playwright test --trace=on             # Always record traces
npx playwright test --retries=3            # Override retry count
npx playwright test --shard=1/3            # CI parallelism
npx playwright test --reporter=json        # Alternative reporter
npx playwright show-report                 # Open HTML report
```

**Built-in reporters:** `list`, `line`, `dot`, `json`, `junit`, `html`, `blob`, `github`

**Exit codes:**
- `0` — all tests passed
- `1` — some tests failed
- `130` — interrupted (Ctrl+C)

**Source:** `packages/playwright/src/program.ts:L49-81`, `testRunner.ts:L459-489`
