import {
  ORGANIZATION,
  PRIMARY_CTA,
  PRIMARY_NAV_ITEMS,
  SITE_IMAGES,
} from "../data/navigation";
import { BrandMark } from "./BrandMark";
import { NewsletterForm } from "./NewsletterForm";

export function SiteFooter({ onSelectSection }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-bg-tint-earth/75 text-ink-secondary">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Organization Identity */}
          <div className="lg:col-span-5">
            <a
              href="#top"
              onClick={() => onSelectSection?.("about")}
              className="inline-flex min-h-[44px] items-center rounded-lg no-underline"
            >
              <BrandMark />
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-secondary">
              {ORGANIZATION.tagline} Connecting inclusive education, sustainable
              agriculture, livelihoods, WASH, and environmental stewardship
              across rural communities.
            </p>
            <dl className="mt-5 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
              <div className="rounded-lg border border-border-subtle bg-bg-surface px-3.5 py-2.5">
                <dt className="text-ink-secondary">NGO Registration</dt>
                <dd className="mt-0.5 font-semibold text-ink-primary bcf-tabular">
                  {ORGANIZATION.registrationNumber}
                </dd>
              </div>
              <div className="rounded-lg border border-border-subtle bg-bg-surface px-3.5 py-2.5">
                <dt className="text-ink-secondary">Office &amp; Phone</dt>
                <dd className="mt-0.5 font-semibold text-ink-primary bcf-tabular">
                  <a
                    href={ORGANIZATION.phones[0].href}
                    className="no-underline text-ink-primary hover:text-brand-forest"
                  >
                    {ORGANIZATION.phones[0].display}
                  </a>{" "}
                  /{" "}
                  <a
                    href={ORGANIZATION.phones[1].href}
                    className="no-underline text-ink-primary hover:text-brand-forest"
                  >
                    {ORGANIZATION.phones[1].display}
                  </a>
                </dd>
              </div>
            </dl>
            <p className="mt-2.5 text-xs text-ink-secondary">
              {ORGANIZATION.officeAddress}
            </p>
          </div>

          {/* Explore Navigation */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-primary">
              Explore BCF
            </h2>
            <ul className="mt-3 flex flex-col gap-0.5 list-none m-0 p-0">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => onSelectSection?.(item.id)}
                    className="inline-flex min-h-[44px] items-center text-sm text-ink-secondary no-underline transition-colors duration-150 hover:text-brand-forest"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#gallery"
                  onClick={() => onSelectSection?.("gallery")}
                  className="inline-flex min-h-[44px] items-center text-sm text-ink-secondary no-underline transition-colors duration-150 hover:text-brand-forest"
                >
                  Field Gallery
                </a>
              </li>
              <li>
                <a
                  href={PRIMARY_CTA.href}
                  onClick={() => onSelectSection?.(PRIMARY_CTA.id)}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand-forest no-underline transition-colors duration-150 hover:text-brand-forest-dark"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rounded-full bg-brand-harvest"
                  />
                  {PRIMARY_CTA.label}
                </a>
              </li>
            </ul>
          </div>

          {/* Field Notes Signup + Prominent Official Logo Seal */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <NewsletterForm />

            <div className="mt-6 flex w-full max-w-md justify-center">
              <div className="inline-flex h-44 w-44 sm:h-52 sm:w-52 items-center justify-center overflow-hidden rounded-full border border-border-subtle bg-bg-surface shadow-[0_8px_24px_-14px_rgba(22,36,27,0.18)]">
                <img
                  src={SITE_IMAGES.logo}
                  alt={`${ORGANIZATION.name} official seal — Hope For Those In Need`}
                  loading="lazy"
                  decoding="async"
                  width={208}
                  height={208}
                  className="h-full w-full object-cover object-center scale-[1.08]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Location Line */}
        <div className="mt-10 flex flex-col gap-2 border-t border-border-subtle pt-6 text-xs text-ink-secondary sm:flex-row sm:items-center sm:justify-between">
          <p className="bcf-tabular">
            © {year} {ORGANIZATION.name}. Indigenous Non-Governmental
            Organization (Reg. No: {ORGANIZATION.registrationNumber}).
          </p>
          <p>{ORGANIZATION.location}</p>
        </div>
      </div>
    </footer>
  );
}
