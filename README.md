# xliffai.com — Playwright Test Suite

[![Playwright tests](https://github.com/<your-username>/xliffai-tests/actions/workflows/playwright.yml/badge.svg)](https://github.com/<your-username>/xliffai-tests/actions/workflows/playwright.yml)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

End-to-end and API tests for **[xliffai.com](https://xliffai.com)** — a web app that translates XLIFF localization files with AI (Ruby on Rails, Google OAuth login, Stripe subscriptions).

The project started as exploratory testing of the product and grew into an automated regression suite: **37 tests** covering public pages, access control, SEO, the API and the authenticated user area.

## Highlights

- **Page Object Model** with an abstract `BasePage` — every page declares only its `path` and locators.
- **Custom fixtures** that create and open page objects, so tests start already on the right page.
- **Two Playwright projects**: `public` (anonymous, runs in CI) and `app` (authenticated via a saved session).
- **Readable reports**: `test.step` blocks, custom assertion messages, `expect.soft` where every failure matters.
- **Stable by design**: tests create their own state (e.g. an empty search instead of relying on an empty account) and check business rules instead of hard-coded numbers.
- **Known bugs as `test.fixme` regression tests** — they become regular checks the moment the fix ships.
- **Safe on production**: destructive actions (regenerating the API key, unsubscribing, payments) are never clicked; uploads use tiny in-memory files to save word quota.
- **CI** on GitHub Actions for every push, PR and on a weekday schedule.

## Tech stack

Playwright · TypeScript · Node.js · GitHub Actions

## Project structure

```
xliffai-tests/
├── pages/                    # Page Objects
│   ├── BasePage.ts           #   abstract parent: path, open(), shared behaviour
│   ├── DashboardPage.ts
│   ├── NewTranslationPage.ts
│   ├── ProfilePage.ts
│   ├── SettingsPage.ts
│   └── TranslationsPage.ts
├── fixtures/
│   └── fixtures.ts           # custom fixtures: open a page object before the test
├── test-data/                # routes, language IDs, sample XLIFF files
├── utils/                    # small helpers (sitemap parser, number parsing)
├── tests/
│   ├── public-*.spec.ts      # no login — project "public"
│   └── app-*.spec.ts         # logged-in user — project "app"
├── .github/workflows/        # CI pipeline
└── playwright.config.ts
```

## Test coverage

| Area | File | What is checked |
|---|---|---|
| Public pages | `public-pages.spec.ts` | 6 pages return 200 with title and `<h1>`; login page; no duplicates in `sitemap.xml` |
| Access control | `public-access.spec.ts` | 5 private pages redirect anonymous users to login |
| API | `public-api.spec.ts` | `/api/v1/translations` without a key → `401` JSON |
| Blog | `public-blog.spec.ts` | every blog post listed in the sitemap returns 200 |
| SEO | `public-seo.spec.ts` | title, meta description and canonical on 7 pages |
| Session | `app-smoke.spec.ts` | saved session is valid, dashboard opens |
| Translations | `app-translations.spec.ts` | empty state, search filter in URL, word usage counter rules |
| Account | `app-account.spec.ts` | Settings, active subscription, word limit consistent across pages, CSV/PDF export |
| New translation | `app-new-translation.spec.ts` | form fields and defaults, language picker, `.txt` upload rejected |
| Validation | `app-validation.spec.ts` | regression tests for known bugs (`fixme`) |

**Last local run:** 34 passed · 3 skipped (`fixme`).

## Bugs found

Manual exploratory testing of the main flow (upload XLIFF → AI translation) found **4 functional bugs** (2 critical) and several minor SEO/accessibility issues. All were reported to the developer. The server-side validation bugs are covered by `fixme` regression tests in `app-validation.spec.ts`.

## Getting started

```bash
npm ci
npx playwright install chromium   # or use the system Google Chrome (default locally)
```

### Run public tests (no login needed)

```bash
npm run test:public
```

### Run authenticated tests

The app uses Google OAuth only, and Google blocks automated logins. The `app` tests reuse a session saved once by hand:

```bash
npm run auth:save   # log in with Google in the opened browser, then close it
npm run test:app
```

The session is stored in `.auth/user.json`, which is git-ignored. Re-run `auth:save` when it expires.

### Other commands

| Command | Description |
|---|---|
| `npm test` | run everything |
| `npm run test:ui` | Playwright UI mode |
| `npm run test:headed` | watch the browser |
| `npx playwright test --grep @smoke` | smoke tests only |
| `npm run report` | open the last HTML report |

Set `BASE_URL` to run against another environment (see `.env.example`).

## Roadmap

- [ ] End-to-end flow: upload → translation completes → download result (blocked by a backend bug)
- [ ] Run `app` tests in CI once a test login is available
- [ ] Admin panel coverage
- [ ] Authenticated API tests with an API key
- [ ] Access checks between two accounts

---

Author: **Karolina Svidzinska** — QA Engineer
