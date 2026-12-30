# Changelog

All changes made to this project are tracked here by date.

## 2026-12-26
- Created `CHANGELOG.md` to track every future code change with dates and a summary list.


## 2026-12-29
- Converted `custom-reporter.js` from TypeScript/ESM to valid JavaScript (CommonJS) so it works with `"type": "commonjs"` in `package.json` and Playwright's reporter loader.
- Fixed bugs in `custom-reporter.js`:
  - Replaced `.split('/').pop()` with `path.basename()` for Windows path compatibility.
  - Keyed saved screenshots, videos, and traces by per-test number + retry index so parallel workers and retries no longer overwrite each other's artifacts.
  - Recorded each test's actual `startTime` instead of reusing the suite start time for every row, and showed live elapsed duration and `Running` badge for in-progress tests.
  - Centered the Status doughnut pass-rate label inside the chart area via an inline Chart.js plugin so it no longer overlaps the right-side legend.
  - Added HTML escaping for dynamic values (`tags`, `author`, `screenshot.name`, URLs, metadata, history entries) and escaped `<` inside embedded `chartData` JSON.
  - Guarded optional `attachment.name` before calling `.match()`.
  - Updated the console banner title from `OPENCART` to `PLAYWRIGHT AUTOMATION FRAMEWORK` and removed unused dead methods/CSS.

## 2026-12-30
- Updated `.github/workflows/playwright.yml` for GitHub Actions CI/CD:
  - Added `workflow_dispatch` manual trigger, `contents: read` permission, `concurrency` cancellation, and npm caching (`cache: 'npm'`).
  - Injected all required environment variables from GitHub Secrets (`BASE_URL`, `EMAIL`, `PASSWORD`, `NEWPASSWORD`, `EXPECTED_URL`, `EXPECTED_URL_AfterForgotPassword`) plus optional `TEST_ENV`/`TEST_AUTHOR`.
  - Added a pre-flight check step to report any missing repository secrets clearly before running tests.
  - Scoped browser installation to `npx playwright install --with-deps chromium` to match `playwright.config.js` and speed up CI.
  - Added artifact uploads for `custom-report/`, `test-results/` (including `junit.xml`), and `allure-results/` alongside `playwright-report/`.
- Updated `.env.example` to list all required and optional environment variables used by the tests and `custom-reporter.js`.
- Extended `.github/workflows/playwright.yml` to add live GitHub Pages report hosting and Gmail email notifications (keeping all existing steps intact):
  - Updated workflow permissions to `contents: write` for publishing to the `gh-pages` branch via `peaceiris/actions-gh-pages@v4`.
  - Generated Allure HTML report from `allure-results/` using `npx --yes allure-commandline generate`.
  - Combined Allure (`/allure/`), Playwright (`/playwright/`), and Custom (`/custom/`) HTML reports with a landing `index.html` and `.nojekyll` into `public/` and deployed to `gh-pages` (skipped on `pull_request` events).
  - Added an `if: always()` HTML email notification via `dawidd6/action-send-mail@v3` (`smtp.gmail.com:465`) using `MAIL_USERNAME`, `MAIL_PASSWORD`, and `MAIL_TO` secrets, with safely escaped commit/branch info and links to all three live reports plus the Actions run log.

