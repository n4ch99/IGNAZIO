import { useState } from 'react';
import {
  I18N,
  RIBBON_WORDS,
  TESTIMONIALS_DATA,
  type Lang,
  type TestimonialItem,
} from '../data/portfolioData';

function TestimonialCard({
  item,
  sourceLabel,
}: {
  item: TestimonialItem;
  sourceLabel: string;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="w-[310px] sm:w-[390px] shrink-0 bg-[#111113] text-textPrimary border border-black/20 rounded-[22px] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-xl shadow-black/25">
      <p className="text-sm sm:text-base text-textPrimary/95 leading-relaxed font-normal">
        {item.quote}
      </p>
      <div className="flex items-center justify-between gap-3 pt-4 border-t border-borderHairline">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-10 h-10 rounded-full bg-gradient-to-br ${item.avatarBg} border border-white/15 flex items-center justify-center shrink-0 overflow-hidden`}
          >
            {item.avatar && !imgError ? (
              <img
                src={item.avatar}
                alt={`Foto de perfil de ${item.author}`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-[50%_22%]"
              />
            ) : (
              <span className="font-mono text-[11px] font-semibold text-white tracking-wider">
                {item.initials}
              </span>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-semibold text-textPrimary leading-tight truncate">
              {item.author}
            </p>
            <p className="mt-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-textMuted">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="w-3 h-3 shrink-0">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                />
              </svg>
              <span>{sourceLabel}</span>
            </p>
          </div>
        </div>
        <span className="text-yellow-400 font-mono text-xs shrink-0">★★★★★</span>
      </div>
    </article>
  );
}

export function TestimonialsAndAboutSection({ lang }: { lang: Lang }) {
  const [portraitError, setPortraitError] = useState(false);
  const tTest = I18N[lang].testimonials;
  const tAbout = I18N[lang].about;
  const items = TESTIMONIALS_DATA[lang];
  const row1 = [...items.slice(0, 5), ...items.slice(0, 5)];
  const row2 = [...items.slice(5, 10), ...items.slice(5, 10)];

  const words = RIBBON_WORDS[lang];
  const crossedWords = [...words, ...words, ...words, ...words];

  return (
    <>
      {/* 6. CLIENT TESTIMONIALS SECTION (DUAL INFINITE TICKER) */}
      <section
        id="testimonios"
        className="py-24 sm:py-32 bg-[#E8433A] text-[#111113] border-b border-black/15 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mb-14">
          <span className="font-mono text-xs uppercase tracking-widest text-[#111113]/65 block mb-3">
            {tTest.kicker}
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#111113] leading-[1.02]">
              {tTest.heading}
            </h2>
          </div>
        </div>

        <div
          data-cursor-label="PAUSADO"
          data-cursor-label-en="PAUSED"
          className="ticker-wrapper mask-edges space-y-5 select-none"
        >
          {/* ROW 1: Moves Left */}
          <div className="ticker-track-left gap-5 px-2.5">
            {row1.map((t, idx) => (
              <TestimonialCard
                key={`r1-${t.author}-${idx}`}
                item={t}
                sourceLabel={tTest.sourceLabel}
              />
            ))}
          </div>

          {/* ROW 2: Moves Right */}
          <div className="ticker-track-right gap-5 px-2.5">
            {row2.map((t, idx) => (
              <TestimonialCard
                key={`r2-${t.author}-${idx}`}
                item={t}
                sourceLabel={tTest.sourceLabel}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CROSSED DIAGONAL MARQUEE RIBBON */}
      <div
        aria-hidden="true"
        className="crossed-ribbon-wrapper relative w-full h-24 sm:h-28 bg-bgBase border-b border-borderHairline overflow-hidden select-none flex items-center"
      >
        <div className="absolute top-0 inset-x-0 h-16 sm:h-[72px] bg-[#F8EBCB] pointer-events-none" />
        <div className="relative z-10 w-[114%] -ml-[7%] h-12 sm:h-14 bg-[#18181B] border-y border-zinc-800 -rotate-[1deg] flex items-center overflow-hidden shadow-2xl shadow-black/75">
          <div className="crossed-ribbon-track items-center">
            {crossedWords.map((w, idx) => (
              <span
                key={`cross-${w}-${idx}`}
                className="inline-flex items-center gap-5 px-4 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-zinc-200 whitespace-nowrap shrink-0"
              >
                <span>{w}</span>
                <span className="text-[#FF2E2E]">●</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 7. ABOUT ME SECTION ('SOBRE MÍ') */}
      <section
        id="sobre-mi"
        className="py-24 sm:py-32 px-4 sm:px-6 lg:px-10 border-b border-borderHairline"
      >
        <div className="max-w-7xl mx-auto">
          <div className="border border-borderHairline rounded-[24px] overflow-hidden bg-surface/40">
            {/* Top Bar */}
            <div className="px-6 sm:px-8 py-4 border-b border-borderHairline flex items-center justify-between font-mono text-xs uppercase tracking-wider text-textMuted">
              <span>{tAbout.kicker}</span>
              <span className="text-textSecondary">{tAbout.roleTop}</span>
            </div>

            {/* 2-Column Split (40% / 60%) */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Monochrome Editorial Portrait */}
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-borderHairline flex flex-col justify-between bg-surface/70">
                <div className="relative aspect-[4/4.5] rounded-2xl bg-[#141416] border border-borderHairline overflow-hidden flex items-center justify-center group">
                  {!portraitError ? (
                    <>
                      <img
                        src="./assets/aistudio/nacho_perfil_fa329e27.png"
                        alt="Ignacio Quiroga — Diseñador web y fundador de IGNAZIO"
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitError(true)}
                        className="w-full h-full object-cover object-center grayscale contrast-105 transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                      />
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-950 text-textSecondary p-6 text-center">
                      <span className="font-display text-4xl font-extrabold uppercase tracking-tight text-textPrimary">
                        IGNAZIO®
                      </span>
                      <span className="font-mono text-xs text-textMuted mt-2">
                        Mendoza, Argentina
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between font-mono text-[11px] text-textMuted uppercase tracking-wider">
                  <span>MENDOZA, AR</span>
                  <span>32°53&apos;S 68°50&apos;W</span>
                </div>
              </div>

              {/* Right Column: Manifesto */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="p-6 sm:p-10 lg:p-12 space-y-6">
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold uppercase tracking-tight text-textPrimary leading-[1.06]">
                    {tAbout.headingLead}
                    <span className="text-textSecondary">{tAbout.headingMuted}</span>
                  </h2>

                  <div className="space-y-4 text-sm sm:text-base text-textSecondary leading-relaxed max-w-2xl">
                    <p>{tAbout.p1}</p>
                    <p>{tAbout.p2}</p>
                    <p>{tAbout.p3}</p>
                    <p>{tAbout.p4}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
