# Prompt Generator and API threat model

**Review date:** 2026-11-11  
**Scope:** Prompt Generator artifact and the shared API service

## Verified architecture and exposed surfaces

- The workspace uses application routing. In `.replit`, local port `24788` maps
  to external port `80` for the Prompt Generator, and local port `8080` maps to
  external port `8080` for the API.
- The Prompt Generator development workflow runs Vite on `PORT` and requires
  `BASE_PATH`. Its development and preview servers accept only the Replit
  preview hostname suffixes `.replit.dev` and `.repl.co`.
- Prompt Generator production is configured in
  `artifacts/prompt-generator/.replit-artifact/artifact.toml` to build to
  `artifacts/prompt-generator/dist/public` and serve that directory as a static
  artifact with an SPA rewrite. Production does not run Vite's development or
  preview server.
- The API artifact routes `/api` to the Express service on port `8080`. Its
  production command runs the built Node server, and its startup health probe
  is `/api/healthz`.
- The API route inventory contains only `GET /api/healthz`, which returns the
  fixed response `{"status":"ok"}`. The Prompt Generator has no application API
  calls; prompt generation and display happen in the browser.
- The deployment service reported `isDeployed: false` and no successful
  production build during this review. Therefore, no production URL or live
  production response headers were available to inspect.

## Assets and trust boundaries

- Prompt text is user-controlled and may contain arbitrary markup-like text.
  It is displayed as a React text child, so React escapes it; the app does not
  interpret prompts as HTML or send them to the API.
- Prompt text remains in browser state unless the user copies it. The browser
  clipboard is the only external destination initiated by the app.
- Chart configuration is application-supplied but is treated as untrusted at
  the style-generation boundary. Chart IDs, keys, and color values are checked
  before CSS text is produced; the style element uses a normal React text
  child rather than an HTML injection sink.
- The API is reachable through the artifact route. It exposes no user data or
  state-changing operations. Cross-origin browser access is disabled, and
  unused request-body parsers are not mounted.
- Replit's application router and publishing edge are trust boundaries for
  routing, TLS termination, static hosting, deployment access control, and
  edge-provided headers. Vite host filtering is not an authentication control.

## Controls verified in code

- Vite `server.allowedHosts` and `preview.allowedHosts` use only
  `.replit.dev` and `.repl.co`; the unrestricted `true` setting is removed.
- Prompt Generator production remains static, and the focused regression test
  checks that the artifact does not switch to a Vite process.
- Chart styles reject unsafe IDs, configuration keys, and color values, and
  are rendered without `dangerouslySetInnerHTML`.
- The API disables `X-Powered-By`, emits a restrictive Content Security Policy,
  `Cross-Origin-Resource-Policy`, `Referrer-Policy`, `X-Content-Type-Options`,
  `X-Frame-Options`, and `Cache-Control: no-store`.
- API CORS middleware and unused JSON/urlencoded body parsing were removed.
  The platform health route remains available.
- Focused checks cover the host suffixes, static production mode, chart style
  validation, literal prompt rendering, API headers, disabled CORS/body
  parsing, and health-route registration.

## Dependency and static-analysis review

- The initial workspace dependency audit found vulnerable versions in the
  Vite and Express runtime paths. Vite was updated to `7.3.8`; Express was
  updated to `5.3.0`, resolving `body-parser` to `2.4.0`, `proxy-addr` to
  `2.0.8`, and `qs` to `6.17.1`. The follow-up scan no longer reports
  advisories for those packages.
- The follow-up workspace scan still reports `11 critical`, `27 high`,
  `14 moderate`, and `5 low` dependency findings. The API production
  dependency tree no longer contains the patched Express/Vite advisories.
  Remaining findings are:
  - `orval@8.5.3` has 11 critical and 1 high code-generation advisories. It is
    a development dependency and currently generates code from the
    repository's checked-in API specification; do not process untrusted
    specifications with this version. A compatible patched release is
    available, but the generator was not upgraded in this scoped task.
  - `zod@3.25.76` has a high advisory involving memory use when validating
    oversized arrays; the reported fix is `4.6.6`, which would require a major
    version migration from the workspace's Zod 3 dependency. The only API use
    in the deployed route validates a fixed health response, not attacker
    supplied arrays.
  - Other findings are outside the API's production dependency tree:
    `@babel/core` (low), `baseline-browser-mapping` (moderate),
    `brace-expansion` (4 high, 2 moderate), `browserslist` (2 high),
    `esbuild` (low), `fast-copy` (moderate), `fast-uri` (8 high, 2 moderate,
    2 low), `js-yaml` (3 high, 1 moderate), `linkify-it` (2 high),
    `markdown-it` (2 high, 2 moderate, 1 low), `minimatch` (moderate),
    `nanoid` (high, 2 moderate), `postcss` (high, moderate),
    `postcss-selector-parser` (moderate), and `source-map-js` (high).
- The static code scan and privacy/dataflow scan returned no findings.

## Remaining risks and verification limits

- Production security headers for the static Prompt Generator and headers
  added by Replit's publishing edge could not be checked because there is no
  published deployment. Verify the live static and API responses after
  publishing; do not infer deployment behavior from the Vite preview.
- TLS, HSTS, and static-host response headers are edge/platform controls, not
  configured by this app's static artifact. They remain unverified here.
- The API health route is intentionally unauthenticated for the platform
  startup probe. If data or mutating routes are added, reassess authentication,
  authorization, input validation, request limits, and CORS before exposing
  them.
- Vite preview host filtering protects against arbitrary Host headers only;
  access to development previews must continue to rely on Replit's separate
  preview access controls.
