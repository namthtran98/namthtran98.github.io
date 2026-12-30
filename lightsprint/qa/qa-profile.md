# QA profile

Read before any QA skill acts. Check facts before relying on them.
This profile records how to run QA in this codebase. It lists no tests, flows, tasks or
results: the E2E catalog file holds the spec inventory, task cards hold flow work and run
Pages hold results. The QA CI recipes are in `lightsprint/qa/ci/`.
Follow the QA golden rules in /qa-catalog.

## Scope

- Repos: namthtran98-github-io (holds this file). Other repos of the stack are other products.
- Include: the static portfolio site, on a 1280×800 desktop and a 390×844 phone. Source: task NAMSWO-66.
- Exclude: none
- Priorities: the pages `/`, `/en/`, the three lab pages in both languages and the 404 page. Source: task NAMSWO-66.

## Harness

### Run

One command builds the site and runs the specs, from the repo root:

```sh
npm --prefix e2e test
```

Run one-time setup in Sandbox below first. Add `-- --grep @smoke` to run one suite.

### Server

- Start: Playwright `webServer` builds the site and previews it on `127.0.0.1:4341`. It never reuses a running server.
- Build: `npm run build` in the repo root. The `webServer` command runs it.
- Evidence: `e2e/playwright.config.ts:23`

### CI triggers

None. Searched: `.github/workflows/`. The only workflow, `deploy.yml`, builds and deploys on a push to `main`. It runs no test.

### Not run in CI

- `default`: no workflow runs the specs.

### E2E catalog

`lightsprint/qa/qa-catalog.yml`

### Suite convention

The test title starts with `@smoke` or `@feature`. `--grep` selects a suite. Evidence: `e2e/tests/visitor-profile.spec.ts:18`, `e2e/tests/terminal-prompt.spec.ts:20`

### QA-flow directory

- Status: existing
- Path: `e2e/tests`
- Discovered by: `e2e/playwright.config.ts:7`

### Conventions doc

None found. Searched: the repo root and `e2e/`.

### Patterns to copy

- `e2e/tests/visitor-profile.spec.ts`: one `test()` with numbered `test.step` blocks, a check for outside and failed requests, and a second context without JavaScript.
- `e2e/tests/terminal-prompt.spec.ts`: typed commands in the command bar, negative cases, and `page.waitForURL` after each navigation.

## Change specs

- Directory: `e2e/tests`
- CI config: `default`
- Sign-in: none. The site has no accounts.
- Seed helpers: none. All content is in the repo.
- Rules:
  1. Add each new spec through job.files as namthtran98-github-io/e2e/tests/<scenario-key>.spec.ts. Never overwrite a file.
  2. Write one test() per scenario. Start its title with [<scenario-key>] and keep the scenario title after it.
  3. Wrap each major step in await test.step(...). Assert each check with expect.
  4. Use the roles, labels or data-testid values that the diff ships. Add no product test hook.
  5. Navigate with relative URLs. A CI config with no server of its own sets baseURL from LS_QA_BASE_URL and signs in with LS_QA_STORAGE_STATE and LS_QA_EXTRA_HEADERS.
  6. Seed data with the seed helpers. Never copy a secret into a file.
  7. Keep traces and screenshots on failure under test-results, relative to the test step cwd.

## Sandbox

1. The sandbox has Node 22.19, and the site needs Node 24. Run `export PATH="$(dirname "$(npx -y -p node@24 -c 'which node')"):$PATH"`.
2. Run `npm ci` in the repo root and in `e2e/`.
3. Run `./node_modules/.bin/playwright install chromium` in `e2e/`.
4. No env var or secret is necessary.
5. The stack previews this site as the service `profile` on port 4322. Set `service: "profile"` on each capture. The default service `web` on port 4321 is EngHub, another repo of the stack.

## Determinism

### Auth

None. The site has no sign-in.

### Fakes

None. The pages call no outside service. Fonts come from the `@fontsource/jetbrains-mono` package. Evidence: `src/layouts/Base.astro:2`

### Unfaked boundaries

- GitHub Pages: the specs run on `astro preview`. Missing: a deployed site.
- LinkedIn and GitHub links: the specs check the address only. They do not open the link.

### Test-only behavior

None found. Searched: `src/` and `astro.config.mjs` for `NODE_ENV`, `process.env`, `import.meta.env`, `navigator.webdriver` and user-agent checks.

### Visual assets

- JetBrains Mono 400 and 700 come from the package and ship with the build. Evidence: `src/layouts/Base.astro:2`

### Capture readiness

- Load both weights with `document.fonts.load`, then check that no font request failed. Evidence: `e2e/tests/terminal-prompt.spec.ts:42`

### Request policy

- Each request stays on the origin of the site. Treat an outside request as a defect.

## Roles

### Visitor

- Kind: persona
- Permissions: reads every page
- Sign-in: none
- Gaps: none
- Evidence: `src/layouts/Base.astro:1`

## Product map

### Home

- Entry points: `/`, `/en/`, `src/pages/index.astro`, `src/pages/en/index.astro`
- Roles: Visitor
- Notes: one component renders both languages, `src/components/HomePage.astro`.

### Labs

- Entry points: `/labs/<id>/`, `/en/labs/<id>/`, `src/pages/labs/[id].astro`, `src/pages/en/labs/[id].astro`
- Roles: Visitor
- Notes: one component renders both languages, `src/components/LabPage.astro`. Both pages share the Markdown body.

### Blog

- Entry points: `/blog/<id>/`, `src/pages/blog/[id].astro`
- Roles: Visitor
- Notes: only a post with `status: published` gets a page. Check the content before you expect a post page.

### Command bar

- Entry points: every page, `src/components/Prompt.astro`, `src/scripts/prompt.ts`
- Roles: Visitor
- Notes: the bar is hidden without JavaScript.

## Idiosyncrasies

### Node version

- Symptom: the web server stops with `Node.js v22.19.0 is not supported by Astro`.
- Cause: the sandbox has an old Node version.
- Action: put Node 24 first in `PATH`, see Sandbox step 1.
- Evidence: `package.json:7`
- Source: task NAMSWO-65 and NAMSWO-66, 2026-12-30

### Fixed viewport in specs

- Symptom: the `mobile` project uses a 1280×800 viewport.
- Cause: `test.use` in each spec replaces the project viewport.
- Action: read the `mobile` result as a second run, not as phone coverage. Inspect the phone layout separately.
- Evidence: `e2e/tests/visitor-profile.spec.ts:5`, `e2e/tests/terminal-prompt.spec.ts:5`
- Source: task NAMSWO-65, 2026-12-30

### Video of a manual context

- Symptom: a context from `browser.newContext()` records no video.
- Cause: the `video` option applies to the fixture context only.
- Action: set `recordVideo` on the context.
- Evidence: `e2e/tests/terminal-prompt.spec.ts:164`
- Source: task NAMSWO-64 and NAMSWO-65, 2026-12-30

### Output clears after navigation

- Symptom: the command bar output is empty after a page change.
- Cause: the `pageshow` handler clears it.
- Action: call `page.waitForURL` before you type the next command.
- Evidence: `src/scripts/prompt.ts`
- Source: task NAMSWO-65, 2026-12-30

### Preview server under an AI agent

- Symptom: Playwright reports that the web server stopped.
- Cause: Astro starts in the background when it detects an AI agent.
- Action: keep `ASTRO_PREVIEW_BACKGROUND=0`. Set it also when you start a preview by hand.
- Evidence: `e2e/playwright.config.ts:26`
- Source: repo config, 2026-12-30

## Best practices

- Check that the built pages have no phone number and make no outside request. Why: launch rules of the site. Source: task NAMSWO-66, `e2e/tests/visitor-profile.spec.ts:72`
