import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/**
 * Global application shell wrapping all pages and upcoming sections
 * with shared landmarks (<header>, <main>, <footer>), skip link, and tokens.
 */
export function SiteShell({ activeSection, onSelectSection, children }) {
  return (
    <div className="flex min-h-svh flex-col bg-bg-canvas text-ink-primary">
      <SiteHeader
        activeSection={activeSection}
        onSelectSection={onSelectSection}
      />

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 focus:outline-none"
      >
        {children}
      </main>

      <SiteFooter onSelectSection={onSelectSection} />
    </div>
  );
}
