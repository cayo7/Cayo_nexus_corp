import type { TranslationSchema } from '../i18n/translations';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  t: TranslationSchema['about'];
}

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-white/10 bg-[#222222] py-20 lg:scroll-mt-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left Monochrome Photography Column */}
        <div className="lg:col-span-6">
          <Reveal>
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414]">
              <img
                src="/src/assets/images/cnc_about_atelier_1796088246185.jpg"
                alt={t.imageAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover grayscale contrast-105"
              />
            </div>
          </Reveal>
        </div>

        {/* Right Editorial Content Column */}
        <div className="lg:col-span-6">
          <Reveal delay={0.08}>
            <div className="mb-6 h-px w-10 bg-white" aria-hidden="true" />
            <p className="mb-3 text-xs font-medium tracking-[0.08em] text-[#888888]">
              {t.kicker}
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl [text-wrap:balance]">
              {t.title}
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#D0D0D0]">
              <p>{t.paragraphs[0]}</p>
              <p>{t.paragraphs[1]}</p>
            </div>

            <div className="mt-10">
              <a
                href="#vision"
                className="inline-flex min-h-[48px] items-center justify-center bg-white px-7 py-3.5 text-sm font-semibold tracking-wide text-[#080808] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#D0D0D0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#222222]"
              >
                {t.cta}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
