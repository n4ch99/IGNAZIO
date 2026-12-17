import { useState } from 'react';
import { FAQ_DATA, I18N, type Lang } from '../data/portfolioData';
import { ArrowIcon } from './ArrowIcon';

export function FaqAccordionList({
  lang,
  cardSurfaceClass = 'bg-surface/80',
}: {
  lang: Lang;
  cardSurfaceClass?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = FAQ_DATA[lang];

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.num}
            className={`faq-item ${
              isOpen ? 'open' : ''
            } ${cardSurfaceClass} border border-borderHairline rounded-[20px] transition-colors hover:border-zinc-700`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full px-6 py-5 sm:px-7 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-[#FF2E2E] shrink-0">{item.num}</span>
                <span className="text-base sm:text-lg font-semibold text-textPrimary leading-snug">
                  {item.q}
                </span>
              </div>
              <span className="faq-icon w-8 h-8 rounded-full bg-bgBase border border-borderHairline text-textPrimary flex items-center justify-center shrink-0">
                <svg
                  viewBox="0 0 16 16"
                  className="w-3.5 h-3.5 stroke-current block"
                  fill="none"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="8" y1="3" x2="8" y2="13" />
                  <line x1="3" y1="8" x2="13" y2="8" />
                </svg>
              </span>
            </button>
            <div className="faq-content">
              <div className="faq-inner">
                <p className="px-6 sm:px-7 pb-6 pl-14 sm:pl-16 text-sm sm:text-base text-textSecondary leading-relaxed">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ProcessAndFaqSection({ lang }: { lang: Lang }) {
  const tProc = I18N[lang].process;
  const tFaq = I18N[lang].faq;

  const stages = [
    { num: '01', title: tProc.p1Title, desc: tProc.p1Desc, darkNum: true },
    { num: '02', title: tProc.p2Title, desc: tProc.p2Desc, darkNum: false },
    { num: '03', title: tProc.p3Title, desc: tProc.p3Desc, darkNum: false },
    { num: '04', title: tProc.p4Title, desc: tProc.p4Desc, darkNum: false },
  ];

  return (
    <>
      {/* 8. PROCESO DE TRABAJO (HOW I WORK) */}
      <section
        id="proceso"
        className="py-24 sm:py-32 px-4 sm:px-6 lg:px-10 bg-[#E8433A] text-[#111113] border-b border-black/15"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16 sm:mb-24">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-widest text-[#111113]/75 block mb-4">
                {tProc.kicker}
              </span>
              <h2 className="font-display text-4xl sm:text-6xl lg:text-[64px] font-extrabold uppercase tracking-tight text-[#111113] leading-[0.98]">
                {tProc.heading}
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-sm sm:text-base text-white/95 leading-relaxed max-w-md lg:ml-auto">
                {tProc.subtitle}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {stages.map((s) => (
              <article key={s.num} className="group flex flex-col">
                <span
                  className={`block font-poppins font-extrabold text-[6.25rem] sm:text-[8rem] lg:text-[10rem] leading-[0.85] tracking-tightest select-none ${
                    s.darkNum
                      ? 'text-[#111113]'
                      : 'text-[#F2F2F2] group-hover:text-[#111113] transition-colors duration-300'
                  }`}
                >
                  {s.num}
                </span>
                <div className="h-[1px] w-full bg-[#111113]/20 group-hover:bg-[#111113]/70 transition-colors duration-300 my-6" />
                <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#111113] mb-3">
                  {s.title}
                </h3>
                <p className="text-sm text-white/95 leading-relaxed">{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section
        id="faq"
        className="py-24 sm:py-32 px-4 sm:px-6 lg:px-10 border-b border-borderHairline"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <span className="font-mono text-xs uppercase tracking-widest text-textMuted block">
              {tFaq.kicker}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-textPrimary leading-[1.04]">
              {tFaq.heading}
            </h2>
            <p className="text-sm sm:text-base text-textSecondary leading-relaxed">
              {tFaq.subtitle}
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/5492622683705"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-textPrimary hover:text-textSecondary border-b border-textPrimary/40 pb-1 transition-colors cursor-pointer"
              >
                <span>{tFaq.cta}</span>
                <ArrowIcon direction="up-right" className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordionList lang={lang} cardSurfaceClass="bg-surface/80" />
          </div>
        </div>
      </section>
    </>
  );
}
