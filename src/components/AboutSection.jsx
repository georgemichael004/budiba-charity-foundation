import { useState } from "react";
import { ABOUT_STORY, CORE_VALUES, VISION_MISSION } from "../data/about";
import { SITE_IMAGES } from "../data/navigation";

/**
 * Restrained line icons for the 7 Core Values (decorative, aria-hidden).
 */
function ValueIcon({ type }) {
  const shared = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
    className: "h-5 w-5",
  };

  switch (type) {
    case "holistic":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="12" cy="4.5" r="2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="19" cy="9.5" r="2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16.5" cy="18" r="2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="7.5" cy="18" r="2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="5" cy="9.5" r="2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "ownership":
      return (
        <svg {...shared}>
          <path
            d="M4 11.5L12 5L20 11.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 10.5V19H17.5V10.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 19V14.5H14V19"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "environment":
      return (
        <svg {...shared}>
          <path
            d="M19.5 4.5C12.5 4.5 7 8.5 5.8 15.8C5.4 17.8 4.8 19.5 4.8 19.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M5.8 15.8C11.6 16.4 17.8 12.6 19.5 4.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 12.2L14 9.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "equity":
      return (
        <svg {...shared}>
          <path
            d="M12 4V19M5 8.5H19"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M7.5 19H16.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M5.5 8.5L3.5 13.5C4.5 14.5 6.5 14.5 7.5 13.5L5.5 8.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M18.5 8.5L16.5 13.5C17.5 14.5 19.5 14.5 20.5 13.5L18.5 8.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "transparency":
      return (
        <svg {...shared}>
          <path
            d="M12 3.5L19 6.5V12C19 16.4 15.9 19.7 12 21C8.1 19.7 5 16.4 5 12V6.5L12 3.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M9 12.2L11 14.2L15.2 10"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "teamwork":
      return (
        <svg {...shared}>
          <circle cx="9" cy="8.5" r="2.75" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="16.2" cy="9.5" r="2.25" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M4 18.5C4.6 15.6 6.6 14 9 14C11.4 14 13.4 15.6 14 18.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M14.5 14.5C16.8 14.4 18.8 15.8 19.5 18.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case "adaptability":
    default:
      return (
        <svg {...shared}>
          <path
            d="M4.5 12A7.5 7.5 0 0 1 17.8 7.3"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M15 7.5H18.2V4.3"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19.5 12A7.5 7.5 0 0 1 6.2 16.7"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M9 16.5H5.8V19.7"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

/**
 * Documentary photo slot with dignified Busoga botanical/community SVG illustration fallback.
 * Uses aspect-[4/3] to reserve space cleanly and prevent layout shift.
 */
function StoryVisualFrame({ storyPhotoSrc = "", storyPhotoAlt = "" }) {
  const [imageError, setImageError] = useState(false);
  const showPhoto = Boolean(storyPhotoSrc) && !imageError;

  return (
    <figure className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-bg-tint-earth">
        {showPhoto ? (
          <img
            src={storyPhotoSrc}
            alt={
              storyPhotoAlt ||
              "A rural still life in Iganga District showing a clay water pot, school notebooks and pencil in a woven basket, groundnuts and maize seeds, and green tree seedlings representing BCF's holistic model"
            }
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <svg
            viewBox="0 0 480 360"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="block h-full w-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient
                id="bcf-story-ground"
                x1="0"
                y1="0"
                x2="480"
                y2="360"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#F7F3EA" />
                <stop offset="100%" stopColor="#EBE4D6" />
              </linearGradient>
            </defs>

            <rect width="480" height="360" fill="url(#bcf-story-ground)" />

            {/* Soft concentric community rings symbolizing interconnected household programs */}
            <circle
              cx="240"
              cy="176"
              r="116"
              stroke="#1B5E3A"
              strokeOpacity="0.12"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            <circle
              cx="240"
              cy="176"
              r="76"
              fill="#FFFFFF"
              fillOpacity="0.58"
              stroke="#D98218"
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />

            {/* Terraced fertile soil & clean water arc at base */}
            <path
              d="M0 264C92 232 182 236 276 262C352 284 422 272 480 250V360H0V264Z"
              fill="#1B5E3A"
              fillOpacity="0.14"
            />
            <path
              d="M0 296C115 268 232 274 342 302C402 317 446 312 480 300V360H0V296Z"
              fill="#1B5E3A"
              fillOpacity="0.86"
            />
            <path
              d="M36 322C136 300 240 304 348 328C392 338 432 336 462 328"
              stroke="#FAF9F5"
              strokeOpacity="0.28"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Central botanical sprout / Five Fingers motif rising from shared ground */}
            <path
              d="M240 282V132"
              stroke="#1B5E3A"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Top harvest bud */}
            <path
              d="M240 132C227 118 227 96 240 84C253 96 253 118 240 132Z"
              fill="#D98218"
            />
            {/* Left upper leaf */}
            <path
              d="M238 164C202 158 178 136 172 108C204 110 228 132 238 164Z"
              fill="#2E7D32"
            />
            {/* Right upper leaf */}
            <path
              d="M242 164C278 158 302 136 308 108C276 110 252 132 242 164Z"
              fill="#1B5E3A"
            />
            {/* Left lower leaf */}
            <path
              d="M238 206C198 202 168 184 156 158C190 156 222 174 238 206Z"
              fill="#1B5E3A"
              fillOpacity="0.88"
            />
            {/* Right lower leaf */}
            <path
              d="M242 206C282 202 312 184 324 158C290 156 258 174 242 206Z"
              fill="#2E7D32"
              fillOpacity="0.9"
            />

            {/* Subtle 5 node markers around outer circle */}
            <circle cx="240" cy="60" r="4.5" fill="#D98218" />
            <circle cx="348" cy="138" r="4" fill="#1B5E3A" />
            <circle cx="312" cy="256" r="4" fill="#2E7D32" />
            <circle cx="168" cy="256" r="4" fill="#2E7D32" />
            <circle cx="132" cy="138" r="4" fill="#1B5E3A" />
          </svg>
        )}
      </div>

      <figcaption className="flex items-center justify-between gap-3 border-t border-border-subtle bg-bg-surface px-4 py-3 text-xs text-ink-secondary">
        <span className="font-medium text-ink-primary">
          {ABOUT_STORY.photoCaption}
        </span>
        <span
          aria-hidden="true"
          className="inline-block h-2 w-2 shrink-0 rounded-full bg-brand-harvest"
        />
      </figcaption>
    </figure>
  );
}

/**
 * AboutSection introduces Budiba Charity Foundation's origin story, Vision,
 * Mission, and 7 Core Values in three clear, scannable narrative beats.
 */
export function AboutSection({
  onSelectSection,
  storyPhotoSrc = SITE_IMAGES.about,
  storyPhotoAlt = "",
}) {
  const [showAllMobileValues, setShowAllMobileValues] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-b border-border-subtle bg-bg-canvas"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {/* ================================================================
            BEAT 1 — OUR STORY (Asymmetric 2-Column Editorial Split)
            ================================================================ */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (7 cols): Kicker, Display Heading & Origin Narrative */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.09em] text-brand-forest">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-brand-harvest"
              />
              <span>{ABOUT_STORY.kicker}</span>
            </p>

            <h2
              id="about-heading"
              className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary leading-[1.18] sm:text-4xl lg:text-[2.625rem]"
            >
              {ABOUT_STORY.heading}
            </h2>

            <div className="mt-6 max-w-prose space-y-4 text-[0.9875rem] leading-[1.68] text-ink-secondary sm:text-base">
              {ABOUT_STORY.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0 ? "text-ink-primary/95 font-normal" : ""
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Quiet visual anchor summarizing the interconnected household realities */}
            <dl className="mt-8 grid max-w-prose grid-cols-2 gap-3 border-t border-border-subtle pt-6 sm:grid-cols-4">
              {[
                { label: "Children", detail: "Stay in school" },
                { label: "Farms", detail: "Climate-resilient" },
                { label: "Mothers", detail: "Steady income" },
                { label: "Water", detail: "Safe & clean" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-border-subtle bg-bg-surface px-3 py-2.5"
                >
                  <dt className="text-xs font-semibold text-brand-forest">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 text-xs text-ink-secondary">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column (5 cols): Editorial Pull-Quote & Documentary Frame */}
          <div className="lg:col-span-5 space-y-5">
            <blockquote className="m-0 rounded-2xl border border-border-subtle border-l-4 border-l-brand-forest bg-bg-tint-earth p-6 sm:p-7">
              <p className="font-display text-lg font-semibold leading-[1.45] tracking-[-0.015em] text-ink-primary sm:text-[1.1875rem]">
                &ldquo;{ABOUT_STORY.pullQuote}&rdquo;
              </p>
              <footer className="mt-4 flex items-center gap-2 text-xs font-semibold text-ink-secondary">
                <span
                  aria-hidden="true"
                  className="inline-block h-px w-5 bg-brand-harvest"
                />
                <span>{ABOUT_STORY.pullQuoteSource}</span>
              </footer>
            </blockquote>

            <StoryVisualFrame
              storyPhotoSrc={storyPhotoSrc}
              storyPhotoAlt={storyPhotoAlt}
            />
          </div>
        </div>

        {/* ================================================================
            BEAT 2 — VISION & MISSION (Paired High-Contrast Anchor Cards)
            ================================================================ */}
        <div
          aria-label="Vision and Mission"
          className="mt-14 lg:mt-20 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {/* Vision Card — Warm white surface with harvest accent */}
          <article className="relative overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface p-7 sm:p-8 transition-colors duration-200 hover:border-brand-forest/40">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-brand-harvest"
            />
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-harvest/30 bg-[#FDF6EC] text-brand-harvest-ink"
              >
                {/* Compass / horizon icon */}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="8.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  />
                  <path
                    d="M15.6 8.4L13.4 13.4L8.4 15.6L10.6 10.6L15.6 8.4Z"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h3 className="font-sans text-sm font-bold uppercase tracking-[0.08em] text-brand-harvest-ink">
                {VISION_MISSION.vision.label}
              </h3>
            </div>

            <p className="mt-5 font-display text-xl font-semibold leading-[1.4] tracking-[-0.015em] text-ink-primary sm:text-[1.3125rem]">
              &ldquo;{VISION_MISSION.vision.statement}&rdquo;
            </p>
          </article>

          {/* Mission Card — Deep forest anchor surface with high-contrast warm paper ink */}
          <article className="relative overflow-hidden rounded-2xl border border-brand-forest bg-brand-forest p-7 sm:p-8 text-ink-inverse transition-colors duration-200 hover:border-brand-harvest/70">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-brand-leaf"
            />
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-inverse/20 bg-ink-inverse/12 text-ink-inverse"
              >
                {/* Target / hand-heart icon */}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="8.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  />
                  <circle cx="12" cy="12" r="1.5" fill="#D98218" />
                </svg>
              </span>
              <h3 className="font-sans text-sm font-bold uppercase tracking-[0.08em] text-ink-inverse/90">
                {VISION_MISSION.mission.label}
              </h3>
            </div>

            <p className="mt-5 font-display text-xl font-semibold leading-[1.4] tracking-[-0.015em] text-ink-inverse sm:text-[1.3125rem]">
              &ldquo;{VISION_MISSION.mission.statement}&rdquo;
            </p>
          </article>
        </div>

        {/* ================================================================
            BEAT 3 — OUR 7 CORE VALUES (Structured Editorial Grid)
            ================================================================ */}
        <div className="mt-16 lg:mt-24 pt-12 lg:pt-14 border-t border-border-subtle">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.09em] text-brand-forest">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-brand-harvest"
                />
                <span>Our 7 Core Values</span>
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary leading-[1.2] sm:text-3xl">
                The Principles That Guide Our Work
              </h3>
            </div>

            <p className="text-sm text-ink-secondary max-w-sm">
              Seven shared commitments that keep our coordination honest,
              community-owned, and grounded in Iganga District.
            </p>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-5 list-none m-0 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {CORE_VALUES.map((value, index) => {
              // On small phones (<640px) allow progressive disclosure after item 03;
              // on tablet/desktop (sm+) all 7 Core Values always render cleanly.
              const hiddenOnMobile = !showAllMobileValues && index >= 3;

              return (
                <li
                  key={value.number}
                  className={[
                    "flex-col rounded-2xl border border-border-subtle bg-bg-surface p-6 transition-colors duration-200 hover:border-brand-forest/40",
                    hiddenOnMobile ? "hidden sm:flex" : "flex",
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="bcf-tabular inline-flex items-center justify-center rounded-md border border-brand-harvest/30 bg-[#FDF6EC] px-2.5 py-1 text-xs font-semibold text-brand-harvest-ink">
                      {value.number}
                    </span>
                    <span className="text-brand-forest">
                      <ValueIcon type={value.icon} />
                    </span>
                  </div>

                  <h4 className="mt-4 font-sans text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink-primary leading-[1.25]">
                    {value.title}
                  </h4>

                  <p className="mt-2 text-sm leading-[1.62] text-ink-secondary">
                    {value.description}
                  </p>
                </li>
              );
            })}

            {/* Quiet bridge card balancing the 4x2 desktop grid and guiding visitors forward */}
            <li className="hidden xl:flex flex-col justify-between rounded-2xl border border-border-subtle bg-bg-tint-earth p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-brand-harvest-ink">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rounded-full bg-brand-harvest"
                  />
                  Values in Practice
                </span>
                <p className="mt-3 font-display text-lg font-semibold leading-snug text-ink-primary">
                  See how these seven principles come alive across our five
                  programs.
                </p>
              </div>

              <a
                href="#five-fingers"
                onClick={() => onSelectSection?.("five-fingers")}
                className="group mt-6 inline-flex min-h-[44px] items-center justify-between rounded-lg border border-border-subtle bg-bg-surface px-4 py-2 text-sm font-semibold text-brand-forest no-underline transition-colors duration-150 hover:border-brand-forest/40 hover:bg-bg-canvas"
              >
                <span>Explore Five Fingers</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transform-none"
                >
                  <path
                    d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </li>
          </ol>

          {/* Mobile-only progressive disclosure button (44px+ tap area) */}
          <div className="mt-5 sm:hidden">
            <button
              type="button"
              aria-expanded={showAllMobileValues}
              onClick={() => setShowAllMobileValues((prev) => !prev)}
              className="inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-lg border border-border-subtle bg-bg-surface px-4 py-2.5 text-sm font-semibold text-ink-primary transition-colors duration-150 hover:bg-bg-tint-earth hover:border-brand-forest/40 cursor-pointer"
            >
              <span>
                {showAllMobileValues
                  ? "Show fewer values"
                  : "Show all 7 values"}
              </span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className={[
                  "transition-transform duration-150 motion-reduce:transform-none",
                  showAllMobileValues ? "rotate-180" : "",
                ].join(" ")}
              >
                <path
                  d="M4 6L8 10L12 6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
