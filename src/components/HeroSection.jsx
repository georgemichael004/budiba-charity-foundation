import { useState } from "react";
import { HERO_IMPACT_ITEMS, SITE_IMAGES } from "../data/navigation";

/**
 * Stylized circular Five Fingers hand emblem badge.
 * Accepts an optional image path (e.g. "/my_file_85454a_new_version.png")
 * and gracefully renders a handcrafted geometric 5-finger botanical emblem if absent.
 */
function FiveFingersBadge({ src = "" }) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-brand-harvest/30 bg-[#F6F2EC] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]">
        <img
          src={src}
          alt=""
          aria-hidden="true"
          width={56}
          height={56}
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-harvest/35 bg-bg-tint-earth shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
    >
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Open palm base representing one united community hand */}
        <path
          d="M9.5 19.5C9.5 16.5 11.8 14.5 16 14.5C20.2 14.5 22.5 16.5 22.5 19.5V21.5C22.5 24.5 19.8 27 16 27C12.2 27 9.5 24.5 9.5 21.5V19.5Z"
          fill="#1B5E3A"
          fillOpacity="0.14"
          stroke="#1B5E3A"
          strokeWidth="1.6"
        />
        {/* 5 Fingers radiating upward in forest, leaf, and harvest */}
        <path
          d="M9.8 18.2L6.8 13.8"
          stroke="#2E7D32"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="6.2" cy="12.9" r="1.35" fill="#2E7D32" />

        <path
          d="M12.2 15.2L10.6 8.8"
          stroke="#1B5E3A"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="10.3" cy="7.8" r="1.35" fill="#1B5E3A" />

        <path
          d="M16 14.4V6.6"
          stroke="#D98218"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="16" cy="5.5" r="1.5" fill="#D98218" />

        <path
          d="M19.8 15.2L21.4 8.8"
          stroke="#1B5E3A"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="21.7" cy="7.8" r="1.35" fill="#1B5E3A" />

        <path
          d="M22.2 18.2L25.2 13.8"
          stroke="#2E7D32"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="25.8" cy="12.9" r="1.35" fill="#2E7D32" />

        {/* Subtle warm seed/heart at palm center */}
        <circle cx="16" cy="20.8" r="2.2" fill="#D98218" />
      </svg>
    </span>
  );
}

/**
 * Editorial visual composition for the right column.
 * Supports dropping in authentic community photography via `photoSrc` while
 * rendering a grounded Busoga landscape & community-life composite by default.
 */
function HeroVisualComposite({ photoSrc = "", photoAlt = "" }) {
  const [imageError, setImageError] = useState(false);
  const showPhoto = Boolean(photoSrc) && !imageError;

  if (showPhoto) {
    return (
      <img
        src={photoSrc}
        alt={
          photoAlt ||
          "Community members in Iganga District tending native tree seedlings alongside a solar-powered water borehole and smiling schoolgirls walking with books"
        }
        fetchPriority="high"
        decoding="async"
        onError={() => setImageError(true)}
        className="h-full w-full object-cover object-center"
      />
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#ECE6DA]">
      {/* Grounded editorial vector landscape evoking Busoga hills, canopy & sunrise */}
      <svg
        viewBox="0 0 560 620"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-full w-full object-cover block"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient
            id="bcf-busoga-sky"
            x1="280"
            y1="0"
            x2="280"
            y2="420"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F8F4EC" />
            <stop offset="65%" stopColor="#F2E9D8" />
            <stop offset="100%" stopColor="#E6DEC9" />
          </linearGradient>
          <linearGradient
            id="bcf-hill-far"
            x1="0"
            y1="260"
            x2="560"
            y2="420"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#2E7D32" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1B5E3A" stopOpacity="0.34" />
          </linearGradient>
          <linearGradient
            id="bcf-hill-mid"
            x1="0"
            y1="330"
            x2="560"
            y2="540"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#1B5E3A" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#163E28" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient
            id="bcf-field-near"
            x1="0"
            y1="430"
            x2="560"
            y2="620"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#16241B" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#1B5E3A" stopOpacity="0.98" />
          </linearGradient>
        </defs>

        {/* Warm daylight sky */}
        <rect width="560" height="620" fill="url(#bcf-busoga-sky)" />

        {/* Subtle warm Busoga sun & radiating horizon rings */}
        <circle cx="430" cy="128" r="78" fill="#D98218" fillOpacity="0.11" />
        <circle cx="430" cy="128" r="46" fill="#D98218" fillOpacity="0.22" />
        <circle cx="430" cy="128" r="24" fill="#D98218" fillOpacity="0.82" />

        {/* Distant rolling Busoga ridges */}
        <path
          d="M-20 320C75 268 180 258 290 294C390 326 485 282 580 264V440H-20V320Z"
          fill="url(#bcf-hill-far)"
        />

        {/* Mid-ground terraced sustainable farms */}
        <path
          d="M-20 385C95 335 210 342 325 376C425 406 502 365 580 348V620H-20V385Z"
          fill="url(#bcf-hill-mid)"
        />

        {/* Subtle contour terrace lines (climate-smart farming rows) */}
        <path
          d="M16 420C120 386 225 394 335 424C425 448 500 424 552 408"
          stroke="#FAF9F5"
          strokeOpacity="0.18"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M-10 458C105 426 225 432 340 462C435 486 506 462 570 444"
          stroke="#FAF9F5"
          strokeOpacity="0.15"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Foreground rich earth & agroforestry slope */}
        <path
          d="M-20 486C110 452 248 468 380 510C465 536 528 525 580 510V620H-20V486Z"
          fill="url(#bcf-field-near)"
        />

        {/* Stylized native shade tree / nursery canopy on the left */}
        <g transform="translate(86, 206)">
          <path
            d="M44 172C46 135 46 105 42 78"
            stroke="#16241B"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M44 114L18 92M45 102L74 84"
            stroke="#16241B"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <ellipse cx="44" cy="64" rx="54" ry="30" fill="#1B5E3A" />
          <ellipse cx="22" cy="76" rx="34" ry="20" fill="#2E7D32" />
          <ellipse cx="70" cy="74" rx="34" ry="20" fill="#1B5E3A" />
          <ellipse cx="46" cy="48" rx="34" ry="18" fill="#2E7D32" />
          {/* Warm ochre sunlit foliage accents */}
          <circle cx="68" cy="54" r="6" fill="#D98218" fillOpacity="0.72" />
          <circle cx="24" cy="60" r="4.5" fill="#FAF9F5" fillOpacity="0.22" />
        </g>

        {/* Young planted saplings along the slope (50+ trees restoration motif) */}
        <g transform="translate(278, 336)">
          <path
            d="M12 40V14"
            stroke="#FAF9F5"
            strokeOpacity="0.75"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M12 22C4 18 4 10 12 10C20 10 20 18 12 22Z"
            fill="#D98218"
          />
        </g>
        <g transform="translate(342, 356)">
          <path
            d="M12 36V12"
            stroke="#FAF9F5"
            strokeOpacity="0.7"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M12 20C5 16 5 8 12 8C19 8 19 16 12 20Z"
            fill="#FAF9F5"
            fillOpacity="0.82"
          />
        </g>
        <g transform="translate(410, 340)">
          <path
            d="M12 38V14"
            stroke="#FAF9F5"
            strokeOpacity="0.75"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M12 22C5 18 5 10 12 10C19 10 19 18 12 22Z"
            fill="#D98218"
            fillOpacity="0.9"
          />
        </g>

        {/* Subtle schoolhouse & community gathering silhouettes on the sunlit ridge */}
        <g transform="translate(384, 274)">
          <path d="M6 26L34 10L62 26H6Z" fill="#1B5E3A" />
          <rect
            x="12"
            y="26"
            width="44"
            height="24"
            rx="1.5"
            fill="#FAF9F5"
            fillOpacity="0.92"
          />
          <rect x="29" y="34" width="10" height="16" rx="1" fill="#D98218" />
          <rect
            x="17"
            y="32"
            width="7"
            height="7"
            rx="1"
            fill="#1B5E3A"
            fillOpacity="0.45"
          />
          <rect
            x="44"
            y="32"
            width="7"
            height="7"
            rx="1"
            fill="#1B5E3A"
            fillOpacity="0.45"
          />
        </g>
      </svg>

      {/* Top editorial field-context pill inside visual frame */}
      <div className="pointer-events-none absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle/80 bg-bg-surface/92 px-3 py-1 text-[0.75rem] font-semibold text-ink-primary backdrop-blur-sm">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-brand-leaf"
          />
          Iganga District · Busoga Sub-region
        </span>
        <span className="inline-flex items-center rounded-full border border-border-subtle/80 bg-bg-surface/88 px-2.5 py-1 text-[0.7rem] font-medium text-ink-secondary backdrop-blur-sm">
          Community-Led Field Work
        </span>
      </div>

      {/* Subtle context tags showing everyday rural life pillars */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-24 sm:bottom-28 flex flex-wrap gap-2"
      >
        {[
          "Children in School",
          "Climate-Smart Farming",
          "Native Tree Nurseries",
        ].map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-ink-inverse/20 bg-ink-primary/70 px-3 py-1 text-[0.72rem] font-medium text-ink-inverse backdrop-blur-sm"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * HeroSection mounted immediately under the sticky Navbar inside <main>.
 * Connects visitors with BCF's indigenous NGO credibility, mission copy,
 * Five Fingers visual anchor, and sub-hero impact proof strip.
 */
export function HeroSection({
  onSelectSection,
  photoSrc = SITE_IMAGES.hero,
  photoAlt = "",
  fiveFingersBadgeSrc = SITE_IMAGES.fiveFingers,
}) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="bcf-hero-surface relative overflow-x-clip border-b border-border-subtle"
    >
      {/* Subtle organic botanical corner accent grounded in Busoga's landscape */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute -top-12 -right-12 h-72 w-72 text-brand-forest/[0.045] sm:h-96 sm:w-96"
      >
        <path
          d="M310 24C215 48 142 118 112 218C101 255 96 292 96 334"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M254 58C204 54 166 78 156 122C206 126 244 102 254 58Z"
          fill="currentColor"
        />
        <path
          d="M196 124C146 120 112 146 106 190C156 192 190 168 196 124Z"
          fill="currentColor"
        />
        <path
          d="M292 128C242 138 208 172 204 218C254 210 286 176 292 128Z"
          fill="currentColor"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 md:px-8 lg:py-24">
        {/* Main Two-Column Split: 7 cols text left / 5 cols visual right */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Text & Context */}
          <div className="lg:col-span-7 space-y-6 max-w-2xl">
            {/* Small Badge / Kicker */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-brand-harvest/35 bg-[#FDF6EC] px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-brand-harvest-ink sm:text-xs">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-harvest"
              />
              <span className="bcf-tabular">
                Registered Indigenous NGO • Reg. No: INDP0006167NB • Iganga,
                Uganda
              </span>
            </div>

            {/* Primary Heading (H1) */}
            <h1
              id="hero-heading"
              className="font-display text-4xl font-bold tracking-[-0.025em] text-ink-primary leading-[1.12] sm:text-5xl lg:text-6xl"
            >
              Healing{" "}
              <span className="relative inline-block text-brand-forest">
                the Land
                {/* Organic hand-drawn accent path beneath "the Land" */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full text-brand-harvest/85"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 8.5C52 3.2 146 2.5 218 7.5"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              , Empowering{" "}
              <span className="text-ink-primary">the Community</span>
            </h1>

            {/* Subheading / Supporting Description */}
            <p className="text-base leading-[1.65] text-ink-secondary sm:text-lg">
              Budiba Charity Foundation (BCF) bridges the gap between
              vulnerability and opportunity through holistic, climate-smart
              solutions. In Iganga District, we work alongside families to
              restore local ecosystems, keep children in school, and build
              resilient livelihoods.
            </p>

            {/* Primary Calls to Action */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#five-fingers"
                onClick={() => onSelectSection?.("five-fingers")}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-brand-forest px-6 py-3 text-[0.9375rem] font-semibold text-ink-inverse no-underline shadow-[0_2px_10px_rgba(27,94,58,0.18)] transition-all duration-150 hover:bg-brand-forest-dark hover:shadow-[0_6px_18px_rgba(27,94,58,0.22)] hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transform-none"
              >
                <span>Explore Our 5 Programs</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transform-none"
                >
                  <path
                    d="M3.75 9H14.25M14.25 9L9.75 4.5M14.25 9L9.75 13.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              <a
                href="#donate"
                onClick={() => onSelectSection?.("donate")}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-brand-harvest/65 bg-bg-surface px-6 py-3 text-[0.9375rem] font-semibold text-ink-primary no-underline transition-all duration-150 hover:border-brand-harvest hover:bg-bg-tint-earth active:bg-bg-tint-earth"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                  className="text-brand-harvest transition-transform duration-150 group-hover:scale-105 motion-reduce:transform-none"
                >
                  <path
                    d="M9 15.25C9 15.25 2.75 11.4 2.75 6.65C2.75 4.55 4.4 3 6.35 3C7.55 3 8.52 3.62 9 4.55C9.48 3.62 10.45 3 11.65 3C13.6 3 15.25 4.55 15.25 6.65C15.25 11.4 9 15.25 9 15.25Z"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Support Our Mission</span>
              </a>
            </div>

            {/* Subtle grounded micro-reassurance note */}
            <p className="flex items-center gap-2 pt-1 text-xs text-ink-secondary">
              <svg
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="shrink-0 text-brand-leaf"
              >
                <path
                  d="M13 3C8.5 3 5 5.6 4.1 10.5M4.1 10.5C3.5 11.7 3 13 3 13M4.1 10.5C7.9 10.8 11.8 8.3 13 3Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>
                Indigenous, locally coordinated programs rooted in Iganga&apos;s
                rural parishes.
              </span>
            </p>
          </div>

          {/* Right Column: Layered Visual & Five Fingers Narrative Focus */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-xl lg:max-w-none pb-4 sm:pb-6">
              {/* Main Visual Frame (4:3 matches documentary photography without cropping faces) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface p-2 shadow-[0_12px_36px_-22px_rgba(22,36,27,0.22)]">
                <div className="relative h-full w-full overflow-hidden rounded-xl bg-bg-tint-earth">
                  <HeroVisualComposite
                    photoSrc={photoSrc}
                    photoAlt={photoAlt}
                  />
                </div>
              </div>

              {/* Overlapping Visual Callout Card: The Five Fingers of Transformation */}
              <aside
                aria-label="The Five Fingers of Transformation overview"
                className="relative z-10 -mt-8 sm:-mt-10 mx-3 sm:mx-5 lg:-ml-6 lg:mr-3 rounded-xl border border-border-subtle bg-bg-surface/96 p-4 sm:p-5 shadow-[0_14px_30px_-18px_rgba(22,36,27,0.25)] backdrop-blur-sm"
              >
                <div className="flex items-start gap-3.5">
                  <FiveFingersBadge src={fiveFingersBadgeSrc} />

                  <div className="min-w-0">
                    <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-brand-harvest-ink">
                      Holistic Household Model
                    </p>
                    <p className="mt-0.5 font-display text-base font-bold leading-snug text-ink-primary">
                      The Five Fingers of Transformation
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-[0.8125rem]">
                      5 connected programs working as one hand to build
                      resilient communities.
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>

        {/* Sub-Hero Impact Proof / Highlight Strip */}
        <div className="mt-10 lg:mt-14 rounded-2xl border border-border-subtle bg-bg-surface/90 shadow-[0_2px_10px_rgba(22,36,27,0.03)]">
          <dl className="grid grid-cols-1 divide-y divide-border-subtle sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {HERO_IMPACT_ITEMS.map((item, idx) => (
              <div
                key={item.headline}
                className={[
                  "px-5 py-4 sm:px-6 sm:py-5",
                  // Keep clean hairline dividers in 2x2 tablet layout
                  idx >= 2 ? "sm:border-t sm:border-border-subtle lg:border-t-0" : "",
                  idx % 2 === 1 ? "sm:border-l sm:border-border-subtle lg:border-l" : "",
                ].join(" ")}
              >
                <dt className="flex items-center gap-2 font-display text-lg font-bold tracking-[-0.015em] text-ink-primary bcf-tabular sm:text-[1.1875rem]">
                  <span
                    aria-hidden="true"
                    className={[
                      "inline-block h-2 w-2 shrink-0 rounded-full",
                      idx === 0
                        ? "bg-brand-forest"
                        : idx === 1
                          ? "bg-brand-harvest"
                          : idx === 2
                            ? "bg-brand-leaf"
                            : "bg-ink-secondary",
                    ].join(" ")}
                  />
                  <span>{item.headline}</span>
                </dt>
                <dd className="mt-1 pl-4 text-xs font-medium text-ink-secondary sm:text-[0.8125rem]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
