# Troop Challenge

[![Playwright Tests](https://github.com/sdinonno/troop-challenge/actions/workflows/playwright.yml/badge.svg)](https://github.com/sdinonno/troop-challenge/actions/workflows/playwright.yml)

UI test automation with **Playwright** and **TypeScript** against [The Internet](https://the-internet.herokuapp.com).

This project was originally developed as part of a recruitment process for Troop. Although the process has ended, I still use it to practice and experiment with new ideas. See the [original challenge](tests/utils/challenge.md).

## What it covers

| Feature | Scenarios |
|---|---|
| Form authentication | Valid login, wrong and empty credentials |
| Dynamic content | Content changes on reload, static content through the link and the query parameter |
| Dropdown | Available options, default placeholder, selecting and switching options |

Tests run on Chromium, Firefox and WebKit.

## Project structure

```
tests/*.spec.ts   Test cases written as Given / When / Then steps
tests/pages/      Page Object Model
tests/fixtures.ts Playwright fixtures that create and open each page
tests/data/       Test data
tests/utils/      Routes and challenge description
```

## Getting started

Requires Node.js 20 or higher.

```bash
git clone https://github.com/sdinonno/troop-challenge.git
cd troop-challenge
npm ci
npx playwright install --with-deps
```

## Running the tests

```bash
npm test                           # all browsers
npm test -- --project=chromium     # a single browser
npm run test:staging               # use .env.staging
npm run typecheck                  # TypeScript check
npm run report                     # open the HTML report
```

## Configuration

`BASE_URL` defaults to `https://the-internet.herokuapp.com`. To override it, copy `.env.example` to `.env.dev`, `.env.staging` or `.env.prod`.

## Continuous integration

GitHub Actions type checks and runs the suite on every push and pull request to `main`, and uploads the HTML report. A Slack notification is sent when the `SLACK_WEBHOOK_URL` secret is set.
