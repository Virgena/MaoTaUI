import { iconSvg } from "../../src/core/icons.ts";

const logo = iconSvg("palette", { size: 40, strokeWidth: 2 }).replaceAll(
  "currentColor",
  "#1570d1",
);

export const LOGO = `data:image/svg+xml;utf8,${encodeURIComponent(logo)}`;
