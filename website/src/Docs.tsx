import { Suspense } from "react";
import { Crumbs } from "./components/Crumbs.tsx";
import { TopBar } from "./components/TopBar.tsx";
import { routes } from "./routes.ts";
import { useRoute } from "./useRoute.ts";
import { useTheme } from "./useTheme.ts";

export function Docs() {
  const page = useRoute();
  const { theme, toggle } = useTheme();
  const groups = [...new Set(routes.map((item) => item.group))];

  return (
    <>
      <TopBar theme={theme} onToggle={toggle} />
      <div className="layout">
        <aside className="sidebar" aria-label="文档导航">
          {groups.map((group) => (
            <section className="sidebar-group" key={group}>
              <h2 className="sidebar-heading">{group}</h2>
              <nav className="sidebar-links" aria-label={group}>
                {routes
                  .filter((item) => item.group === group)
                  .map((item) => (
                    <a
                      key={item.id}
                      href={`#/${item.id}`}
                      className={item.id === page.id ? "active" : ""}
                      aria-current={item.id === page.id ? "page" : undefined}
                    >
                      {item.label}
                    </a>
                  ))}
              </nav>
            </section>
          ))}
        </aside>
        <main className="content" key={page.id}>
          <Crumbs group={page.group} label={page.label} />
          <Suspense fallback={null}>
            <page.render />
          </Suspense>
        </main>
      </div>
    </>
  );
}
