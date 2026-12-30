import { useCallback, useEffect, useRef, useState } from "react";
import { SITE_IMAGES } from "../data/navigation";
import { FIVE_FINGERS_INTRO, PROGRAMS } from "../data/programs";

/**
 * Clean line icon per program (decorative, aria-hidden).
 */
function ProgramIcon({ id, className = "h-5 w-5" }) {
  const shared = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
    className,
  };

  switch (id) {
    case "inclusive-education":
      return (
        <svg {...shared}>
          <path
            d="M3.5 7.5L12 4L20.5 7.5L12 11L3.5 7.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 9.2V14.5C6.5 16.2 9 17.5 12 17.5C15 17.5 17.5 16.2 17.5 14.5V9.2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M20.5 8V14"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case "sustainable-agriculture":
      return (
        <svg {...shared}>
          <path
            d="M12 20V10"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M12 13C8.2 13 5.5 10.5 5 6.8C8.8 6.5 11.4 9 12 13Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M12 10.5C15.8 10.5 18.5 8 19 4.3C15.2 4 12.6 6.5 12 10.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M6 20H18"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case "livelihoods-enterprise":
      return (
        <svg {...shared}>
          <rect
            x="4"
            y="8"
            width="16"
            height="11.5"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M9 8V6.2C9 5.3 9.7 4.5 10.6 4.5H13.4C14.3 4.5 15 5.3 15 6.2V8"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M4 13H20"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "wash":
      return (
        <svg {...shared}>
          <path
            d="M12 3.8C12 3.8 6.5 10.3 6.5 14.2C6.5 17.3 9 19.8 12 19.8C15 19.8 17.5 17.3 17.5 14.2C17.5 10.3 12 3.8 12 3.8Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M9.7 14.8C9.9 16 10.8 16.9 12 17.1"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "environmental-stewardship":
    default:
      return (
        <svg {...shared}>
          <path
            d="M12 20V11.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M12 4C8.4 4 6 6.8 6 9.8C6 12.2 8.2 14 12 14C15.8 14 18 12.2 18 9.8C18 6.8 15.6 4 12 4Z"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M7 20H17"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

/**
 * Interactive Five Fingers Visual Anchor.
 * Renders an optional diagram image (`fiveFingersChartSrc`) if supplied,
 * otherwise presents an interactive 5-finger visual map connected to the selected program.
 */
function FiveFingersVisualStage({
  fiveFingersChartSrc = "",
  activeProgramId,
  onSelectProgram,
}) {
  const [imageError, setImageError] = useState(false);
  const showImage = Boolean(fiveFingersChartSrc) && !imageError;

  // Coordinates for the 5 stylized finger tips radiating from one grounded palm
  const fingerPositions = [
    { id: "inclusive-education", cx: 74, cy: 132, px: 132, py: 210, color: "#1B5E3A" },
    { id: "sustainable-agriculture", cx: 136, cy: 64, px: 162, py: 186, color: "#2E7D32" },
    { id: "livelihoods-enterprise", cx: 220, cy: 40, px: 220, py: 178, color: "#D98218" },
    { id: "wash", cx: 304, cy: 64, px: 278, py: 186, color: "#1B5E3A" },
    { id: "environmental-stewardship", cx: 366, cy: 132, px: 308, py: 210, color: "#2E7D32" },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-tint-earth">
      {showImage ? (
        <div className="bg-bg-surface p-3 sm:p-4">
          <div className="w-full overflow-hidden rounded-xl bg-bg-surface">
            <img
              src={fiveFingersChartSrc}
              alt="Official Budiba Charity Foundation Our Programs: The Five Fingers of Transformation diagram showing Inclusive Education, Sustainable Agriculture, Livelihoods and Enterprise Development, WASH (Water, Sanitation & Hygiene), and Environmental Stewardship"
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
              className="block h-auto w-full object-contain"
            />
          </div>

          {/* Interactive 5-Finger Legend synchronized with the official diagram */}
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {PROGRAMS.map((program) => {
              const isSelected = activeProgramId === program.id;
              return (
                <button
                  key={program.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectProgram(program.id, false)}
                  className={[
                    "flex min-h-[44px] items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs transition-colors duration-150 cursor-pointer",
                    isSelected
                      ? "border-brand-forest bg-bg-surface text-ink-primary shadow-[0_2px_8px_rgba(22,36,27,0.06)]"
                      : "border-border-subtle bg-bg-surface/80 text-ink-secondary hover:border-brand-forest/40 hover:bg-bg-surface",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "bcf-tabular inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-bold",
                      isSelected
                        ? "bg-brand-forest text-ink-inverse"
                        : "bg-bg-tint-earth text-brand-harvest-ink",
                    ].join(" ")}
                  >
                    {program.fingerNumber}
                  </span>
                  <span className="font-semibold text-ink-primary leading-tight">
                    {program.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-7">
          {/* Interactive Hand Diagram */}
          <div className="relative mx-auto max-w-[440px]">
            <svg
              viewBox="0 0 440 272"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="block w-full h-auto"
            >
              {/* Soft outer community halo */}
              <circle
                cx="220"
                cy="214"
                r="168"
                stroke="#1B5E3A"
                strokeOpacity="0.11"
                strokeWidth="1.5"
                strokeDasharray="4 6"
              />
              <circle
                cx="220"
                cy="214"
                r="112"
                fill="#FFFFFF"
                fillOpacity="0.55"
                stroke="#E2DDD2"
                strokeWidth="1.25"
              />

              {/* Five connecting finger paths radiating from the palm */}
              {fingerPositions.map((node, index) => {
                const isSelected = activeProgramId === node.id;
                return (
                  <g key={node.id}>
                    <line
                      x1={node.px}
                      y1={node.py}
                      x2={node.cx}
                      y2={node.cy}
                      stroke={isSelected ? "#D98218" : node.color}
                      strokeWidth={isSelected ? "4.5" : "2.75"}
                      strokeOpacity={isSelected ? "1" : "0.45"}
                      strokeLinecap="round"
                    />
                    {isSelected && (
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r="24"
                        fill="#D98218"
                        fillOpacity="0.14"
                      />
                    )}
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r="17"
                      fill={isSelected ? "#1B5E3A" : "#FFFFFF"}
                      stroke={isSelected ? "#1B5E3A" : node.color}
                      strokeWidth="2"
                    />
                    <text
                      x={node.cx}
                      y={node.cy + 4.5}
                      textAnchor="middle"
                      fill={isSelected ? "#FAF9F5" : "#16241B"}
                      fontSize="11.5"
                      fontWeight="700"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      0{index + 1}
                    </text>
                  </g>
                );
              })}

              {/* Grounded Palm Base representing One Hand */}
              <path
                d="M126 226C126 189 164 166 220 166C276 166 314 189 314 226V250C314 256 309 260 303 260H137C131 260 126 256 126 250V226Z"
                fill="#1B5E3A"
              />
              <circle cx="220" cy="197" r="7" fill="#D98218" />
              <text
                x="220"
                y="224"
                textAnchor="middle"
                fill="#FAF9F5"
                fontSize="12"
                fontWeight="700"
                letterSpacing="0.06em"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                ONE UNIFIED HAND
              </text>
              <text
                x="220"
                y="242"
                textAnchor="middle"
                fill="#FAF9F5"
                fillOpacity="0.82"
                fontSize="10"
                fontWeight="500"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Holistic Household Transformation
              </text>
            </svg>
          </div>

          {/* Compact 5-Finger Legend Grid synchronized with selection */}
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {PROGRAMS.map((program) => {
              const isSelected = activeProgramId === program.id;
              return (
                <button
                  key={program.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectProgram(program.id, false)}
                  className={[
                    "flex min-h-[44px] items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs transition-colors duration-150 cursor-pointer",
                    isSelected
                      ? "border-brand-forest bg-bg-surface text-ink-primary shadow-[0_2px_8px_rgba(22,36,27,0.06)]"
                      : "border-border-subtle bg-bg-surface/75 text-ink-secondary hover:border-brand-forest/40 hover:bg-bg-surface",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "bcf-tabular inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-bold",
                      isSelected
                        ? "bg-brand-forest text-ink-inverse"
                        : "bg-bg-tint-earth text-brand-harvest-ink",
                    ].join(" ")}
                  >
                    {program.fingerNumber}
                  </span>
                  <span className="font-semibold text-ink-primary leading-tight">
                    {program.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Footer Motto Bar */}
      <div className="border-t border-border-subtle bg-bg-surface px-5 py-3.5 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.09em] text-brand-forest">
          {FIVE_FINGERS_INTRO.motto}
        </p>
      </div>
    </div>
  );
}

/**
 * Reusable detailed card for a single program (used inside Tab View and "View All 5 Programs").
 */
function ProgramDetailCard({
  program,
  selectedOptionId,
  onSelectOption,
  onCommitDonation,
  programPhotoSrc = "",
}) {
  const [photoError, setPhotoError] = useState(false);
  const selectedOption =
    program.donationOptions.find((opt) => opt.id === selectedOptionId) ||
    program.donationOptions[0];

  const handleCtaClick = () => {
    onCommitDonation?.({
      programId: program.id,
      programTitle: program.title,
      ctaLabel: program.ctaLabel,
      option: selectedOption,
    });
  };

  return (
    <article className="bcf-tab-panel-card rounded-2xl border border-border-subtle bg-bg-surface p-5 sm:p-7 lg:p-8 shadow-[0_2px_12px_rgba(22,36,27,0.03)]">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column (7 cols): Program Narrative, Activities, Outcome & Impact */}
        <div className="lg:col-span-7 space-y-6">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-subtle pb-5">
            <div className="flex items-start gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-forest/20 bg-bg-tint-earth text-brand-forest">
                <ProgramIcon id={program.id} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-harvest-ink bcf-tabular">
                  {program.fingerLabel} ({program.fingerNumber}) •{" "}
                  {program.fingerRole}
                </p>
                <h4 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary leading-[1.2] sm:text-[1.6875rem]">
                  {program.title}
                </h4>
              </div>
            </div>
          </div>

          {/* Optional Program Field Photo Slot (no broken image if absent) */}
          {programPhotoSrc && !photoError && (
            <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-border-subtle bg-bg-tint-earth">
              <img
                src={programPhotoSrc}
                alt={`${program.title} community work in Iganga District, Uganda`}
                loading="lazy"
                onError={() => setPhotoError(true)}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          {/* Objective Callout */}
          {program.objective && (
            <div className="rounded-xl border border-border-subtle bg-bg-tint-earth/75 p-4 sm:p-5">
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-brand-forest">
                Program Objective
              </p>
              <p className="mt-1.5 text-sm font-medium leading-[1.6] text-ink-primary sm:text-[0.9375rem]">
                {program.objective}
              </p>
            </div>
          )}

          {/* Description */}
          {program.description && (
            <p className="text-[0.96875rem] leading-[1.65] text-ink-secondary">
              {program.description}
            </p>
          )}

          {/* Key Activities (a, b, c...) */}
          <div>
            <h5 className="font-sans text-xs font-bold uppercase tracking-[0.08em] text-ink-primary">
              Key Activities
            </h5>
            <ol className="mt-3 space-y-2.5 list-none m-0 p-0">
              {program.activities.map((activity) => (
                <li
                  key={activity.letter}
                  className="flex items-start gap-3 text-sm leading-[1.6] text-ink-secondary sm:text-[0.9375rem]"
                >
                  <span className="bcf-tabular mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-bg-canvas text-xs font-bold text-brand-forest">
                    {activity.letter}
                  </span>
                  <span>{activity.text}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Expected Outcome & Life-Changing Impact */}
          <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
            <div className="rounded-xl border border-border-subtle border-l-4 border-l-brand-leaf bg-bg-canvas p-4">
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-brand-leaf">
                Expected Outcome
              </p>
              <p className="mt-1.5 text-sm leading-[1.6] text-ink-primary">
                {program.outcome}
              </p>
            </div>

            <div className="rounded-xl border border-border-subtle border-l-4 border-l-brand-harvest bg-bg-tint-earth/80 p-4">
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-brand-harvest-ink">
                The Life-Changing Impact
              </p>
              <p className="mt-1.5 text-sm leading-[1.6] text-ink-primary">
                {program.impact}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Program-Specific Donation Options */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-border-subtle bg-bg-canvas p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand-forest">
                Program Donation Options
              </p>
              <span className="bcf-tabular rounded-full border border-brand-harvest/35 bg-[#FDF6EC] px-2.5 py-0.5 text-[0.7rem] font-semibold text-brand-harvest-ink">
                {program.donationOptions.length} ways to help
              </span>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-[0.8125rem]">
              Select a tangible need below to carry directly into your support
              pledge for {program.shortTitle}.
            </p>

            {/* Selectable Donation Tiers */}
            <div
              role="group"
              aria-label={`Donation options for ${program.title}`}
              className="mt-4 space-y-2.5"
            >
              {program.donationOptions.map((option) => {
                const isSelected = selectedOption?.id === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectOption(program.id, option.id)}
                    className={[
                      "group flex w-full min-h-[54px] items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-all duration-150 cursor-pointer",
                      isSelected
                        ? "border-brand-forest bg-bg-surface ring-1 ring-brand-forest/25 shadow-[0_2px_10px_rgba(27,94,58,0.08)]"
                        : "border-border-subtle bg-bg-surface hover:border-brand-harvest/70 hover:bg-bg-surface",
                    ].join(" ")}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className={[
                          "bcf-tabular inline-flex shrink-0 items-center justify-center rounded-lg px-2.5 py-1 text-sm font-bold",
                          isSelected
                            ? "bg-brand-forest text-ink-inverse"
                            : "border border-brand-harvest/30 bg-[#FDF6EC] text-brand-harvest-ink",
                        ].join(" ")}
                      >
                        ${option.amount}
                      </span>
                      <span className="text-sm font-medium leading-snug text-ink-primary">
                        {option.label}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={[
                        "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-150",
                        isSelected
                          ? "border-brand-forest bg-brand-forest text-ink-inverse"
                          : "border-border-subtle bg-bg-canvas text-transparent group-hover:border-brand-harvest",
                      ].join(" ")}
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path
                          d="M2.5 6.2L4.8 8.5L9.5 3.5"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Tier Confirmation Summary */}
            <div
              aria-live="polite"
              className="mt-4 rounded-xl border border-border-subtle bg-bg-tint-earth/80 px-3.5 py-3 text-xs text-ink-secondary"
            >
              <span className="font-semibold text-ink-primary">Selected: </span>
              <span className="bcf-tabular font-bold text-brand-forest">
                ${selectedOption.amount}
              </span>{" "}
              — {selectedOption.label}
            </div>

            {/* Primary Program Support CTA */}
            <a
              href="#donate"
              onClick={handleCtaClick}
              className="group mt-4 flex w-full min-h-[48px] items-center justify-center gap-2 rounded-lg bg-brand-forest px-5 py-3 text-[0.9375rem] font-semibold text-ink-inverse no-underline shadow-[0_2px_10px_rgba(27,94,58,0.16)] transition-all duration-150 hover:bg-brand-forest-dark hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transform-none"
            >
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full bg-brand-harvest"
              />
              <span>{program.ctaLabel}</span>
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
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * ProgramsSection presents:
 * - Part A (#five-fingers): The Five Fingers of Transformation overview & interactive selector
 * - Part B (#what-we-do): Accessible Program Explorer tablist (with "View All 5 Programs" toggle)
 *   and verbatim activities, outcomes, life-changing impact, and selectable donation options.
 */
export function ProgramsSection({
  fiveFingersChartSrc = SITE_IMAGES.officialFiveFingers,
  programPhotos = {},
  onSelectSection,
  onSelectDonationOption,
}) {
  const [activeProgramId, setActiveProgramId] = useState(PROGRAMS[0].id);
  const [viewAll, setViewAll] = useState(false);

  // Track chosen donation tier per program so switching tabs remembers user choices
  const [selectedTiers, setSelectedTiers] = useState(() =>
    Object.fromEntries(
      PROGRAMS.map((program) => [program.id, program.donationOptions[0].id])
    )
  );

  const tabRefs = useRef({});
  const panelRefs = useRef({});
  const explorerRef = useRef(null);

  const selectProgram = useCallback((programId, shouldScrollToExplorer = false) => {
    setActiveProgramId(programId);

    const tabEl = tabRefs.current[programId];
    if (tabEl) {
      tabEl.scrollIntoView({ block: "nearest", inline: "nearest" });
    }

    if (shouldScrollToExplorer && explorerRef.current) {
      explorerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  // Support browser native Find-in-Page (`beforematch`) on hidden="until-found" tabpanels
  useEffect(() => {
    if (viewAll) return;

    const cleanups = PROGRAMS.map((program) => {
      const panelEl = panelRefs.current[program.id];
      if (!panelEl) return () => {};

      const handleBeforeMatch = () => {
        setActiveProgramId(program.id);
      };

      panelEl.addEventListener("beforematch", handleBeforeMatch);
      return () => panelEl.removeEventListener("beforematch", handleBeforeMatch);
    });

    return () => cleanups.forEach((fn) => fn());
  }, [viewAll]);

  // Selection-follows-focus keyboard navigation for WAI-ARIA tablist
  const handleTabKeyDown = (event, currentIndex) => {
    let nextIndex = null;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % PROGRAMS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + PROGRAMS.length) % PROGRAMS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = PROGRAMS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextProgram = PROGRAMS[nextIndex];
      selectProgram(nextProgram.id, false);
      tabRefs.current[nextProgram.id]?.focus();
    }
  };

  const handleSelectOption = (programId, optionId) => {
    setSelectedTiers((prev) => ({
      ...prev,
      [programId]: optionId,
    }));
  };

  const handleCommitDonation = (payload) => {
    onSelectDonationOption?.(payload);
    onSelectSection?.("donate");
  };

  return (
    <div className="border-b border-border-subtle bg-bg-canvas">
      {/* ====================================================================
          PART A — THE FIVE FINGERS OF TRANSFORMATION OVERVIEW (#five-fingers)
          ==================================================================== */}
      <section
        id="five-fingers"
        aria-labelledby="five-fingers-heading"
        className="scroll-mt-20 border-b border-border-subtle bg-bg-tint-earth/45"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.09em] text-brand-harvest-ink">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-brand-harvest"
              />
              <span>{FIVE_FINGERS_INTRO.kicker}</span>
            </p>
            <h2
              id="five-fingers-heading"
              className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary leading-[1.18] sm:text-4xl lg:text-[2.625rem]"
            >
              {FIVE_FINGERS_INTRO.heading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Visual Anchor (6 cols) */}
            <div className="lg:col-span-6">
              <FiveFingersVisualStage
                fiveFingersChartSrc={fiveFingersChartSrc}
                activeProgramId={activeProgramId}
                onSelectProgram={selectProgram}
              />
            </div>

            {/* Narrative & Quick Selector (6 cols) */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <p className="text-base leading-[1.68] text-ink-secondary">
                {FIVE_FINGERS_INTRO.description}
              </p>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-ink-primary">
                  Choose a finger to inspect its full program &amp; support
                  options
                </p>

                <ul className="mt-3.5 space-y-2.5 list-none m-0 p-0">
                  {PROGRAMS.map((program) => {
                    const isSelected = activeProgramId === program.id;
                    return (
                      <li key={program.id}>
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => {
                            setViewAll(false);
                            selectProgram(program.id, true);
                          }}
                          className={[
                            "group flex w-full min-h-[56px] items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-all duration-150 cursor-pointer",
                            isSelected
                              ? "border-brand-forest bg-bg-surface shadow-[0_2px_10px_rgba(27,94,58,0.08)]"
                              : "border-border-subtle bg-bg-surface/85 hover:border-brand-forest/45 hover:bg-bg-surface",
                          ].join(" ")}
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <span
                              className={[
                                "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-150",
                                isSelected
                                  ? "bg-brand-forest text-ink-inverse"
                                  : "bg-bg-tint-earth text-brand-forest",
                              ].join(" ")}
                            >
                              <ProgramIcon id={program.id} className="h-4.5 w-4.5" />
                            </span>

                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-ink-primary truncate">
                                <span className="bcf-tabular mr-1.5 text-brand-harvest-ink">
                                  {program.fingerNumber}
                                </span>
                                {program.title}
                              </p>
                              <p className="text-xs text-ink-secondary truncate">
                                {program.fingerRole}
                              </p>
                            </div>
                          </div>

                          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand-forest">
                            <span className="hidden sm:inline">Explore</span>
                            <svg
                              width="15"
                              height="15"
                              viewBox="0 0 16 16"
                              fill="none"
                              aria-hidden="true"
                              className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                            >
                              <path
                                d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          PART B — WHAT WE DO: PROGRAM EXPLORER & DONATION OPTIONS (#what-we-do)
          ==================================================================== */}
      <section
        id="what-we-do"
        ref={explorerRef}
        aria-labelledby="what-we-do-heading"
        className="scroll-mt-20 bg-bg-canvas"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          {/* Explorer Header + Optional View-All Toggle */}
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.09em] text-brand-forest">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-brand-harvest"
                />
                <span>What We Do • Programs &amp; Direct Support</span>
              </p>
              <h3
                id="what-we-do-heading"
                className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary leading-[1.2] sm:text-4xl"
              >
                Explore Each Program &amp; Tangible Ways to Help
              </h3>
            </div>

            <button
              type="button"
              aria-pressed={viewAll}
              onClick={() => setViewAll((prev) => !prev)}
              className="inline-flex min-h-[44px] self-start md:self-auto items-center justify-center gap-2 rounded-lg border border-border-subtle bg-bg-surface px-4 py-2 text-sm font-semibold text-ink-primary transition-colors duration-150 hover:border-brand-forest/45 hover:bg-bg-tint-earth cursor-pointer"
            >
              <span>{viewAll ? "Switch to Tabbed View" : "View All 5 Programs"}</span>
            </button>
          </div>

          {viewAll ? (
            /* Expanded All-5-Programs View */
            <div className="mt-8 space-y-8">
              {PROGRAMS.map((program) => (
                <ProgramDetailCard
                  key={program.id}
                  program={program}
                  selectedOptionId={selectedTiers[program.id]}
                  onSelectOption={handleSelectOption}
                  onCommitDonation={handleCommitDonation}
                  programPhotoSrc={programPhotos[program.id] || ""}
                />
              ))}
            </div>
          ) : (
            /* Accessible Single-Row Tabbed Explorer */
            <div className="mt-8">
              <div className="border-b border-border-subtle">
                <div
                  role="tablist"
                  aria-label="Budiba Charity Foundation Programs"
                  className="bcf-tablist-scroller"
                >
                  {PROGRAMS.map((program, index) => {
                    const isSelected = activeProgramId === program.id;
                    return (
                      <button
                        key={program.id}
                        ref={(el) => {
                          tabRefs.current[program.id] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`program-tab-${program.id}`}
                        aria-selected={isSelected}
                        tabIndex={isSelected ? 0 : -1}
                        onClick={() => selectProgram(program.id, false)}
                        onKeyDown={(event) => handleTabKeyDown(event, index)}
                        className="bcf-tab-button"
                      >
                        <span className="bcf-tabular text-xs font-bold text-brand-harvest-ink">
                          {program.fingerNumber}
                        </span>
                        <span>{program.shortTitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab panels occupy a single shared grid cell so hidden="until-found" adds zero stray space */}
              <div className="mt-6 grid">
                {PROGRAMS.map((program) => {
                  const isActive = activeProgramId === program.id;
                  return (
                    <div
                      key={program.id}
                      ref={(el) => {
                        panelRefs.current[program.id] = el;
                      }}
                      role="tabpanel"
                      id={`program-panel-${program.id}`}
                      aria-labelledby={`program-tab-${program.id}`}
                      hidden={isActive ? undefined : "until-found"}
                      className="col-start-1 row-start-1"
                    >
                      <ProgramDetailCard
                        program={program}
                        selectedOptionId={selectedTiers[program.id]}
                        onSelectOption={handleSelectOption}
                        onCommitDonation={handleCommitDonation}
                        programPhotoSrc={programPhotos[program.id] || ""}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
