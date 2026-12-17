import { useRef, useState } from 'react';
import {
  ALL_PROJECTS_ARCHIVE,
  I18N,
  type Lang,
  type ProjectFilter,
} from '../data/portfolioData';
import { ArrowIcon } from './ArrowIcon';
import { CtaCard, FooterColumnsAndSignature } from './FooterSection';
import { KineticMarqueeRibbon } from './HeroSection';
import { HeroGridCanvas } from './InteractiveCanvases';
import { FaqAccordionList } from './ProcessAndFaqSection';

interface AllProjectsArchiveProps {
  lang: Lang;
  onBackHome: (targetHash?: string) => void;
  onOpenCaseStudy: (id: number) => void;
  onOpenBrief: () => void;
}

export function AllProjectsArchive({
  lang,
  onBackHome,
  onOpenCaseStudy,
  onOpenBrief,
}: AllProjectsArchiveProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('ALL');
  const heroTopRef = useRef<HTMLDivElement | null>(null);

  const tArchive = I18N[lang].archive;
  const tFaq = I18N[lang].faq;

  const filters: Array<{ key: ProjectFilter; label: string }> =
    lang === 'en'
      ? [
          { key: 'ALL', label: 'All' },
          { key: 'WEB', label: 'Web & Framer' },
          { key: 'BRANDING', label: 'Branding' },
          { key: 'ECOMMERCE', label: 'E-Commerce' },
        ]
      : [
          { key: 'ALL', label: 'Todos' },
          { key: 'WEB', label: 'Web & Framer' },
          { key: 'BRANDING', label: 'Branding' },
          { key: 'ECOMMERCE', label: 'E-Commerce' },
        ];

  const filteredProjects =
    activeFilter === 'ALL'
      ? ALL_PROJECTS_ARCHIVE
      : ALL_PROJECTS_ARCHIVE.filter((p) => p.filter === activeFilter);

  return (
    <main id="allProjectsPage" className="min-h-screen bg-bgBase relative z-20 overflow-hidden">
      {/* Top Section: Projects Grid with Hero Atmosphere */}
      <div
        ref={heroTopRef}
        className="relative bg-arch-grid pt-28 sm:pt-32 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-10 overflow-hidden"
      >
        <HeroGridCanvas
          containerRef={heroTopRef}
          className="pointer-events-none absolute inset-0 w-full h-full z-0"
        />

        {/* Monochrome Silk / Organic Wave Background Atmosphere */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <svg
            className="animate-silk w-[140%] h-[140%] -left-[20%] -top-[10%] opacity-45"
            viewBox="0 0 1440 900"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient id="archiveSilkGlow1" cx="50%" cy="35%" r="55%">
                <stop offset="0%" stopColor="#3F3F46" stopOpacity="0.45" />
                <stop offset="60%" stopColor="#27272A" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#111113" stopOpacity="0" />
              </radialGradient>
              <linearGradient
                id="archiveSilkWaveStroke"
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
            <ellipse cx="760" cy="360" rx="640" ry="340" fill="url(#archiveSilkGlow1)" />
            <path
              d="M-120 560C180 390 420 690 760 470C1100 250 1280 510 1580 340"
              stroke="url(#archiveSilkWaveStroke)"
              strokeWidth="95"
              strokeLinecap="round"
            />
            <path
              d="M-100 660C240 480 480 770 830 530C1180 290 1320 580 1600 420"
              stroke="url(#archiveSilkWaveStroke)"
              strokeWidth="40"
              strokeLinecap="round"
            />
            <path
              d="M-80 320C280 180 540 440 890 250C1240 60 1360 310 1620 190"
              stroke="url(#archiveSilkWaveStroke)"
              strokeWidth="65"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-b from-bgBase/40 via-transparent to-bgBase" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Top Return Bar & Kicker */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-borderHairline pb-6 mb-12 sm:mb-16">
            <button
              type="button"
              onClick={() => onBackHome('#top')}
              className="group inline-flex items-center gap-2.5 bg-surface hover:bg-surfaceHover border border-borderHairline rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider text-textPrimary transition-colors cursor-pointer"
            >
              <span className="transition-transform duration-200 group-hover:-translate-x-1 inline-flex items-center">
                <ArrowIcon direction="left" className="w-3.5 h-3.5 shrink-0" />
              </span>
              <span>{tArchive.backHome}</span>
            </button>

            <span className="font-mono text-xs uppercase tracking-widest text-textMuted">
              {tArchive.kicker}
            </span>
          </div>

          {/* Page Header & Interactive Category Filters */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div>
              <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold uppercase tracking-tight text-textPrimary leading-[0.95]">
                {tArchive.heading}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-textSecondary max-w-xl leading-relaxed">
                {tArchive.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {filters.map((f) => {
                const active = activeFilter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setActiveFilter(f.key)}
                    className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                      active
                        ? 'bg-textPrimary text-bgBase border-textPrimary font-semibold'
                        : 'bg-surface/80 text-textSecondary border-borderHairline hover:text-textPrimary hover:border-zinc-600'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Full Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProjects.map((p) => {
              const title = lang === 'en' ? p.titleEn : p.titleEs;
              const desc = lang === 'en' ? p.descEn : p.descEs;
              const tag = lang === 'en' ? p.tagEn : p.tagEs;
              return (
                <article
                  key={p.id}
                  onClick={() => onOpenCaseStudy(p.id)}
                  data-cursor-label="VER CASO ↗"
                  data-cursor-label-en="VIEW CASE ↗"
                  className="group bg-surface/90 border border-borderHairline hover:border-zinc-600 rounded-[24px] p-5 sm:p-6 flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1 shadow-xl shadow-black/40 cursor-pointer"
                >
                  <div>
                    <div
                      className={`relative aspect-[16/10] rounded-2xl bg-gradient-to-br ${p.accent} border border-borderHairline overflow-hidden p-4 flex flex-col justify-between mb-6`}
                    >
                      {p.image && (
                        <>
                          <img
                            src={p.image}
                            alt={title}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25"
                          />
                        </>
                      )}
                      <div className="relative z-10 flex items-center justify-end">
                        <span className="font-mono text-[10px] text-zinc-200 bg-bgBase/75 px-2 py-0.5 rounded-full">
                          {p.year}
                        </span>
                      </div>
                      <div className="relative z-10 my-auto">
                        {!p.image && (
                          <>
                            <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block">
                              {p.number}
                            </span>
                            <p className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white mt-0.5 group-hover:translate-x-1 transition-transform">
                              {title}
                            </p>
                          </>
                        )}
                      </div>
                      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-zinc-200">
                        <span>IGNAZIO® ARCHIVE</span>
                        <ArrowIcon direction="up-right" className="w-3.5 h-3.5 text-white shrink-0" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[11px] text-textMuted uppercase tracking-wider">
                        {tag}
                      </span>
                      <span className="font-mono text-xs text-textSecondary">{p.number}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-textPrimary tracking-tight mb-2.5">
                      {title}
                    </h3>
                    <p className="text-sm text-textSecondary leading-relaxed">{desc}</p>
                  </div>

                  <div className="pt-4 border-t border-borderHairline flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-textPrimary group-hover:underline">
                      <span>{tArchive.viewCase}</span>
                      <ArrowIcon direction="right" className="w-3.5 h-3.5 shrink-0" />
                    </span>
                    <span className="w-8 h-8 rounded-full bg-bgBase border border-borderHairline group-hover:bg-textPrimary group-hover:text-bgBase flex items-center justify-center transition-colors">
                      <ArrowIcon direction="up-right" className="w-3.5 h-3.5 shrink-0" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Kinetic Marquee Ribbon */}
      <KineticMarqueeRibbon
        lang={lang}
        className="archive-marquee-ribbon marquee-ribbon relative z-10 bg-surface border-t border-borderHairline py-[21px] sm:py-[25px] overflow-hidden select-none"
      />

      {/* FAQ Section inside Archive Page */}
      <section
        aria-label="Preguntas frecuentes"
        className="relative z-10 w-full py-28 sm:py-36 px-4 sm:px-6 lg:px-10 bg-[#E8433A] text-[#111113] border-y border-black/15"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <span className="font-mono text-xs uppercase tracking-widest text-[#111113]/70 block">
              {tArchive.faqKicker}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#111113] leading-[1.04]">
              {tFaq.heading}
            </h2>
            <p className="text-sm sm:text-base text-white/95 leading-relaxed">
              {tFaq.subtitle}
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/5492622683705"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#111113] hover:text-white border-b border-[#111113]/40 hover:border-white pb-1 transition-colors cursor-pointer"
              >
                <span>{tFaq.cta}</span>
                <ArrowIcon direction="up-right" className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordionList
              lang={lang}
              cardSurfaceClass="bg-[#111113] shadow-xl shadow-black/25"
            />
          </div>
        </div>
      </section>

      {/* Bottom CTA & Footer */}
      <div className="relative z-10 bg-bgBase pt-20 sm:pt-28 pb-8 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <CtaCard lang={lang} onOpenBrief={onOpenBrief} />
          <FooterColumnsAndSignature lang={lang} onNavigateSection={onBackHome} />
        </div>
      </div>
    </main>
  );
}
