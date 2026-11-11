export const REPLIT_ALLOWED_HOSTS = [".replit.dev", ".repl.co"] as const;

type ChartTheme = "light" | "dark";

type ChartStyleConfig = {
  color?: string;
  theme?: Partial<Record<ChartTheme, string>>;
};

const SAFE_CHART_KEY = /^[A-Za-z_][A-Za-z0-9_-]*$/;
const SAFE_CHART_ID = /^chart-[A-Za-z0-9_-]+$/;
const SAFE_COLOR =
  /^(?:#[\da-f]{3}|#[\da-f]{4}|#[\da-f]{6}|#[\da-f]{8}|[a-z]+|var\(--(?:chart|color)-[a-z0-9_-]+\)|(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)\([a-z0-9.%\s,+/-]+\))$/i;

function isSafeColor(value: string): boolean {
  const color = value.trim();
  if (!color || color.length > 128 || !SAFE_COLOR.test(color)) {
    return false;
  }

  if (typeof CSS !== "undefined" && typeof CSS.supports === "function") {
    return CSS.supports("color", color);
  }

  return true;
}

export function createChartStyleText(
  id: string,
  config: Record<string, ChartStyleConfig>,
): string {
  if (!SAFE_CHART_ID.test(id)) {
    return "";
  }

  const colorsByTheme: Record<ChartTheme, string[]> = {
    light: [],
    dark: [],
  };

  for (const [key, item] of Object.entries(config)) {
    if (!SAFE_CHART_KEY.test(key)) {
      continue;
    }

    for (const theme of ["light", "dark"] as const) {
      const color = item.theme ? item.theme[theme] : item.color;
      if (color && isSafeColor(color)) {
        colorsByTheme[theme].push(`  --color-${key}: ${color.trim()};`);
      }
    }
  }

  const rules = [
    colorsByTheme.light.length > 0
      ? `[data-chart="${id}"] {\n${colorsByTheme.light.join("\n")}\n}`
      : "",
    colorsByTheme.dark.length > 0
      ? `.dark [data-chart="${id}"] {\n${colorsByTheme.dark.join("\n")}\n}`
      : "",
  ].filter(Boolean);

  return rules.join("\n");
}
