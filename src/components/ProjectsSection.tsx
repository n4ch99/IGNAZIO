import { useEffect, useRef, useState } from 'react';
import { I18N, type Lang } from '../data/portfolioData';
import { ArrowIcon } from './ArrowIcon';

interface ProjectsSectionProps {
  lang: Lang;
  onOpenCaseStudy: (id: number) => void;
  onOpenAllProjects: () => void;
}

interface ProjectBrowserPreviewProps {
  imageSrc: string;
  imageAlt: string;
  rightLabel?: string;
  fallbackTitle: string;
  fallbackSubtitle: string;
  onClick: () => void;
}

function ProjectBrowserPreview({
  imageSrc,
  imageAlt,
  rightLabel,
  fallbackTitle,
  fallbackSubtitle,
  onClick,
}: ProjectBrowserPreviewProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      onClick={onClick}
      data-cursor-label="VER CASO ↗"
      data-cursor-label-en="VIEW CASE ↗"
      className="group relative aspect-[16/10] rounded-2xl bg-[#121215] border border-borderHairline overflow-hidden cursor-pointer p-4 sm:p-6 flex flex-col justify-between"
    >
      <div className="absolute inset-0 bg-arch-grid opacity-60" />

      <div className="relative z-10 w-full flex-1 min-h-0 rounded-xl bg-[#1C1C20] border border-zinc-700/60 shadow-2xl overflow-hidden flex flex-col transition-transform duration-500 group-hover:scale-[1.02]">
        {/* Browser Chrome Bar */}
        <div className="px-3.5 py-2 border-b border-zinc-800 flex items-center justify-between bg-[#161619] shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-zinc-700" />
            <span className="w-2 h-2 rounded-full bg-zinc-700" />
            <span className="w-2 h-2 rounded-full bg-zinc-700" />
          </div>
          <span className="font-mono text-[9px] text-zinc-500 uppercase hidden sm:inline">
            {rightLabel || ''}
          </span>
        </div>

        {/* Screenshot Container */}
        <div className="relative flex-1 min-h-0 bg-[#111113] overflow-hidden">
          {!imgError ? (
            <img
              src={imageSrc}
              alt={imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full p-6 flex flex-col justify-center bg-gradient-to-br from-zinc-800 to-zinc-950">
              <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider">
                {fallbackSubtitle}
              </span>
              <h4 className="text-xl font-bold text-white mt-1">{fallbackTitle}</h4>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection({
  lang,
  onOpenCaseStudy,
  onOpenAllProjects,
}: ProjectsSectionProps) {
  const stackRef = useRef<HTMLDivElement | null>(null);
  const t = I18N[lang].projects;

  useEffect(() => {
    const updateDepth = () => {
      const container = stackRef.current;
      if (!container) return;
      const cards = Array.from(container.querySelectorAll<HTMLElement>('.stack-card'));
      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        const nextCard = cards[idx + 1];
        if (!nextCard) {
          card.style.transform = 'scale(1)';
          card.style.filter = 'brightness(1)';
          return;
        }
        const nextRect = nextCard.getBoundingClientRect();
        const overlap = Math.max(0, Math.min(1, (rect.bottom - nextRect.top) / 260));
        const scale = 1 - overlap * 0.035;
        const brightness = 1 - overlap * 0.14;
        card.style.transform = `scale(${scale.toFixed(4)})`;
        card.style.filter = `brightness(${brightness.toFixed(3)})`;
      });
    };

    window.addEventListener('scroll', updateDepth, { passive: true });
    updateDepth();
    return () => window.removeEventListener('scroll', updateDepth);
  }, []);

  return (
    <section
      id="proyectos"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-10 bg-[#E8433A] text-[#111113] border-b border-black/15"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#111113]/65 block mb-3">
              {t.kicker}
            </span>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-[#111113] leading-[0.98]">
              {t.heading}
            </h2>
          </div>
          <div className="flex flex-col items-start sm:items-end gap-4">
            <p className="text-sm sm:text-base text-white/95 max-w-md leading-relaxed md:text-right">
              {t.subtitle}
            </p>
            <a
              href="#todos-los-proyectos"
              onClick={(e) => {
                e.preventDefault();
                onOpenAllProjects();
              }}
              className="w-fit inline-flex items-center gap-2 bg-[#111113] hover:bg-zinc-800 border border-black/20 rounded-full px-4 py-2 font-mono text-xs text-[#F4F4F5] transition-colors cursor-pointer"
            >
              <span>{t.viewAll}</span>
              <ArrowIcon direction="right" className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>

        {/* Sticky Stacking Cards Container */}
        <div ref={stackRef} className="relative space-y-10 sm:space-y-16 pb-8">
          {/* CARD 01: UCODENT */}
          <article className="stack-card sticky top-24 sm:top-28 bg-surface border border-borderHairline rounded-[24px] p-5 sm:p-8 lg:p-10 shadow-2xl shadow-black/60">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <ProjectBrowserPreview
                  imageSrc="./assets/aistudio/Ucodent_4b29944b.png"
                  imageAlt="Captura del sitio web Ucodent Clínica"
                  fallbackTitle={t.p1Title}
                  fallbackSubtitle="Odontología & Estética Clínica"
                  onClick={() => onOpenCaseStudy(0)}
                />
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-sm font-medium text-textPrimary">01</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-bgBase border border-borderHairline font-mono text-[11px] text-textSecondary">
                        2026
                      </span>
                    </div>
                  </div>

                  <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-textPrimary mb-3">
                    {t.p1Title}
                  </h3>
                  <p className="text-sm sm:text-base text-textSecondary leading-relaxed">
                    {t.p1Desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-borderHairline flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(0)}
                    className="group inline-flex items-center gap-3 text-sm font-semibold text-textPrimary cursor-pointer shrink-0"
                  >
                    <span className="w-10 h-10 rounded-full bg-textPrimary text-bgBase flex items-center justify-center transition-transform duration-200 group-hover:scale-105 group-hover:rotate-12">
                      <ArrowIcon direction="up-right" className="w-4 h-4 shrink-0" />
                    </span>
                    <span className="group-hover:underline">{t.viewCase}</span>
                  </button>
                  <span className="font-mono text-[11px] text-textMuted uppercase tracking-wider text-right">
                    WEB CORPORATIVA
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* CARD 02: PARANOID */}
          <article className="stack-card sticky top-28 sm:top-32 bg-surface border border-borderHairline rounded-[24px] p-5 sm:p-8 lg:p-10 shadow-2xl shadow-black/70">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <ProjectBrowserPreview
                  imageSrc="./assets/aistudio/Paranoid_1d775ddc.png"
                  imageAlt="Captura de la tienda online Paranoid Music Shop"
                  rightLabel="MUSIC SHOP"
                  fallbackTitle={t.p2Title}
                  fallbackSubtitle="Music & Streetwear Store"
                  onClick={() => onOpenCaseStudy(1)}
                />
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-sm font-medium text-textPrimary">02</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-bgBase border border-borderHairline font-mono text-[11px] text-textSecondary">
                        2026
                      </span>
                    </div>
                  </div>

                  <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-textPrimary mb-3">
                    {t.p2Title}
                  </h3>
                  <p className="text-sm sm:text-base text-textSecondary leading-relaxed">
                    {t.p2Desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-borderHairline flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(1)}
                    className="group inline-flex items-center gap-3 text-sm font-semibold text-textPrimary cursor-pointer shrink-0"
                  >
                    <span className="w-10 h-10 rounded-full bg-textPrimary text-bgBase flex items-center justify-center transition-transform duration-200 group-hover:scale-105 group-hover:rotate-12">
                      <ArrowIcon direction="up-right" className="w-4 h-4 shrink-0" />
                    </span>
                    <span className="group-hover:underline">{t.viewCase}</span>
                  </button>
                  <span className="font-mono text-[11px] text-textMuted uppercase tracking-wider text-right">
                    E-COMMERCE • ART DIRECTION
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* CARD 03: CHEF CONSULTORÍA & PORTFOLIO */}
          <article className="stack-card sticky top-32 sm:top-36 bg-surface border border-borderHairline rounded-[24px] p-5 sm:p-8 lg:p-10 shadow-2xl shadow-black/80">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <ProjectBrowserPreview
                  imageSrc="./assets/aistudio/Servicios_y_Consultorias_835cca48.png"
                  imageAlt="Captura del sitio web Servicios y Consultorías — Lucian Ricco Chef Ejecutivo"
                  rightLabel="CHEF & CONSULTING"
                  fallbackTitle={t.p3Title}
                  fallbackSubtitle="Culinary Consulting & Portfolio"
                  onClick={() => onOpenCaseStudy(2)}
                />
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-sm font-medium text-textPrimary">03</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-bgBase border border-borderHairline font-mono text-[11px] text-textSecondary">
                        2026
                      </span>
                    </div>
                  </div>

                  <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-textPrimary mb-3">
                    {t.p3Title}
                  </h3>
                  <p className="text-sm sm:text-base text-textSecondary leading-relaxed">
                    {t.p3Desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-borderHairline flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(2)}
                    className="group inline-flex items-center gap-3 text-sm font-semibold text-textPrimary cursor-pointer shrink-0"
                  >
                    <span className="w-10 h-10 rounded-full bg-textPrimary text-bgBase flex items-center justify-center transition-transform duration-200 group-hover:scale-105 group-hover:rotate-12">
                      <ArrowIcon direction="up-right" className="w-4 h-4 shrink-0" />
                    </span>
                    <span className="group-hover:underline">{t.viewCase}</span>
                  </button>
                  <span className="font-mono text-[11px] text-textMuted uppercase tracking-wider text-right">
                    WEB SERVICIOS • CONSULTORÍA
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
