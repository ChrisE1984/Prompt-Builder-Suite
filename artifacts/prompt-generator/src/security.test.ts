import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createChartStyleText, REPLIT_ALLOWED_HOSTS } from "./lib/security.ts";

test("Vite allows only Replit preview host suffixes", () => {
  assert.deepEqual(REPLIT_ALLOWED_HOSTS, [".replit.dev", ".repl.co"]);

  const viteConfig = readFileSync(
    new URL("../vite.config.ts", import.meta.url),
    "utf8",
  );
  assert.equal((viteConfig.match(/allowedHosts:/g) ?? []).length, 2);
  assert.doesNotMatch(viteConfig, /allowedHosts:\s*true/);
});

test("chart styles reject unsafe identifiers, keys, and color values", () => {
  const css = createChartStyleText("chart-safe_1", {
    value: { color: "#1a2b3c" },
    area: { theme: { light: "rgb(1 2 3 / 50%)", dark: "hsl(220 20% 40%)" } },
    'x"] { color: red } .attacker': { color: "red" },
    safe: { color: "red; } body { background: url(https://bad.example)" },
    payload: { color: "</style><script>alert(1)</script>" },
    remote: { color: "url(https://bad.example/track)" },
  });

  assert.match(css, /--color-value: #1a2b3c;/);
  assert.match(css, /--color-area: rgb\(1 2 3 \/ 50%\);/);
  assert.match(css, /--color-area: hsl\(220 20% 40%\);/);
  assert.doesNotMatch(css, /attacker|background|script|https:/i);
  assert.equal(createChartStyleText('chart-"]{}', { value: { color: "red" } }), "");

  const chartComponent = readFileSync(
    new URL("./components/ui/chart.tsx", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(chartComponent, /dangerouslySetInnerHTML/);
});

test("generated prompt content remains ordinary escaped React text", () => {
  const preview = readFileSync(
    new URL("./components/PromptPreview.tsx", import.meta.url),
    "utf8",
  );
  assert.match(preview, /<p[^>]*>\s*\{prompt\}\s*<\/p>/s);
  assert.doesNotMatch(preview, /dangerouslySetInnerHTML/);
});

test("production continues to serve the built static artifact", () => {
  const artifact = readFileSync(
    new URL("../.replit-artifact/artifact.toml", import.meta.url),
    "utf8",
  );
  assert.match(artifact, /serve\s*=\s*"static"/);
  assert.match(artifact, /publicDir\s*=\s*"artifacts\/prompt-generator\/dist\/public"/);
});
