import * as React from "react";
import { Link, NavLink, useParams } from "react-router";
import { Heart, ChevronLeft, ChevronRight, FileJson, ShieldCheck, ExternalLink } from "lucide-react";
import { byKind, registryMap, type ItemKind } from "@/registry/manifest";
import { cn } from "@/registry/strata/lib/utils";
import { itemHref, loadDemoSource, loadSource } from "@/site/lib/catalog";
import { Playground } from "@/site/components/Playground";
import { CodeBlock } from "@/site/components/CodeBlock";
import type { Mode } from "@/registry/strata/lib/tokens";
import { targetPath } from "@/registry/manifest/transport";
import { UseSelection } from "@/site/components/UseSelection";
import { useAllThemes, usePrefs } from "@/site/store";
import { useI18n } from "@/site/i18n";

import { displayTitle, shelfTitle, libraryOf } from "@/site/lib/shelf";
import { exampleFor } from "@/registry/manifest/examples";

export default function ItemDetailPage({ kind }: { kind: Extract<ItemKind, "ui" | "background" | "motion" | "block"> }) {
  const { name = "" } = useParams();
  const item = registryMap[name];
  const hidden = usePrefs(s=>s.hidden);
  const siblings = React.useMemo(()=>byKind(kind).filter(entry=>!hidden.includes(entry.name)), [kind,hidden]);
  const favorites = usePrefs((s) => s.favorites);
  const toggleFavorite = usePrefs((s) => s.toggleFavorite);
  const pushRecent = usePrefs((s) => s.pushRecent);
  const { t, itemText, categoryText, lang } = useI18n();

  const themes = useAllThemes();
  const [view, setView] = React.useState<{themeId:string;mode:Mode}>();
  const [values, setValues] = React.useState<Record<string, unknown> | null>(null);
  const [sourceTab, setSourceTab] = React.useState<"usage" | "source" | "demo">("usage");
  const [fileIdx, setFileIdx] = React.useState(0);
  const [sourceCode, setSourceCode] = React.useState("");
  const [demoCode, setDemoCode] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (item) pushRecent(item.name);
    setFileIdx(0);
    setSourceTab("usage");
  }, [item?.name]);

  React.useEffect(() => {
    if (!item) return;
    const file = item.files[fileIdx] ?? item.files[0];
    let active = true;
    setSourceCode("");
    setDemoCode(null);
    if (file) loadSource(file).then(text => { if (active) setSourceCode(text); });
    loadDemoSource(item.name).then(text => { if (active) setDemoCode(text); });
    return () => { active = false; };
  }, [item, fileIdx]);

  const grouped = React.useMemo(() => {
    const map = new Map<string, typeof siblings>();
    for (const s of siblings) {
      const list = map.get(s.category) ?? [];
      list.push(s);
      map.set(s.category, list);
    }
    return Array.from(map.entries());
  }, [siblings]);

  if (!item || item.kind !== kind) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="heading text-2xl">{t.detail.notFound}</h1>
        <p className="mt-2 text-sm text-fg-muted">“{name}”</p>
        <Link
          to={`/${kind === "ui" ? "components" : kind === "background" ? "backgrounds" : kind === "block" ? "templates" : "motion"}`}
          className="mt-4 inline-block text-sm text-accent-ink hover:underline"
        >
          {t.detail.backCatalog}
        </Link>
      </div>
    );
  }

  const txt = itemText(item);
  const dependency = libraryOf(item);
  const idx = siblings.findIndex((s) => s.name === item.name);
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx < siblings.length - 1 ? siblings[idx + 1] : null;
  const fav = favorites.includes(item.name);
  const usage = exampleFor(item, values ?? {}, lang);

  const catalogPath = itemHref(item).split("/").slice(0,2).join("/");
  const linked = (item.registryDependencies ?? []).map(key => registryMap[key])
    .filter(entry => entry && (entry.kind === "ui" || entry.kind === "motion"));

  return (
    <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-4 py-8 sm:px-6 min-[1440px]:grid-cols-[182px_minmax(0,1fr)]">
      {/* Left sidebar */}
      <aside className="hidden min-[1440px]:block">
        <div className="sticky top-24 max-h-[calc(100dvh-6rem)] overflow-y-auto pr-2">
          {grouped.map(([cat, list]) => (
            <div key={cat} className="mb-5">
              <div className="eyebrow mb-1.5 px-2">{categoryText(cat)}</div>
              <div className="flex flex-col gap-0.5">
                {list.map((s) => (
                  <NavLink
                    key={s.name}
                    to={itemHref(s)}
                    className={({ isActive }) =>
                      cn(
                        "rounded-md px-2.5 py-1.5 text-xs transition-ui",
                        isActive
                          ? "bg-accent-soft font-medium text-accent-ink"
                          : "text-fg-muted hover:bg-hover hover:text-fg",
                      )
                    }
                  >
                    {displayTitle(s)}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main content */}
      <article className="piece-detail min-w-0 space-y-6">
        <header className="piece-heading">
          <div>
            <Link to={catalogPath + "?category=" + encodeURIComponent(item.category)} className="piece-kind">
              <ChevronLeft/>{txt.category}
            </Link>
            <h1>{displayTitle(item)}{lang==="zh"&&<small>{shelfTitle(item,"zh")}</small>}</h1>
          </div>
          <div className="piece-exports">
            <button type="button" onClick={() => toggleFavorite(item.name)}
              aria-pressed={fav} className="kit-action">
              <Heart fill={fav ? "currentColor" : "none"} />
              {fav ? t.detail.saved : t.detail.save}
            </button>
            <UseSelection key={item.name} items={[item]} values={values ?? undefined}
              previewTheme={themes.find(t => t.id === view?.themeId)} previewMode={view?.mode}/>
          </div>
          <p>{txt.description}</p>
        </header>

        <Playground key={item.name} item={item} onValuesChange={setValues} onViewChange={setView} />

        <div className="piece-resources">
          {dependency && <a href={dependency.url} target="_blank" rel="noreferrer">{dependency.name}<ExternalLink size={14}/></a>}
          {item.dependencies?.filter(dep=>!dep.startsWith("@types/")).map(dep => <code key={dep}>{dep}</code>)}
          {linked.length > 0 && <>
            <span>{lang === "zh" ? "包含" : "Includes"}</span>
            {linked.map(entry => <Link to={itemHref(entry)} key={entry.name}>{itemText(entry).title}</Link>)}
          </>}
          <a href={"/r/"+item.name+".json"} target="_blank" rel="noreferrer">
            <FileJson size={15} />{lang === "zh" ? "查看注册表" : "Registry JSON"}
          </a>
        </div>

        {/* Code tabs */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-surface-2 p-1">
              {(
                [
                  ["usage", t.detail.usageTab],
                  ["source", t.detail.sourceTab(item.files.length)],
                  ...(demoCode ? ([["demo", t.detail.demoTab]] as const) : []),
                ] as const
              ).map(([tabKey, label]) => (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => setSourceTab(tabKey)}
                  className={cn(
                    "rounded-md px-3 py-1 text-xs font-medium transition-ui",
                    sourceTab === tabKey ? "bg-surface text-fg shadow-xs" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            {sourceTab === "source" && item.files.length > 1 && (
              <div className="flex flex-wrap gap-1">
                {item.files.map((f, i) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFileIdx(i)}
                    className={cn(
                      "rounded-sm px-2 py-1 font-mono text-2xs transition-ui",
                      fileIdx === i ? "bg-accent-soft text-accent-ink" : "text-fg-muted hover:bg-hover",
                    )}
                  >
                    {f.split("/").pop()}
                  </button>
                ))}
              </div>
            )}
          </div>

          {sourceTab === "usage" && (
            <CodeBlock code={usage ?? `// ${txt.title}`} filename="usage.tsx" lang="tsx" />
          )}
          {sourceTab === "source" && (
            <CodeBlock code={sourceCode} filename={targetPath(item.files[fileIdx] ?? item.files[0],item.kind)} collapsible />
          )}
          {sourceTab === "demo" && demoCode && (
            <CodeBlock code={demoCode} filename={`demo/${item.name}.tsx`} collapsible />
          )}
        </section>

        {item.props && item.props.length > 0 && (
          <section className="space-y-3">
            <h2 className="heading text-xl">{t.detail.apiTitle}</h2>
            <div className="edge border-border overflow-x-auto rounded-lg bg-surface">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="edge-b border-border bg-surface-2 text-fg-muted">
                    <th className="px-4 py-2.5 font-medium">{t.detail.propCol}</th>
                    <th className="px-4 py-2.5 font-medium">{t.detail.typeCol}</th>
                    <th className="px-4 py-2.5 font-medium">{t.detail.defaultCol}</th>
                    <th className="px-4 py-2.5 font-medium">{t.detail.descCol}</th>
                  </tr>
                </thead>
                <tbody>
                  {item.props.map((p) => (
                    <tr key={p.name} className="edge-b border-border last:border-b-0">
                      <td className="px-4 py-2.5 font-mono font-medium text-accent-ink">{p.name}</td>
                      <td className="px-4 py-2.5 font-mono text-fg-muted">{p.type}</td>
                      <td className="px-4 py-2.5 font-mono text-fg-subtle">{p.default ?? String(item.controls?.find(c => c.name === p.name)?.default ?? "—")}</td>
                      <td className="px-4 py-2.5 text-fg-muted">{p.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {(item.a11y || (item.credits && item.credits.length > 0)) && (
          <section className="grid gap-4 md:grid-cols-2">
            {item.a11y && (
              <div className="edge border-border rounded-lg bg-surface p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-fg">
                  <ShieldCheck className="size-4 text-success" />
                  {t.detail.a11yTitle}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-fg-muted">{item.a11y}</p>
              </div>
            )}
            {item.credits && item.credits.length > 0 && (
              <div className="edge border-border rounded-lg bg-surface p-4">
                <div className="text-xs font-medium text-fg">{t.detail.creditsTitle}</div>
                <ul className="mt-2 space-y-1.5 text-xs text-fg-muted">
                  {item.credits.map((c) => (
                    <li key={c.name} className="flex flex-wrap items-center gap-1.5">
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-accent-ink hover:underline"
                      >
                        {c.name} <ExternalLink className="size-3" />
                      </a>
                      <span className="rounded-xs bg-surface-2 px-1.5 py-0.5 font-mono text-2xs">{c.license}</span>
                      <span className="text-2xs text-fg-subtle">({lang === "zh" ? c.relation === "uses" ? "交互依赖" : c.relation === "inspired" ? "设计参考" : "改编" : c.relation})</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        <nav className="edge-t border-border flex items-center justify-between pt-6">
          {prev ? (
            <Link to={itemHref(prev)} className="flex items-center gap-1.5 text-xs text-fg-muted hover:text-fg">
              <ChevronLeft className="size-4" />
              <span>{displayTitle(prev)}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={itemHref(next)} className="flex items-center gap-1.5 text-xs text-fg-muted hover:text-fg">
              <span>{displayTitle(next)}</span>
              <ChevronRight className="size-4" />
            </Link>
          )}
        </nav>
      </article>
    </div>
  );
}
