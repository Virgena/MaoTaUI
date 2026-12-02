import { useEffect, useState } from "react";
import { contrast } from "../../../src/core/color.ts";
import { COLOR_ROLES, COLOR_SCALE_STEPS, TOKEN_DESCRIPTIONS, TOKEN_NAMES } from "../../../src/core/tokens.ts";
import { Props } from "../components/Props.tsx";

const FOUNDATION_TOKENS = [
  "--mt-bg",
  "--mt-surface-1",
  "--mt-surface-2",
  "--mt-surface-3",
  "--mt-border",
  "--mt-border-strong",
  "--mt-text",
  "--mt-text-muted",
  "--mt-text-faint",
] as const;

function readTokens(): Record<string, string> {
  const style = getComputedStyle(document.documentElement);
  return Object.fromEntries(TOKEN_NAMES.map((name) => [name, style.getPropertyValue(name).trim()]));
}

export function ColorsPage() {
  const [tokens, setTokens] = useState<Record<string, string>>(readTokens);

  useEffect(() => {
    const observer = new MutationObserver(() => setTokens(readTokens()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  const value = (name: string) => tokens[name] ?? "";
  const ratio = (foreground: string, background: string) => {
    try {
      return contrast(value(foreground), value(background)).toFixed(2);
    } catch {
      return "—";
    }
  };

  return (
    <>
      <h1>色彩</h1>
      <p className="demo-note">
        MaoTaUI 的完整色板由 7 个语义角色、每个角色 11 级色阶、由对比度生成的配对前景、正文与次要文字，以及四级中性表面组成。所有颜色由 OKLCH 生成，亮暗模式分别校验 WCAG AA。
      </p>

      <h2>语义色 · 实心</h2>
      <p className="demo-note">
        每个角色提供 <code>--mt-{"{role}"}</code> 实心填充和 <code>--mt-on-{"{role}"}</code> 配对前景。前景从白色与近黑色中自动选择，保证文字和图标至少达到 4.5:1。
      </p>
      <div className="tone-grid">
        {COLOR_ROLES.map((role) => (
          <div
            className="tone"
            key={role}
            style={{ background: `var(--mt-${role})`, color: `var(--mt-on-${role})` }}
          >
            <span className="tone-aa">Aa</span>
            <span className="tone-name">{role}</span>
            <em>{value(`--mt-${role}`)}</em>
            <em>{ratio(`--mt-${role}`, `--mt-on-${role}`)}:1</em>
          </div>
        ))}
      </div>

      <h2>语义色 · 色阶</h2>
      <p className="demo-note">
        每个角色提供 <code>--mt-{"{role}"}-50</code> 至 <code>--mt-{"{role}"}-950</code> 的完整色阶。同一档位在所有色相上保持一致的明暗节奏；暗色主题反转方向，50 始终最贴近当前背景。
      </p>
      <div className="scale">
        {COLOR_ROLES.map((role) => (
          <div className="scale-row" key={role}>
            <b>{role}</b>
            <div className="scale-steps">
              {COLOR_SCALE_STEPS.map((step) => (
                <span className="scale-step" key={step}>
                  <i style={{ background: `var(--mt-${role}-${step})` }} />
                  <em>{step}</em>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h2>文字</h2>
      <p className="demo-note">
        正文使用 <code>--mt-text</code>，说明、时间戳和计数等次要文字使用 <code>--mt-text-muted</code>。两者在页面背景和所有中性表面上均达到 4.5:1；<code>--mt-text-faint</code> 只用于非关键的视觉提示，不承担正文或控件标签。
      </p>
      <div className="text-samples">
        <div className="text-sample">
          <strong>正文文字 · 页面背景</strong>
          <p>这个设置只影响当前工作区。</p>
          <p className="text-sample-muted">发布于 3 分钟前 · 12 条回复</p>
          <p className="text-sample-faint">弱提示：仅在必要时使用</p>
        </div>
        <div className="text-sample text-sample-raised">
          <strong>正文文字 · 卡片与浮层</strong>
          <p>修改会在保存后立即生效。</p>
          <p className="text-sample-muted">次要说明保持清晰可读</p>
          <p className="text-sample-faint">不要用弱提示承载关键信息</p>
        </div>
      </div>

      <h2>彩色文字</h2>
      <p className="demo-note">
        链接、选中标签、错误提示等使用 <code>--mt-{"{role}"}-text</code>，不要直接把实心填充当文字色使用。彩色文字取对应色阶中可读的一级，并对页面背景、中性表面和同角色柔和表面至少达到 4.5:1。
      </p>
      <div className="color-text-samples">
        {["--mt-bg", "--mt-surface-1"].map((background) => (
          <div className="color-text-sample" key={background} style={{ background: `var(${background})` }}>
            {COLOR_ROLES.map((role) => (
              <span
                className="color-text-chip"
                key={role}
                style={{ background: `var(--mt-${role}-soft)`, color: `var(--mt-${role}-text)` }}
              >
                {role}-text
              </span>
            ))}
          </div>
        ))}
      </div>

      <h2>语义色 · 表面</h2>
      <p className="demo-note">
        柔和表面用于提示条、状态块、徽标和低强调标签。它始终保持低对比面积，并与同角色的彩色文字搭配，避免把状态色铺满主要内容区域。
      </p>
      <div className="tone-grid">
        {COLOR_ROLES.map((role) => (
          <div
            className="tone"
            key={role}
            style={{ background: `var(--mt-${role}-soft)`, color: `var(--mt-${role}-text)` }}
          >
            <span className="tone-aa">Aa</span>
            <span className="tone-name">{role}</span>
            <em>{value(`--mt-${role}-soft`)}</em>
            <em>{ratio(`--mt-${role}-text`, `--mt-${role}-soft`)}:1</em>
          </div>
        ))}
      </div>

      <h2>表面 · 层级</h2>
      <p className="demo-note">
        页面底色、一级表面、二级表面和三级表面构成近中性层级。卡片与浮层用一级表面承载内容，控件与轨道使用二级表面，强调内嵌区域使用三级表面；描边和文字共享同一低彩度色系。
      </p>
      <div className="tone-grid">
        {FOUNDATION_TOKENS.map((token) => (
          <div
            className="tone"
            key={token}
            style={{
              background: `var(${token})`,
              color: token.startsWith("--mt-text") ? "var(--mt-bg)" : "var(--mt-text)",
              border: "1px solid var(--mt-border)",
            }}
          >
            <span className="tone-aa">Aa</span>
            <span className="tone-name">{TOKEN_DESCRIPTIONS[token]}</span>
            <em>{token.replace("--mt-", "")}</em>
            <em>{value(token)}</em>
          </div>
        ))}
      </div>

      <h2>令牌</h2>
      <Props
        head={["令牌", "说明", "当前值"]}
        rows={TOKEN_NAMES.map((name) => {
          const current = value(name);
          const swatch = /^#[0-9a-f]{3,8}$/i.test(current) ? <i style={{ background: current }} /> : null;
          return [name, TOKEN_DESCRIPTIONS[name], <span className="tok-val">{swatch}{current}</span>];
        })}
      />
    </>
  );
}
