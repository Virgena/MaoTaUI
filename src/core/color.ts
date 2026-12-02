import {
  COLOR_ROLES,
  COLOR_SCALE_STEPS,
  type ColorRole,
  type ColorScaleStep,
  type ColorTokenName,
  type ColorValueName,
} from "./tokens.ts";

export type ColorTheme = "light" | "dark";
export type MonetTheme = ColorTheme;

export interface ColorValue {
  lightness: number;
  chroma: number;
  hue: number;
  hex: string;
}

const MIN_TEXT_CONTRAST = 4.5;
const MIN_UI_CONTRAST = 3;

interface RoleDefinition {
  hue: number;
  chroma: number;
  solidLightness: number;
  on: "light" | "dark";
}

const LIGHTNESS = [0.972, 0.945, 0.892, 0.82, 0.715, 0.62, 0.52, 0.44, 0.36, 0.28, 0.215] as const;
const CHROMA_FACTORS = [0.066, 0.132, 0.264, 0.453, 0.748, 1, 0.959, 0.811, 0.664, 0.516, 0.396] as const;
const ON_LIGHT = "#ffffff";
const ON_DARK = "#18191c";

const ROLE_DEFINITIONS = {
  primary: { hue: 255, chroma: 0.17, solidLightness: 0.55, on: "light" },
  secondary: { hue: 342, chroma: 0.2, solidLightness: 0.8, on: "dark" },
  info: { hue: 225, chroma: 0.13, solidLightness: 0.68, on: "dark" },
  success: { hue: 150, chroma: 0.15, solidLightness: 0.68, on: "dark" },
  warning: { hue: 80, chroma: 0.15, solidLightness: 0.78, on: "dark" },
  danger: { hue: 25, chroma: 0.21, solidLightness: 0.58, on: "light" },
  neutral: { hue: 250, chroma: 0.012, solidLightness: 0.52, on: "light" },
} satisfies Record<ColorRole, RoleDefinition>;

const FOUNDATIONS = {
  light: {
    bg: [0.977, 0.002, 250],
    surface1: [1, 0, 250],
    surface2: [0.955, 0.004, 250],
    surface3: [0.905, 0.007, 250],
    border: [0.86, 0.008, 250],
    borderStrong: [0.73, 0.012, 250],
    text: [0.2, 0.008, 250],
    textMuted: [0.46, 0.012, 250],
    textFaint: [0.64, 0.008, 250],
  },
  dark: {
    bg: [0.13, 0.004, 250],
    surface1: [0.18, 0.006, 250],
    surface2: [0.24, 0.008, 250],
    surface3: [0.3, 0.01, 250],
    border: [0.38, 0.012, 250],
    borderStrong: [0.52, 0.014, 250],
    text: [0.96, 0.004, 250],
    textMuted: [0.73, 0.008, 250],
    textFaint: [0.6, 0.007, 250],
  },
} as const;

export const THEME_SHADOWS = {
  light: {
    "--mt-shadow": "0 16px 42px rgb(10 12 15 / 0.08), 0 2px 8px rgb(10 12 15 / 0.05)",
    "--mt-shadow-overlay": "0 18px 48px rgb(10 12 15 / 0.18)",
  },
  dark: {
    "--mt-shadow": "0 18px 48px rgb(0 0 0 / 0.24)",
    "--mt-shadow-overlay": "0 20px 56px rgb(0 0 0 / 0.4)",
  },
} as const;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function gamma(value: number): string {
  const channel = value <= 0.0031308 ? 12.92 * value : 1.055 * value ** (1 / 2.4) - 0.055;
  return Math.round(clamp(channel, 0, 1) * 255)
    .toString(16)
    .padStart(2, "0");
}

export function oklchToHex(lightness: number, chroma: number, hue: number): string {
  const angle = (hue * Math.PI) / 180;
  const a = chroma * Math.cos(angle);
  const b = chroma * Math.sin(angle);
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const channelB = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
  return `#${gamma(r)}${gamma(g)}${gamma(channelB)}`;
}

function value(lightness: number, chroma: number, hue: number): ColorValue {
  return { lightness, chroma, hue, hex: oklchToHex(lightness, chroma, hue) };
}

export function luminance(hex: string): number {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`只支持 #rrggbb，收到: ${hex}`);
  const channel = (index: number) => {
    const color = parseInt(hex.slice(1 + index * 2, 3 + index * 2), 16) / 255;
    return color <= 0.03928 ? color / 12.92 : ((color + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(0) + 0.7152 * channel(1) + 0.0722 * channel(2);
}

export function contrast(a: string, b: string): number {
  const first = luminance(a);
  const second = luminance(b);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

function onColor(fill: string, preferred: "light" | "dark"): string {
  const primary = preferred === "light" ? ON_LIGHT : ON_DARK;
  const fallback = preferred === "light" ? ON_DARK : ON_LIGHT;
  return contrast(fill, primary) >= 4.5 ? primary : fallback;
}

export function foundationColors(theme: ColorTheme): Record<string, ColorValue> {
  return Object.fromEntries(
    Object.entries(FOUNDATIONS[theme]).map(([name, [lightness, chroma, hue]]) => [
      name,
      value(lightness, chroma, hue),
    ]),
  );
}

export function semanticScale(theme: ColorTheme, role: ColorRole): Record<ColorScaleStep, ColorValue> {
  const definition = ROLE_DEFINITIONS[role];
  return Object.fromEntries(
    COLOR_SCALE_STEPS.map((step, index) => {
      const sourceIndex = theme === "light" ? index : LIGHTNESS.length - 1 - index;
      const lightness = LIGHTNESS[sourceIndex]!;
      const chroma = definition.chroma * CHROMA_FACTORS[sourceIndex]!;
      return [step, value(lightness, chroma, definition.hue)];
    }),
  ) as Record<ColorScaleStep, ColorValue>;
}

export function semanticColors(
  theme: ColorTheme,
  role: ColorRole,
): { solid: ColorValue; on: string; text: ColorValue; soft: ColorValue } {
  const definition = ROLE_DEFINITIONS[role];
  const scale = semanticScale(theme, role);
  const solid = value(definition.solidLightness, definition.chroma, definition.hue);
  return {
    solid,
    on: onColor(solid.hex, definition.on),
    text: scale[theme === "light" ? "700" : "600"],
    soft: scale[theme === "light" ? "50" : "100"],
  };
}

export function validateColorTheme(theme: ColorTheme): void {
  const foundation = foundationColors(theme);
  const surfaces = [foundation.bg!, foundation.surface1!, foundation.surface2!, foundation.surface3!];

  for (const text of [foundation.text!, foundation.textMuted!]) {
    for (const surface of surfaces) {
      const ratio = contrast(text.hex, surface.hex);
      if (ratio < MIN_TEXT_CONTRAST) {
        throw new Error(`${theme}: 文字 ${text.hex} 对 ${surface.hex} 仅 ${ratio.toFixed(2)}:1`);
      }
    }
  }

  for (const role of COLOR_ROLES) {
    const colors = semanticColors(theme, role);
    const solidRatio = contrast(colors.solid.hex, colors.on);
    if (solidRatio < MIN_TEXT_CONTRAST) {
      throw new Error(`${theme}: ${role} 实心文字对比度仅 ${solidRatio.toFixed(2)}:1`);
    }

    for (const surface of [...surfaces, colors.soft]) {
      const ratio = contrast(colors.text.hex, surface.hex);
      if (ratio < MIN_TEXT_CONTRAST) {
        throw new Error(`${theme}: ${role}-text 对 ${surface.hex} 仅 ${ratio.toFixed(2)}:1`);
      }
    }

    const scale = semanticScale(theme, role);
    for (let index = 1; index < COLOR_SCALE_STEPS.length; index += 1) {
      const previous = luminance(scale[COLOR_SCALE_STEPS[index - 1]!].hex);
      const current = luminance(scale[COLOR_SCALE_STEPS[index]!].hex);
      if (theme === "light" ? current >= previous : current <= previous) {
        throw new Error(`${theme}: ${role} 色阶方向错误`);
      }
    }
  }

  const primary = semanticColors(theme, "primary").solid.hex;
  const focusRatio = contrast(primary, foundation.bg!.hex);
  if (focusRatio < MIN_UI_CONTRAST) {
    throw new Error(`${theme}: 主色焦点与页面底色对比度仅 ${focusRatio.toFixed(2)}:1`);
  }
}

export function colorTokens(theme: ColorTheme): Record<ColorValueName, string> {
  validateColorTheme(theme);
  const foundations = foundationColors(theme);
  const tokens = {
    "--mt-bg": foundations.bg!.hex,
    "--mt-surface-1": foundations.surface1!.hex,
    "--mt-surface-2": foundations.surface2!.hex,
    "--mt-surface-3": foundations.surface3!.hex,
    "--mt-border": foundations.border!.hex,
    "--mt-border-strong": foundations.borderStrong!.hex,
    "--mt-text": foundations.text!.hex,
    "--mt-text-muted": foundations.textMuted!.hex,
    "--mt-text-faint": foundations.textFaint!.hex,
  } as Record<ColorValueName, string>;

  for (const role of COLOR_ROLES) {
    const definition = ROLE_DEFINITIONS[role];
    const colors = semanticColors(theme, role);
    tokens[`--mt-${role}`] = colors.solid.hex;
    tokens[`--mt-on-${role}`] = onColor(colors.solid.hex, definition.on);
    tokens[`--mt-${role}-text`] = colors.text.hex;
    tokens[`--mt-${role}-soft`] = colors.soft.hex;
    const scale = semanticScale(theme, role);
    for (const step of COLOR_SCALE_STEPS) {
      tokens[`--mt-${role}-${step}`] = scale[step].hex;
    }
  }
  return tokens;
}

export function toneStyle(color: string): Record<string, string> {
  if (COLOR_ROLES.includes(color as ColorRole)) {
    return {
      "--c": `var(--mt-${color}-text)`,
      "--c-fill": `var(--mt-${color})`,
      "--on-c": `var(--mt-on-${color})`,
    };
  }
  const on = /^#[0-9a-f]{6}$/i.test(color)
    ? contrast(color, ON_LIGHT) >= 4.5
      ? ON_LIGHT
      : ON_DARK
    : "var(--mt-on-primary)";
  return { "--c": color, "--c-fill": color, "--on-c": on };
}

export function colorCss(theme: ColorTheme, selector: string): string {
  const tokens = colorTokens(theme);
  const lines = Object.entries({ ...tokens, ...THEME_SHADOWS[theme] })
    .map(([name, token]) => `  ${name}: ${token};`)
    .join("\n");
  return `${selector} {\n  color-scheme: ${theme};\n${lines}\n}`;
}

export function semanticColorName(role: string): role is ColorRole {
  return COLOR_ROLES.includes(role as ColorRole);
}

export type { ColorRole, ColorScaleStep, ColorTokenName, ColorValueName };
