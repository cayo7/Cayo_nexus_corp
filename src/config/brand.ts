export type Language = 'en' | 'fr';

export interface SocialLink {
  label: string;
  url: string;
}

/**
 * Centralized brand configuration for Cayo Nexus Corp (CNC).
 * Update `officialLogoPath` once the official CNC SVG/PNG asset is placed in /public.
 */
export const BRAND_CONFIG = {
  officialName: 'Cayo Nexus Corp',
  acronym: 'CNC',
  /** Set to e.g. '/logo-cnc.svg' when the official CNC logo file is provided. */
  officialLogoPath: null as string | null,
  /** Single source of truth for the corporate slogan. */
  slogan: {
    en: "BUILDING WHAT'S NEXT.",
    fr: 'CONSTRUIRE CE QUI VIENT ENSUITE.',
  } satisfies Record<Language, string>,
  contact: {
    phoneDisplay: '+243 981 734 354',
    phoneHref: 'tel:+243981734354',
    whatsappDigits: '243981734354',
    /**
     * Set to true once a real backend contact endpoint (e.g. /api/contact)
     * or email delivery provider is connected.
     */
    emailDeliveryConfigured: false,
    recipientEmail: null as string | null,
  },
  /**
   * Add official social profile URLs only when verified and active.
   * Empty by default to avoid fabricated links.
   */
  socialLinks: [] as SocialLink[],
} as const;
