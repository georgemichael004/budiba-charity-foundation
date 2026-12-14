import { useEffect, useRef, useState } from "react";
import { ORGANIZATION, PRIMARY_CTA, PRIMARY_NAV_ITEMS } from "../data/navigation";
import { BrandMark } from "./BrandMark";
import { MobileNavDrawer } from "./MobileNavDrawer";

export function SiteHeader({ activeSection = "about", onSelectSection }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isStuckFallback, setIsStuckFallback] = useState(false);

  const stickyRef = useRef(null);
  const sentinelRef = useRef(null);
  const menuTriggerRef = useRef(null);

  // IntersectionObserver fallback for sticky visual transition when browser lacks
  // CSS scroll-state container queries (e.g. Firefox / Safari).
  useEffect(() => {
    const supportsScrollState =
      typeof CSS !== "undefined" &&
      CSS.supports("container-type", "scroll-state");

    if (supportsScrollState) return;

    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStuckFallback(!entry.isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <div id="top" className="bcf-header-shell">
      {/* 1. Accessibility Skip Link */}
      <a href="#main-content" className="bcf-skip-link">
        Skip to main content
      </a>

      {/* 2. Compact Utility Trust Bar (anchors BCF's indigenous NGO identity) */}
      <div className="bg-bg-tint-earth border-b border-border-subtle">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 text-xs text-ink-secondary sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
            <span className="inline-flex items-center gap-1.5 font-medium text-ink-primary">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-brand-leaf"
              />
              {ORGANIZATION.location}
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-border-subtle">
              |
            </span>
            <span className="bcf-tabular text-ink-secondary">
              Registered Indigenous NGO · Reg. No:{" "}
              <strong className="font-semibold text-ink-primary">
                {ORGANIZATION.registrationNumber}
              </strong>
            </span>
          </div>

          <a
            href="#contact"
            onClick={() => onSelectSection?.("contact")}
            className="hidden md:inline-flex items-center gap-1.5 font-medium text-ink-secondary no-underline transition-colors duration-150 hover:text-brand-forest"
          >
            <span>Community Desk:</span>
            <span className="underline decoration-border-subtle underline-offset-4 hover:decoration-brand-forest">
              {ORGANIZATION.email}
            </span>
          </a>
        </div>
      </div>

      {/* Zero-height sentinel marking the scroll edge for sticky fallback */}
      <div ref={sentinelRef} aria-hidden="true" className="h-px w-full -mt-px" />

      {/* 3. Sticky Primary Navigation Bar */}
      <div
        ref={stickyRef}
        className={[
          "bcf-sticky-container",
          isStuckFallback ? "is-stuck" : "",
        ].join(" ")}
      >
        <header className="bcf-header-bar">
          <div className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
            {/* Brand Lockup */}
            <a
              href="#top"
              aria-label={`${ORGANIZATION.name} — Back to top`}
              onClick={() => onSelectSection?.("hero")}
              className="inline-flex min-h-[44px] items-center rounded-lg no-underline shrink-0"
            >
              <BrandMark />
            </a>

            {/* Desktop Primary Navigation (single horizontal row, never wraps) */}
            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-1 xl:gap-2"
            >
              <ul className="flex items-center gap-0.5 xl:gap-1.5 list-none m-0 p-0">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id} className="shrink-0">
                      <a
                        href={item.href}
                        aria-current={isActive ? "location" : undefined}
                        onClick={() => onSelectSection?.(item.id)}
                        className="bcf-nav-link"
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right Action Slot: Desktop Primary CTA + Mobile Menu Trigger */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={PRIMARY_CTA.href}
                onClick={() => onSelectSection?.(PRIMARY_CTA.id)}
                className="hidden lg:inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand-forest px-4.5 py-2.5 text-[0.9375rem] font-semibold text-ink-inverse no-underline transition-colors duration-150 hover:bg-brand-forest-dark"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full bg-brand-harvest"
                />
                <span>{PRIMARY_CTA.label}</span>
              </a>

              {/* Mobile / Tablet Compact Support link + 44x44 Menu Trigger */}
              <a
                href={PRIMARY_CTA.href}
                onClick={() => onSelectSection?.(PRIMARY_CTA.id)}
                className="hidden sm:inline-flex lg:hidden min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand-forest px-4 py-2 text-sm font-semibold text-ink-inverse no-underline transition-colors duration-150 hover:bg-brand-forest-dark"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-brand-harvest"
                />
                <span>{PRIMARY_CTA.label}</span>
              </a>

              <button
                ref={menuTriggerRef}
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={isDrawerOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setIsDrawerOpen(true)}
                className="inline-flex lg:hidden min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg border border-border-subtle bg-bg-surface px-3 text-sm font-semibold text-ink-primary transition-colors duration-150 hover:bg-bg-tint-earth hover:border-brand-forest/40 cursor-pointer"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 5.5H17M3 10H17M3 14.5H13"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="hidden sm:inline">Menu</span>
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* 4. Mobile Navigation Drawer */}
      <MobileNavDrawer
        id="mobile-nav-drawer"
        isOpen={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
        activeSection={activeSection}
        onNavigate={onSelectSection}
        triggerRef={menuTriggerRef}
      />
    </div>
  );
}
