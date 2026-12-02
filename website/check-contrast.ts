import { validateColorTheme } from "../src/core/color.ts";

for (const theme of ["light", "dark"] as const) {
  validateColorTheme(theme);
  console.log(`${theme}: 语义色、文字、表面、实心与色阶对比度检查通过`);
}
