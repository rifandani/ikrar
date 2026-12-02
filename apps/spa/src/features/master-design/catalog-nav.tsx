import { cn } from "cn";
import type { MouseEvent } from "react";

import { categories } from "./registry";
import type { Category, ComponentEntry } from "./types";

interface CatalogNavProps {
  activeId: string | null;
  filter: string;
  onNavigate: (_sectionId: string) => void;
}

const FOLLOW_MARGIN_PX = 56;

const visibleCategories = (needle: string): Category[] =>
  categories.flatMap((category) => {
    const entries = needle
      ? category.entries.filter((entry) =>
          entry.name.toLowerCase().includes(needle)
        )
      : category.entries;

    return entries.length === 0 ? [] : [{ ...category, entries }];
  });

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const isPlainClick = (event: MouseEvent) =>
  event.button === 0 &&
  !event.metaKey &&
  !event.ctrlKey &&
  !event.shiftKey &&
  !event.altKey;

const followActiveLink = (link: HTMLAnchorElement | null) => {
  const scroller = link?.closest("nav");

  if (!link || !scroller) {
    return;
  }

  const box = scroller.getBoundingClientRect();
  const { top, bottom } = link.getBoundingClientRect();

  const isInView =
    top >= box.top + FOLLOW_MARGIN_PX &&
    bottom <= box.bottom - FOLLOW_MARGIN_PX;

  if (isInView) {
    return;
  }

  scroller.scrollTo({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    top: scroller.scrollTop + (top - box.top) - box.height / 3,
  });
};

const CatalogNavLink = ({
  entry,
  isActive,
  onNavigate,
}: {
  entry: ComponentEntry;
  isActive: boolean;
  onNavigate: (_sectionId: string) => void;
}) => (
  <li>
    <a
      aria-current={isActive ? "location" : undefined}
      ref={isActive ? followActiveLink : undefined}
      className={cn(
        "block truncate rounded-xs px-3 py-1 text-[15px]/6 underline-offset-5 transition-colors duration-150",
        "text-sidebar-foreground/78 hover:bg-sidebar-accent hover:text-sidebar-foreground",
        "focus-visible:outline-sidebar-ring outline-hidden focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-dashed forced-colors:focus-visible:outline-[Highlight]",
        isActive &&
          "text-sidebar-foreground font-semibold underline decoration-[1.5px]"
      )}
      href={`#${entry.id}`}
      onClick={(event) => {
        if (!isPlainClick(event)) {
          return;
        }

        event.preventDefault();
        onNavigate(entry.id);
      }}
    >
      {entry.name}
    </a>
  </li>
);

const CatalogNavGroup = ({
  activeId,
  category,
  onNavigate,
}: {
  activeId: string | null;
  category: Category;
  onNavigate: (_sectionId: string) => void;
}) => {
  const labelId = `catalog-nav-${category.id}`;
  const isCurrent = category.entries.some((entry) => entry.id === activeId);

  return (
    <div>
      <div
        className={cn(
          "font-display flex items-baseline justify-between gap-2 px-3 pt-6 pb-1 text-lg/8 font-medium italic transition-opacity duration-150",
          isCurrent ? "opacity-100" : "opacity-78"
        )}
        id={labelId}
      >
        <span className="truncate">{category.name}</span>
        <span
          aria-hidden
          className="font-sans text-sm font-normal not-italic tabular-nums opacity-78"
        >
          {category.entries.length}
        </span>
      </div>
      <ul aria-labelledby={labelId}>
        {category.entries.map((entry) => (
          <CatalogNavLink
            entry={entry}
            isActive={entry.id === activeId}
            key={entry.id}
            onNavigate={onNavigate}
          />
        ))}
      </ul>
    </div>
  );
};

export const CatalogNav = ({
  activeId,
  filter,
  onNavigate,
}: CatalogNavProps) => {
  const query = filter.trim().toLowerCase();
  const visible = visibleCategories(query);

  return (
    <nav
      aria-label="Components"
      className="h-[calc(100%-4rem)] [scrollbar-color:var(--sidebar-accent)_transparent] overflow-y-auto overscroll-contain px-3 pb-6"
    >
      {visible.length === 0 ? (
        <p className="text-sidebar-foreground/86 px-3 pt-5 text-sm">
          No components match “{filter.trim()}”.
        </p>
      ) : (
        visible.map((category) => (
          <CatalogNavGroup
            activeId={activeId}
            category={category}
            key={category.id}
            onNavigate={onNavigate}
          />
        ))
      )}
    </nav>
  );
};
