export const COLOR_ROLES = [
  "primary",
  "secondary",
  "info",
  "success",
  "warning",
  "danger",
  "neutral",
] as const;

export const COLOR_SCALE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

export type ColorRole = (typeof COLOR_ROLES)[number];
export type ColorScaleStep = (typeof COLOR_SCALE_STEPS)[number];
export type ColorTokenName =
  | `--mt-${ColorRole}`
  | `--mt-on-${ColorRole}`
  | `--mt-${ColorRole}-text`
  | `--mt-${ColorRole}-soft`
  | `--mt-${ColorRole}-${ColorScaleStep}`;

export type ColorFoundationTokenName =
  | "--mt-bg"
  | "--mt-surface-1"
  | "--mt-surface-2"
  | "--mt-surface-3"
  | "--mt-border"
  | "--mt-border-strong"
  | "--mt-text"
  | "--mt-text-muted"
  | "--mt-text-faint";

export type ColorValueName = ColorFoundationTokenName | ColorTokenName;

const BASE_TOKEN_NAMES = [
  "--mt-bg",
  "--mt-surface-1",
  "--mt-surface-2",
  "--mt-surface-3",
  "--mt-border",
  "--mt-border-strong",
  "--mt-text",
  "--mt-text-muted",
  "--mt-text-faint",
  "--mt-shadow",
  "--mt-shadow-overlay",
  "--mt-radius-sm",
  "--mt-radius",
  "--mt-radius-lg",
  "--mt-radius-xl",
  "--mt-radius-pill",
  "--mt-space-1",
  "--mt-space-2",
  "--mt-space-3",
  "--mt-space-4",
  "--mt-space-5",
  "--mt-space-6",
  "--mt-fs-xs",
  "--mt-fs-sm",
  "--mt-fs-md",
  "--mt-fs-lg",
  "--mt-fs-xl",
  "--mt-fs-2xl",
  "--mt-lh",
  "--mt-lh-tight",
  "--mt-dur-press",
  "--mt-dur-fast",
  "--mt-dur",
  "--mt-ease",
  "--mt-font",
  "--mt-font-display",
  "--mt-font-cn",
  "--mt-mono",
] as const;

export type BaseTokenName = (typeof BASE_TOKEN_NAMES)[number];
export type TokenName = BaseTokenName | ColorTokenName;

export function colorNames(role: ColorRole): ColorTokenName[] {
  return [
    `--mt-${role}`,
    `--mt-on-${role}`,
    `--mt-${role}-text`,
    `--mt-${role}-soft`,
    ...COLOR_SCALE_STEPS.map((step) => `--mt-${role}-${step}` as ColorTokenName),
  ];
}

export const COLOR_TOKEN_NAMES: readonly ColorTokenName[] = COLOR_ROLES.flatMap(colorNames);
export const TOKEN_NAMES: readonly TokenName[] = [...BASE_TOKEN_NAMES, ...COLOR_TOKEN_NAMES];

const ROLE_LABELS: Record<ColorRole, string> = {
  primary: "主色",
  secondary: "辅助动作",
  info: "信息",
  success: "成功",
  warning: "警告",
  danger: "危险",
  neutral: "中性",
};

const BASE_DESCRIPTIONS: Record<BaseTokenName, string> = {
  "--mt-bg": "页面底色",
  "--mt-surface-1": "一级表面：卡片与浮层",
  "--mt-surface-2": "二级表面：控件与轨道",
  "--mt-surface-3": "三级表面：强调内嵌区域",
  "--mt-border": "常规描边",
  "--mt-border-strong": "悬停与强分隔描边",
  "--mt-text": "正文文字",
  "--mt-text-muted": "次要文字",
  "--mt-text-faint": "弱提示文字",
  "--mt-shadow": "卡片投影",
  "--mt-shadow-overlay": "浮层投影",
  "--mt-radius-sm": "小圆角（9px）",
  "--mt-radius": "常规模块圆角（12px）",
  "--mt-radius-lg": "控件圆角（12px）",
  "--mt-radius-xl": "卡片圆角（16px）",
  "--mt-radius-pill": "胶囊圆角",
  "--mt-space-1": "4px 间距",
  "--mt-space-2": "8px 间距",
  "--mt-space-3": "12px 间距",
  "--mt-space-4": "16px 间距",
  "--mt-space-5": "24px 间距",
  "--mt-space-6": "32px 间距",
  "--mt-fs-xs": "12px 字号",
  "--mt-fs-sm": "13px 字号",
  "--mt-fs-md": "14px 字号",
  "--mt-fs-lg": "16px 字号",
  "--mt-fs-xl": "20px 字号",
  "--mt-fs-2xl": "26px 字号",
  "--mt-lh": "正文行高",
  "--mt-lh-tight": "紧凑行高",
  "--mt-dur-press": "按下动效时长",
  "--mt-dur-fast": "快速过渡时长",
  "--mt-dur": "常规过渡时长",
  "--mt-ease": "标准缓动曲线",
  "--mt-font": "界面字体栈",
  "--mt-font-display": "展示字体栈",
  "--mt-font-cn": "中文衬线字体栈",
  "--mt-mono": "等宽字体栈",
};

const colorDescriptions = Object.fromEntries(
  COLOR_ROLES.flatMap((role) => {
    const label = ROLE_LABELS[role];
    return [
      [`--mt-${role}`, `${label}实心色`],
      [`--mt-on-${role}`, `${label}实心上的文字`],
      [`--mt-${role}-text`, `${label}彩色文字`],
      [`--mt-${role}-soft`, `${label}柔和表面`],
      ...COLOR_SCALE_STEPS.map((step) => [`--mt-${role}-${step}`, `${label}色阶 ${step}`]),
    ];
  }),
) as Record<ColorTokenName, string>;

export const TOKEN_DESCRIPTIONS: Record<TokenName, string> = {
  ...BASE_DESCRIPTIONS,
  ...colorDescriptions,
};
