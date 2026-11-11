import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { API_SECURITY_HEADERS, securityHeaders } from "./middlewares/security-headers.ts";

test("API middleware sets restrictive response headers", () => {
  const actual = new Map<string, string>();
  let calledNext = false;

  securityHeaders(
    {} as never,
    { setHeader: (name: string, value: string) => actual.set(name, value) } as never,
    (() => {
      calledNext = true;
    }) as never,
  );

  assert.deepEqual(Object.fromEntries(actual), API_SECURITY_HEADERS);
  assert.equal(calledNext, true);
});

test("API disables browser cross-origin access and unused body parsing", () => {
  const appSource = readFileSync(new URL("./app.ts", import.meta.url), "utf8");
  assert.doesNotMatch(appSource, /\bcors\b|express\.json|express\.urlencoded/);
  assert.match(appSource, /app\.use\(securityHeaders\)/);
  assert.match(appSource, /app\.disable\("x-powered-by"\)/);
});

test("the platform health check remains the only API route", () => {
  const health = readFileSync(
    new URL("./routes/health.ts", import.meta.url),
    "utf8",
  );
  const routes = readFileSync(
    new URL("./routes/index.ts", import.meta.url),
    "utf8",
  );
  const artifact = readFileSync(
    new URL("../.replit-artifact/artifact.toml", import.meta.url),
    "utf8",
  );

  assert.match(health, /router\.get\("\/healthz"/);
  assert.match(routes, /router\.use\(healthRouter\)/);
  assert.match(artifact, /path\s*=\s*"\/api\/healthz"/);
});
