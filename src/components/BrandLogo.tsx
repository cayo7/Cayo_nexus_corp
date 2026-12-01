import { BRAND_CONFIG } from '../config/brand';

interface BrandLogoProps {
  showFullName?: boolean;
  className?: string;
}

export function BrandLogo({ showFullName = true, className = '' }: BrandLogoProps) {
  if (BRAND_CONFIG.officialLogoPath) {
    return (
      <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
        <img
          src={BRAND_CONFIG.officialLogoPath}
          alt={BRAND_CONFIG.officialName}
          className="h-7 w-auto object-contain"
          referrerPolicy="no-referrer"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <span
        className="inline-flex items-center justify-center border border-white/35 px-2.5 py-1 font-display text-xs font-bold tracking-[0.22em] text-white"
        aria-hidden="true"
      >
        {BRAND_CONFIG.acronym}
      </span>
      {showFullName && (
        <span className="font-display text-sm font-semibold tracking-[0.04em] text-white">
          {BRAND_CONFIG.officialName}
        </span>
      )}
    </span>
  );
}
