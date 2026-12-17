import { useCallback, useEffect, useRef, useState } from 'react';
import { I18N, SERVICES_DATA, type Lang } from '../data/portfolioData';
import { ArrowIcon } from './ArrowIcon';

interface ServicesAndStatsSectionProps {
  lang: Lang;
  onOpenBrief: () => void;
}

export function ServicesAndStatsSection({
  lang,
  onOpenBrief,
}: ServicesAndStatsSectionProps) {
  const tServices = I18N[lang].services;
  const tStats = I18N[lang].stats;
  const servicesList = SERVICES_DATA[lang];

  const statsSectionRef = useRef<HTMLElement | null>(null);
  const hasPlayedScrollRef = useRef(false);
  const animatingCellsRef = useRef<Set<number>>(new Set());

  const [stat1, setStat1] = useState(100);
  const [stat2From, setStat2From] = useState(2);
  const [stat2To, setStat2To] = useState(4);
  const [stat3, setStat3] = useState(99);
  const [stat4Left, setStat4Left] = useState(1);
  const [stat4Right, setStat4Right] = useState(1);

  const animateStatCell = useCallback((idx: number) => {
    if (animatingCellsRef.current.has(idx)) return;
    animatingCellsRef.current.add(idx);

    const duration = 950;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);

      if (idx === 0) setStat1(Math.round(100 * eased));
      if (idx === 1) {
        setStat2From(Math.round(2 * eased));
        setStat2To(Math.round(4 * eased));
      }
      if (idx === 2) setStat3(Math.round(99 * eased));
      if (idx === 3) {
        setStat4Left(Math.round(1 * eased));
        setStat4Right(Math.round(1 * eased));
      }

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        animatingCellsRef.current.delete(idx);
      }
    };

    requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const section = statsSectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasPlayedScrollRef.current) {
            hasPlayedScrollRef.current = true;
            [0, 1, 2, 3].forEach((idx) => {
              setTimeout(() => animateStatCell(idx), idx * 120);
            });
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [animateStatCell]);

  return (
    <>
      {/* 4. SERVICES / CAPABILITIES SECTION */}
      <section
        id="servicios"
        className="py-24 sm:py-32 px-4 sm:px-6 lg:px-10 bg-[#111113] border-b border-borderHairline"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Left Sticky Editorial Column (4 cols) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#FF2E2E] inline-block" />
              <span className="font-mono text-xs uppercase tracking-widest text-textPrimary">
                {tServices.kicker}
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold uppercase tracking-tight text-white leading-[0.98]">
              {tServices.heading}
            </h2>

            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenBrief}
                className="group inline-flex items-center gap-3 bg-transparent hover:bg-[#FF2E2E] border border-white/15 hover:border-[#FF2E2E] rounded-full px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-white hover:text-[#09090B] font-medium transition-all duration-200 cursor-pointer"
              >
                <span>{tServices.cta}</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1 inline-flex items-center">
                  <ArrowIcon direction="right" className="w-3.5 h-3.5 shrink-0" />
                </span>
              </button>
            </div>
          </div>

          {/* Right Column (8 cols): Sticky Stacking Service Cards */}
          <div className="lg:col-span-8 space-y-6 pb-6">
            {servicesList.map((item, idx) => {
              const topOffset = 104 + idx * 16;
              if (item.highlight) {
                return (
                  <article
                    key={item.num}
                    style={{ top: `${topOffset}px` }}
                    className="service-stack-card sticky rounded-[24px] bg-[#FF2E2E] border border-white/15 p-6 sm:p-9 shadow-2xl shadow-black/60 text-white"
                  >
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-white">
                        <span>{item.num}</span>
                        <span className="w-6 h-[1px] bg-white/50" />
                        <span>{item.code}</span>
                      </div>
                      <button
                        type="button"
                        onClick={onOpenBrief}
                        aria-label={item.title}
                        className="w-10 h-10 rounded-full bg-[#111113] text-white flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                      >
                        <ArrowIcon direction="up-right" className="w-4 h-4 shrink-0" />
                      </button>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-white/95 leading-relaxed max-w-2xl mb-6">
                      {item.desc}
                    </p>

                    <div className="pt-5 border-t border-white/25 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-black/20 border border-white/25 font-mono text-[11px] text-white"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={item.num}
                  style={{ top: `${topOffset}px` }}
                  className="service-stack-card sticky rounded-[24px] bg-surface border border-borderHairline hover:border-zinc-700 p-6 sm:p-9 shadow-2xl shadow-black/60"
                >
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-textMuted">
                      <span className="text-textPrimary">{item.num}</span>
                      <span className="w-6 h-[1px] bg-borderHairline" />
                      <span>{item.code}</span>
                    </div>
                    <button
                      type="button"
                      onClick={onOpenBrief}
                      aria-label={item.title}
                      className="w-10 h-10 rounded-full bg-bgBase border border-borderHairline text-textPrimary hover:bg-textPrimary hover:text-bgBase flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowIcon direction="up-right" className="w-4 h-4 shrink-0" />
                    </button>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-textPrimary mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-textSecondary leading-relaxed max-w-2xl mb-6">
                    {item.desc}
                  </p>

                  <div className="pt-5 border-t border-borderHairline flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-bgBase border border-borderHairline font-mono text-[11px] text-textSecondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. STATS BAR */}
      <section
        id="statsBarSection"
        ref={statsSectionRef}
        aria-label="Métricas clave del estudio"
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 border-b border-borderHairline"
      >
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#09090B] border border-borderHairline rounded-[26px] sm:rounded-[30px] overflow-hidden shadow-2xl shadow-black/50">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-borderHairline/70">
              {/* Stat 01 */}
              <div
                onClick={() => animateStatCell(0)}
                onMouseEnter={() => animateStatCell(0)}
                className="stat-pill-cell group py-9 sm:py-12 px-6 flex flex-col items-center justify-center text-center hover:bg-surface/60 transition-colors duration-300 cursor-pointer select-none"
              >
                <p className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-textPrimary leading-none flex items-baseline justify-center tabular-nums">
                  <span className="transition-transform duration-300 group-hover:scale-105">
                    {stat1}
                  </span>
                  <span className="text-2xl sm:text-3xl font-normal text-textMuted group-hover:text-[#FF2E2E] transition-colors duration-300 ml-0.5">
                    %
                  </span>
                </p>
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-textMuted group-hover:text-textSecondary transition-colors mt-3.5">
                  {tStats.s1Label}
                </p>
              </div>

              {/* Stat 02 */}
              <div
                onClick={() => animateStatCell(1)}
                onMouseEnter={() => animateStatCell(1)}
                className="stat-pill-cell group py-9 sm:py-12 px-6 flex flex-col items-center justify-center text-center hover:bg-surface/60 transition-colors duration-300 cursor-pointer select-none"
              >
                <p className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-textPrimary leading-none flex items-baseline justify-center tabular-nums">
                  <span className="transition-transform duration-300 group-hover:scale-105">
                    {stat2From}–{stat2To}
                  </span>
                  <span className="text-xl sm:text-2xl font-normal text-textMuted group-hover:text-[#FF2E2E] transition-colors duration-300 ml-1.5">
                    {tStats.s2Unit}
                  </span>
                </p>
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-textMuted group-hover:text-textSecondary transition-colors mt-3.5">
                  {tStats.s2Label}
                </p>
              </div>

              {/* Stat 03 */}
              <div
                onClick={() => animateStatCell(2)}
                onMouseEnter={() => animateStatCell(2)}
                className="stat-pill-cell group py-9 sm:py-12 px-6 flex flex-col items-center justify-center text-center hover:bg-surface/60 transition-colors duration-300 cursor-pointer select-none"
              >
                <p className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-textPrimary leading-none flex items-baseline justify-center tabular-nums">
                  <span className="transition-transform duration-300 group-hover:scale-105">
                    {stat3}
                  </span>
                  <span className="text-2xl sm:text-3xl font-normal text-textMuted group-hover:text-[#FF2E2E] transition-colors duration-300 ml-0.5">
                    %
                  </span>
                </p>
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-textMuted group-hover:text-textSecondary transition-colors mt-3.5">
                  {tStats.s3Label}
                </p>
              </div>

              {/* Stat 04 */}
              <div
                onClick={() => animateStatCell(3)}
                onMouseEnter={() => animateStatCell(3)}
                className="stat-pill-cell group py-9 sm:py-12 px-6 flex flex-col items-center justify-center text-center hover:bg-surface/60 transition-colors duration-300 cursor-pointer select-none"
              >
                <p className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-textPrimary leading-none flex items-baseline justify-center tabular-nums">
                  <span className="transition-transform duration-300 group-hover:scale-105">
                    {stat4Left}
                  </span>
                  <span className="text-xl sm:text-2xl font-normal text-textMuted group-hover:text-[#FF2E2E] transition-colors duration-300 mx-1.5">
                    {tStats.s4Mid}
                  </span>
                  <span className="transition-transform duration-300 group-hover:scale-105">
                    {stat4Right}
                  </span>
                </p>
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-textMuted group-hover:text-textSecondary transition-colors mt-3.5">
                  {tStats.s4Label}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
