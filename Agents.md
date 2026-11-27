Playwright project workflow
==========================

Purpose
-------
Use these steps when adding or repairing browser tests in this repository. The project uses JavaScript ES modules, Playwright Test (`@playwright/test`), test files in `tests/`, page objects in `SwaglabPages/`, and the Playwright configuration in `playwright.config.js`. New test files must end in `.spec.js` and live directly in `tests/` unless the user asks for a different structure.

Approval checkpoints
--------------------
Proceed one numbered phase at a time. At the end of each phase below, summarize what you found or completed, then ask the user for explicit permission to continue to the next phase. Stop and wait for their reply; do not bundle multiple phases into one approval request or assume silence means approval.

The phases are: (1) inspect the application and project; (2) decide test structure and approach; (3) write or edit test code; (4) run the test; (5) diagnose and propose a correction for failures; (6) apply a correction and rerun. If a phase does not apply, explain why and ask approval to skip it. Do not make file changes, run tests, or apply a proposed fix before the user approves that phase. The user's explicit request can authorize the phase(s) they directly asked for, but does not automatically authorize later phases. The final summary does not need an additional approval.

1. Inspect the application and project before editing
-----------------------------------------------------
1. Read `playwright.config.js`, the relevant existing specs, and any related page objects before proposing selectors or adding a test.
2. Confirm the application URL, intended user flow, expected result, and whether the test should be standalone or use the existing page-object pattern. Use supplied requirements and local code first; if the application is reachable and locator accuracy depends on its current UI, inspect the page in a browser or use the available browser/MCP tools.
3. Do not infer a locator from a screenshot alone when the DOM or accessibility tree can be inspected. Inspect role, accessible name, label, placeholder, test ID, and frame/shadow boundaries as needed.
4. Prefer resilient locators in this order when suitable: `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText` with an appropriate exactness setting, configured test IDs (`data-test` in this project), then a scoped CSS locator. Avoid brittle XPath, positional `nth()` selectors, and selectors tied to styling unless there is no stable alternative.
5. For repeated or ambiguous controls, scope the locator to a semantic container and ensure it identifies the intended element. Check uniqueness when useful with `toHaveCount(1)`.
6. For iframes, identify the correct frame and use `page.frameLocator(...)` for locator-based interactions. Do not assume main-page locators can see inside a frame.
7. For native selects, use `selectOption()` with option values, labels, indices, or arrays for multi-select. For custom dropdown widgets, interact with their visible options like ordinary UI controls.

2. Decide where test code belongs
-------------------------------
1. Create new test coverage as `tests/<DescriptiveName>.spec.js`.
2. Import `test` and `expect` from `@playwright/test`:

   `import { test, expect } from "@playwright/test";`

3. Use the test-scoped `{ page }` fixture by default. It creates an isolated page for each test. Use `{ context }` only when the flow needs additional pages or explicit context behavior; remember `await context.newPage()`.
4. Put reusable page locators and user actions in a page object under `SwaglabPages/` when the repository already has or the task benefits from that pattern. Pass the test's `page` into the page-object constructor. Do not import a `page` fixture from Playwright.
5. Keep assertions in the test where practical so the scenario and expected outcome are visible together. Use descriptive test titles and, when needed, Playwright tags in the supported title/options syntax.

3. Write robust asynchronous interactions and waits
-------------------------------------------------
1. Mark test callbacks and page-object methods `async` when they perform Playwright actions.
2. `await` every navigation, click, fill, select, keyboard/mouse action, and page-object method call. An unawaited action can outlive the test or produce misleading results.
3. Use Playwright's auto-waiting locators and web-first assertions instead of fixed delays:

   `await expect(locator).toBeVisible();`
   `await expect(locator).toHaveText("Expected");`
   `await expect(locator).toHaveValue("Expected");`
   `await expect(locator).toHaveCount(0);`

4. Add assertions for the user-visible outcome after important actions. A test with no assertions can pass even when the UI did not reach the expected state.
5. Use `beforeEach` for common per-test navigation/setup. Do not try to share the built-in test-scoped `page` from `beforeAll`; use a fresh page per test unless shared state is explicitly required and managed.
6. For dialogs, register the `dialog` handler before clicking the trigger, await accept/dismiss, and assert the resulting page state.
7. Do not increase a timeout to hide a bad locator or wrong page state. First inspect the locator resolution, actionability log, frame, viewport, and prior actions. Avoid `{ force: true }` unless bypassing actionability is explicitly the desired test behavior.

4. Create the test
------------------
1. Add the `.spec.js` file under `tests/` and follow the existing import and formatting conventions.
2. Keep each test focused on one scenario and give it a clear title.
3. Use meaningful variable and page-object names (camelCase, matching property names exactly). Verify that each page-object locator maps to the control its name describes.
4. Add setup, actions, and assertions in execution order. Assert observable outcomes such as URL, heading, selected value, dialog result, cart count, or success message.
5. Remove unused imports and avoid leaving active placeholder tests that can pass without doing or asserting anything. Keep learning notes/comments only when they clarify a non-obvious concept.

5. Run the test and report accurately
------------------------------------
1. Run only the requested test first when possible:

   `npx playwright test tests/<DescriptiveName>.spec.js`

   To run one test by title:

   `npx playwright test tests/<DescriptiveName>.spec.js --grep "test title"`

2. To run all tests, use `npx playwright test`. Use `--project=chromium` to narrow the browser project when appropriate.
3. This repository's reporter may open an HTML report automatically. Also inspect terminal output and the matching `test-results/.../error-context.md`; failure artifacts can be stale, so compare timestamps/content with current source and the most recent run.
4. If execution fails because the application is unavailable, a browser is missing, or the environment blocks network access, state that limitation rather than claiming the test failed due to its code.
5. Report which command was run and whether it passed. Do not claim a test passed unless the command completed and the result was checked.

6. Diagnose and automatically correct failures
-----------------------------------------------
When test execution fails, diagnose it, then use the approval checkpoints above before proposing or applying code changes and before rerunning. Do not automatically apply a fix just because a test failed:

1. Read the complete relevant terminal error, call log, source location, and current spec/page-object code. Inspect the current page snapshot or trace when available.
2. Classify the root cause before editing: syntax/import problem; missing `await`; invalid locator or accessible name; wrong frame; element not actionable/in viewport; stale or incorrect expectation; wrong test flow; app/network issue; or configuration/environment issue.
3. Propose the smallest code change that addresses the cause. Preserve the user's intended scenario and existing project style. Do not weaken or remove meaningful assertions just to make a test green. Wait for approval before editing.
4. After an approved edit, ask for approval before rerunning the exact failing test. If it passes, ask before running other affected tests. If it still fails, inspect the new output, report the diagnosis, and request approval before another fix iteration.
5. Do not retry indefinitely on external site instability. If the cause is outside the code or the app is unavailable, explain the evidence and ask for the missing information only when necessary.
6. In the final summary, state the root cause, files changed, command(s) run, and actual result. Mention remaining failures or environment limits plainly.

Page-object example
-------------------

`export class LoginPage {`
`  constructor(page) {`
`    this.page = page;`
`    this.username = page.getByTestId("username");`
`    this.password = page.getByTestId("password");`
`    this.loginButton = page.getByTestId("login-button");`
`  }`
`  async goto() { await this.page.goto("https://www.saucedemo.com"); }`
`  async login(username, password) {`
`    await this.username.fill(username);`
`    await this.password.fill(password);`
`    await this.loginButton.click();`
`  }`
`}`

Test example
------------

`import { expect, test } from "@playwright/test";`
`test("user can log in", async ({ page }) => {`
`  await page.goto("https://www.saucedemo.com");`
`  await page.getByTestId("username").fill("standard_user");`
`  await page.getByTestId("password").fill("secret_sauce");`
`  await page.getByTestId("login-button").click();`
`  await expect(page).toHaveURL(/inventory/);`
`  await expect(page.getByText("Products", { exact: true })).toBeVisible();`
`});`

