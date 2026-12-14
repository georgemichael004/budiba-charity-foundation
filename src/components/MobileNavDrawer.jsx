import { useCallback, useEffect, useRef } from "react";
import { ORGANIZATION, PRIMARY_CTA, PRIMARY_NAV_ITEMS } from "../data/navigation";
import { BrandMark } from "./BrandMark";

/**
 * Accessible slide-over mobile navigation drawer built on native <dialog>.
 * - Modal focus trap, background inertness, and Escape handling via showModal()
 * - Native horizontal scroll-snap swipe-to-dismiss with scroll-driven backdrop fade
 * - Pure CSS scroll lock via overscroll-behavior: contain (no root overflow mutation)
 */
export function MobileNavDrawer({
  id = "mobile-nav-drawer",
  isOpen,
  onOpenChange,
  activeSection,
  onNavigate,
  triggerRef,
}) {
  const dialogRef = useRef(null);
  const scrollerRef = useRef(null);
  const sheetRef = useRef(null);
  const closeButtonRef = useRef(null);
  const isClosingRef = useRef(false);
  const hasBeenVisibleRef = useRef(false);
  const restoreFocusRef = useRef(true);

  const finalizeClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;

    isClosingRef.current = false;
    hasBeenVisibleRef.current = false;
    dialog.close();
    onOpenChange(false);

    if (restoreFocusRef.current && triggerRef?.current) {
      triggerRef.current.focus();
    }
    restoreFocusRef.current = true;
  }, [onOpenChange, triggerRef]);

  const animateClose = useCallback(
    ({ restoreFocus = true } = {}) => {
      const dialog = dialogRef.current;
      const scroller = scrollerRef.current;
      if (!dialog || !dialog.open) return;

      restoreFocusRef.current = restoreFocus;
      isClosingRef.current = true;

      if (!scroller) {
        finalizeClose();
        return;
      }

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      scroller.scrollTo({
        left: 0,
        behavior: prefersReducedMotion ? "instant" : "auto",
      });

      // Fallback safeguard in case scroll completes immediately (e.g., reduced motion)
      if (prefersReducedMotion || scroller.scrollLeft <= 1) {
        requestAnimationFrame(() => finalizeClose());
      }
    },
    [finalizeClose]
  );

  // Open the modal dialog when isOpen transitions to true
  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller) return;

    if (isOpen && !dialog.open) {
      isClosingRef.current = false;
      hasBeenVisibleRef.current = false;
      restoreFocusRef.current = true;

      dialog.showModal();

      // Ensure starting scroll position is at the closed stop (left = 0) before sliding in
      scroller.scrollTo({ left: 0, behavior: "instant" });

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const rafId = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!dialog.open || !scroller) return;
          scroller.scrollTo({
            left: scroller.scrollWidth,
            behavior: prefersReducedMotion ? "instant" : "auto",
          });
          closeButtonRef.current?.focus({ preventScroll: true });
        });
      });

      return () => cancelAnimationFrame(rafId);
    }

    if (!isOpen && dialog.open && !isClosingRef.current) {
      animateClose({ restoreFocus: true });
    }
  }, [isOpen, animateClose]);

  // Observe sheet visibility inside the dialog to synchronize open/closed state
  useEffect(() => {
    const dialog = dialogRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !sheet) return;

    const visibleThreshold = Math.min(0.05, 1 / Math.max(window.innerWidth, 320));

    const observer = new IntersectionObserver(
      (entries) => {
        if (!dialog.open) return;
        const entry = entries[entries.length - 1];
        if (!entry) return;

        if (entry.intersectionRatio >= 0.85) {
          hasBeenVisibleRef.current = true;
        }

        if (
          entry.intersectionRatio < visibleThreshold &&
          (hasBeenVisibleRef.current || isClosingRef.current)
        ) {
          finalizeClose();
        }
      },
      {
        root: dialog,
        threshold: [visibleThreshold, 0.85, 1],
      }
    );

    observer.observe(sheet);
    return () => observer.disconnect();
  }, [finalizeClose]);

  // JS fallback for backdrop opacity on browsers without CSS scroll-driven animations
  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const supportsScrollTimeline =
      typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll()");

    if (supportsScrollTimeline) return;

    const handleScroll = () => {
      const sheetWidth = sheet.offsetWidth || 1;
      const ratio = Math.min(1, Math.max(0, scroller.scrollLeft / sheetWidth));
      dialog.style.setProperty("--drawer-backdrop", String(ratio));
    };

    scroller.addEventListener("scroll", handleScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", handleScroll);
  }, []);

  // Intercept native Escape cancel event to slide out smoothly
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event) => {
      if (event.cancelable) {
        event.preventDefault();
        animateClose({ restoreFocus: true });
      } else {
        onOpenChange(false);
      }
    };

    dialog.addEventListener("cancel", handleCancel);
    return () => dialog.removeEventListener("cancel", handleCancel);
  }, [animateClose, onOpenChange]);

  // Close drawer automatically if viewport widens to desktop breakpoint (lg: 1024px)
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const handleViewportChange = (event) => {
      if (event.matches && dialogRef.current?.open) {
        finalizeClose();
      }
    };
    mql.addEventListener("change", handleViewportChange);
    return () => mql.removeEventListener("change", handleViewportChange);
  }, [finalizeClose]);

  const handleBackdropClick = (event) => {
    if (sheetRef.current && !sheetRef.current.contains(event.target)) {
      animateClose({ restoreFocus: true });
    }
  };

  const handleNavClick = (itemId) => {
    onNavigate?.(itemId);
    animateClose({ restoreFocus: false });
  };

  return (
    <dialog
      ref={dialogRef}
      id={id}
      aria-label="Mobile navigation"
      onClick={handleBackdropClick}
      className="bcf-drawer"
    >
      <div ref={scrollerRef} className="bcf-drawer-scroller">
        <div ref={sheetRef} className="bcf-drawer-sheet">
          {/* Drawer Header */}
          <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-border-subtle">
            <a
              href="#top"
              onClick={() => handleNavClick("top")}
              className="inline-flex items-center min-h-[44px] no-underline rounded-lg"
            >
              <BrandMark compact />
            </a>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => animateClose({ restoreFocus: true })}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-canvas text-ink-primary transition-colors duration-150 hover:bg-bg-tint-earth hover:border-brand-forest/40 cursor-pointer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Drawer Navigation Links */}
          <nav
            aria-label="Mobile primary navigation"
            className="flex-1 px-4 py-5"
          >
            <ul className="flex flex-col gap-1 list-none m-0 p-0">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => handleNavClick(item.id)}
                      className={[
                        "flex items-center justify-between min-h-[48px] px-3.5 rounded-lg text-[1rem] transition-colors duration-150 no-underline",
                        isActive
                          ? "bg-bg-tint-earth text-brand-forest font-semibold border-s-2 border-brand-forest"
                          : "text-ink-primary font-medium hover:bg-bg-tint-earth/70 hover:text-brand-forest",
                      ].join(" ")}
                    >
                      <span>{item.label}</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className={
                          isActive ? "text-brand-forest" : "text-ink-secondary/60"
                        }
                      >
                        <path
                          d="M6 3.5L10.5 8L6 12.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Primary Support CTA inside Drawer */}
            <div className="mt-6 pt-5 border-t border-border-subtle">
              <a
                href={PRIMARY_CTA.href}
                onClick={() => handleNavClick(PRIMARY_CTA.id)}
                className="flex w-full items-center justify-center gap-2.5 min-h-[48px] px-5 rounded-lg bg-brand-forest text-ink-inverse font-semibold text-[0.9375rem] no-underline transition-colors duration-150 hover:bg-brand-forest-dark"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full bg-brand-harvest"
                />
                <span>{PRIMARY_CTA.label}</span>
              </a>
              <p className="mt-2.5 text-center text-xs text-ink-secondary">
                Directly supporting rural households in Iganga District.
              </p>
            </div>
          </nav>

          {/* Grounded Identity Footer inside Drawer */}
          <div className="px-5 py-4 bg-bg-tint-earth/70 border-t border-border-subtle text-xs text-ink-secondary">
            <p className="font-semibold text-ink-primary">
              {ORGANIZATION.shortLocation}
            </p>
            <p className="mt-0.5 bcf-tabular">
              Registered Indigenous NGO · Reg. No: {ORGANIZATION.registrationNumber}
            </p>
          </div>
        </div>
      </div>
    </dialog>
  );
}
