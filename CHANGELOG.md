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

