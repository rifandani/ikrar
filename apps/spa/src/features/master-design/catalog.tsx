import { useMount } from "@reactuses/core";
import { useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { SearchField, SearchInput } from "@/components/ui/search-field";
import weave from "@/features/landing/assets/bookcloth-weave.webp";
import { useScrollSpy } from "@/hooks/use-scroll-spy";

import { CatalogNav } from "./catalog-nav";
import { categories, entryIds } from "./registry";

export const MasterDesignCatalog = () => {
  const [filter, setFilter] = useState("");
  const { activeId, scrollTo } = useScrollSpy(entryIds);

  useMount(() => {
    const hash = window.location.hash.slice(1);

    if (hash && entryIds.includes(hash)) {
      requestAnimationFrame(() => {
        scrollTo(hash);
      });
    }
  });

  return (
    <div className="bg-background text-foreground flex min-h-svh w-full">
      <aside
        className="bg-sidebar text-sidebar-foreground sticky top-0 hidden h-svh w-64 shrink-0 bg-size-[240px_240px] md:block"
        style={{ backgroundImage: `url(${weave})` }}
      >
        <a
          className="font-display flex min-h-16 items-center px-6 text-2xl font-semibold tracking-[0.02em] outline-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current"
          href="/"
        >
          Ikrar
        </a>
        <CatalogNav activeId={activeId} filter={filter} onNavigate={scrollTo} />
      </aside>

      <main className="min-w-0 flex-1">
        <header className="bg-background/90 border-border sticky top-0 z-20 flex min-h-16 flex-wrap items-center gap-x-6 gap-y-2 border-b px-6 py-3 backdrop-blur">
          <div className="flex items-baseline gap-3">
            <h1 className="font-display text-2xl/8 font-semibold">
              Master design
            </h1>
            <p className="text-muted-foreground text-sm tabular-nums">
              {entryIds.length} components · dev only
            </p>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <SearchField
              aria-label="Filter components"
              className="w-56"
              onChange={setFilter}
              value={filter}
            >
              <SearchInput placeholder="Filter components…" />
            </SearchField>
            <ThemeToggle />
          </div>
        </header>

        <div className="mx-auto flex max-w-7xl flex-col gap-24 px-6 py-12">
          {categories.map((category) => (
            <section key={category.id}>
              <h2 className="font-display border-border mb-10 border-b pb-4 text-4xl/[1.1] font-medium tracking-[-0.01em] sm:text-5xl/[1.1]">
                {category.name}
              </h2>
              <div className="flex flex-col gap-16">
                {category.entries.map((entry) => (
                  <section
                    className="scroll-mt-24"
                    data-md-section
                    id={entry.id}
                    key={entry.id}
                  >
                    <h3 className="font-display mb-6 text-2xl/8 font-semibold">
                      {entry.name}
                    </h3>
                    <entry.Showcase />
                  </section>
                ))}
              </div>
            </section>
          ))}
          <div aria-hidden className="h-[50vh]" />
        </div>
      </main>
    </div>
  );
};
