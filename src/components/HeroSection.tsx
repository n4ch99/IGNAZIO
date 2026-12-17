import { useRef } from 'react';
import { I18N, RIBBON_WORDS, type Lang } from '../data/portfolioData';
import { ArrowIcon } from './ArrowIcon';
import { IgnazioLogo } from './IgnazioLogo';
import { HeroGridCanvas } from './InteractiveCanvases';
import { ModerneoButton } from './ModerneoButton';

interface HeroSectionProps {
  lang: Lang;
  onOpenBrief: () => void;
}

export function KineticMarqueeRibbon({
  lang,
  className = 'marquee-ribbon relative bg-surface border-b border-borderHairline py-[21px] sm:py-[25px] overflow-hidden select-none',
}: {
  lang: Lang;
  className?: string;
}) {
  const words = RIBBON_WORDS[lang];
  const repeated = [...words, ...words, ...words, ...words];

  return (
    <div aria-hidden="true" className={className}>
      <div className="marquee-ribbon-track items-center">
        {repeated.map((w, idx) => (
          <span
            key={`${w}-${idx}`}
            className="inline-flex items-center gap-6 sm:gap-8 px-4 sm:px-6 font-mono text-sm sm:text-base uppercase tracking-[0.22em] text-textSecondary"
          >
            <span>{w}</span>
            <span className="marquee-symbol-spin inline-block text-[#FF2E2E] text-lg leading-none">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function HeroSection({ lang, onOpenBrief }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const t = I18N[lang].hero;

  return (
    <>
      <section
        id="top"
        ref={sectionRef}
        className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-10 border-b border-borderHairline overflow-hidden bg-arch-grid"
      >
        {/* Interactive Architectural Grid Canvas */}
        <HeroGridCanvas containerRef={sectionRef} />

        {/* Monochrome Silk / Organic Wave Background Atmosphere */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <svg
            className="animate-silk w-[140%] h-[140%] -left-[20%] -top-[20%] opacity-45"
            viewBox="0 0 1440 900"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient id="silkGlow1" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#3F3F46" stopOpacity="0.45" />
                <stop offset="60%" stopColor="#27272A" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#111113" stopOpacity="0" />
              </radialGradient>
              <linearGradient
                id="silkWaveStroke"
                x1="0"
                y1="0"
                x2="1440"
                y2="900"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.02" />
                <stop offset="50%" stopColor="#A1A1AA" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.01" />
              </linearGradient>
            </defs>
            <ellipse cx="760" cy="420" rx="640" ry="340" fill="url(#silkGlow1)" />
            <path
              d="M-120 560C180 390 420 690 760 470C1100 250 1280 510 1580 340"
              stroke="url(#silkWaveStroke)"
              strokeWidth="95"
              strokeLinecap="round"
            />
            <path
              d="M-100 660C240 480 480 770 830 530C1180 290 1320 580 1600 420"
              stroke="url(#silkWaveStroke)"
              strokeWidth="40"
              strokeLinecap="round"
            />
            <path
              d="M-80 320C280 180 540 440 890 250C1240 60 1360 310 1620 190"
              stroke="url(#silkWaveStroke)"
              strokeWidth="65"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-b from-bgBase/40 via-transparent to-bgBase" />
        </div>

        {/* Top Technical Metadata Bar */}
        <div className="relative z-10 max-w-7xl w-full mx-auto pt-4 sm:pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-borderHairline/80 pb-4 text-[11px] sm:text-xs font-mono uppercase tracking-wider">
            <div className="flex items-center text-textSecondary">
              <span>{t.metaLeft}</span>
            </div>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#181B19]/90 border border-sage/35 text-sage text-[11px] tracking-normal shadow-sm">
              <span className="w-2 h-2 rounded-full bg-sage shrink-0" />
              <span>{t.availabilityNote}</span>
            </div>
          </div>
        </div>

        {/* Centered Editorial Stack */}
        <div className="relative z-10 max-w-7xl w-full mx-auto my-auto py-12 sm:py-16 flex flex-col items-center text-center">
          {/* Massive Full-Width Centered Display Title */}
          <div className="w-full select-none">
            <h1 className="sr-only">IGNAZIO®</h1>
            <div className="flex items-start justify-center gap-2 sm:gap-4 w-full text-[#FF2E2E]">
              <IgnazioLogo
                className="w-full max-w-[1220px] h-auto fill-current"
                ariaHidden
              />
              <span className="font-extrabold text-2xl sm:text-4xl lg:text-5xl leading-none mt-1 sm:mt-2 shrink-0">
                ®
              </span>
            </div>
          </div>

          {/* Centered Editorial Subtitle */}
          <p className="mt-9 sm:mt-12 text-lg sm:text-2xl lg:text-[26px] font-normal text-textSecondary leading-[1.45] tracking-tight max-w-2xl">
            {t.subtitlePre}
            <strong className="font-semibold text-textPrimary">{t.subtitleBold1}</strong>
            {t.subtitleMid}
            <strong className="font-semibold text-textPrimary">{t.subtitleBold2}</strong>
            {t.subtitlePost}
          </p>

          {/* Centered Pill Dual CTA Buttons */}
          <div className="mt-9 sm:mt-11 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
            <a
              href="#proyectos"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-textPrimary hover:bg-white text-bgBase font-semibold text-sm px-7 py-4 rounded-full transition-all duration-200 shadow-lg shadow-black/40"
            >
              <span>{t.ctaSecondary}</span>
              <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 inline-flex items-center">
                <ArrowIcon direction="up-right" className="w-4 h-4 shrink-0" />
              </span>
            </a>

            <ModerneoButton
              label={t.ctaPrimary}
              onClick={onOpenBrief}
              className="w-full sm:w-auto"
              innerClassName="w-full font-semibold tracking-wide text-sm px-7 py-3.5"
              swipeFrom="bottom"
              duration={360}
              stagger={22}
            />
          </div>
        </div>
      </section>

      <KineticMarqueeRibbon lang={lang} />
    </>
  );
}
