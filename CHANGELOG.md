# Changelog

All changes made to this project are tracked here by date.

## 2026-12-26
- Created `CHANGELOG.md` to track every future code change with dates and a summary list.

## 2026-12-28
- Created `Jenkinsfile` (declarative Windows pipeline) configured specifically for this project's `package.json`, `playwright.config.js` (`chromium` project), test tags (`@Smoke`, `@Sanity`, `@NegativeTest`), Jenkins secret credentials, and `playwright-report/` publishing (replacing the deleted template-based `JenkinsFile`).

