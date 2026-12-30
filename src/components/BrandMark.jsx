import { useState } from "react";
import { ORGANIZATION, SITE_IMAGES } from "../data/navigation";

/**
 * BrandMark renders the official foundation logo image with an
 * automatic, dignified typographic & geometric Five Fingers emblem fallback
 * so there are never broken <img> icons if an asset fails to load.
 */
export function BrandMark({ logoSrc = SITE_IMAGES.logo, compact = false }) {
  const [imageError, setImageError] = useState(false);
  const showImage = Boolean(logoSrc) && !imageError;

  return (
    <span className="inline-flex items-center gap-3 min-w-0">
      {showImage ? (
        <span className="inline-flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border-subtle bg-bg-surface shadow-[0_1px_3px_rgba(22,36,27,0.08)]">
          <img
            src={logoSrc}
            alt=""
            aria-hidden="true"
            width={48}
            height={48}
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center scale-[1.08]"
          />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-bg-surface shadow-[0_1px_2px_rgba(22,36,27,0.05)]"
        >
          {/* Subtle Five Fingers botanical / hand-fan emblem in forest, leaf, and harvest */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="block"
          >
            {/* Five stylized upward rays / leaves representing BCF's holistic Five Fingers model */}
            <path
              d="M6.5 16.5C5.5 13.5 6.4 10.6 8.3 9.7C9.3 11.7 9.5 14.3 9.1 16.8"
              stroke="#2E7D32"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <path
              d="M10.1 15.8C9.7 12.1 10.5 8.5 12 7.1C13 9.5 13.1 12.7 12.5 15.8"
              stroke="#1B5E3A"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M14 15.5V5.5"
              stroke="#D98218"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="14" cy="4.8" r="1.4" fill="#D98218" />
            <path
              d="M17.9 15.8C18.3 12.1 17.5 8.5 16 7.1C15 9.5 14.9 12.7 15.5 15.8"
              stroke="#1B5E3A"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M21.5 16.5C22.5 13.5 21.6 10.6 19.7 9.7C18.7 11.7 18.5 14.3 18.9 16.8"
              stroke="#2E7D32"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            {/* Grounded horizon arc anchoring the community */}
            <path
              d="M5.5 19.5C8.1 18.1 11 17.4 14 17.4C17 17.4 19.9 18.1 22.5 19.5"
              stroke="#1B5E3A"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <text
              x="14"
              y="25.2"
              textAnchor="middle"
              fill="#16241B"
              fontSize="6.4"
              fontWeight="700"
              letterSpacing="0.08em"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              BCF
            </text>
          </svg>
        </span>
      )}

      <span className="flex flex-col min-w-0 leading-tight">
        <span className="font-display text-[1.0625rem] sm:text-[1.125rem] font-bold tracking-[-0.02em] text-ink-primary truncate">
          {ORGANIZATION.name}
        </span>
        {!compact && (
          <span className="text-[0.75rem] font-medium text-ink-secondary truncate">
            Iganga District · Busoga, Uganda
          </span>
        )}
      </span>
    </span>
  );
}
