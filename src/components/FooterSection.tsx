import { useRef, useState } from 'react';
import { I18N, STUDIO_EMAIL, type Lang } from '../data/portfolioData';
import { ArrowIcon } from './ArrowIcon';
import { IgnazioLogo } from './IgnazioLogo';
import { CtaNodeGridCanvas } from './InteractiveCanvases';
import { ModerneoButton } from './ModerneoButton';

interface CtaAndFooterBlockProps {
  lang: Lang;
  onOpenBrief: () => void;
  onNavigateSection?: (hash: string) => void;
}

export function CtaCard({
  lang,
  onOpenBrief,
}: {
  lang: Lang;
  onOpenBrief: () => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [copied, setCopied] = useState(false);
  const t = I18N[lang].cta;

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(STUDIO_EMAIL);
      } else {
        const el = document.createElement('textarea');
        el.value = STUDIO_EMAIL;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
    } catch {
      // Ignore clipboard permission errors
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div
      id="finalCtaCard"
      ref={cardRef}
      className="relative rounded-[24px] bg-[#141417] border border-borderHairline p-8 sm:p-14 lg:p-20 overflow-hidden text-center isolate"
    >
      <CtaNodeGridCanvas cardRef={cardRef} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(17,17,19,0.72)_100%)]"
      />

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-bgBase/90 border border-borderHairline font-mono text-[11px] uppercase tracking-wider text-textSecondary mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sage opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-sage" />
          </span>
          <span>{t.badge}</span>
        </div>

        <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-textPrimary leading-[1.0] mb-5">
          {t.heading}
        </h2>

        <p className="text-sm sm:text-lg text-textSecondary max-w-xl leading-relaxed mb-9">
          {t.subtitle}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <ModerneoButton
            label={t.primary}
            onClick={onOpenBrief}
            swipeFrom="alternate"
            duration={380}
            stagger={24}
          />

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2.5 bg-textPrimary hover:bg-white text-bgBase font-semibold font-mono text-xs sm:text-sm px-7 py-4 rounded-full transition-all duration-200 shadow-lg shadow-black/40 cursor-pointer"
          >
            <span>{copied ? '✓' : '⧉'}</span>
            <span>{copied ? t.copied : STUDIO_EMAIL}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function FooterColumnsAndSignature({
  lang,
  onNavigateSection,
}: {
  lang: Lang;
  onNavigateSection?: (hash: string) => void;
}) {
  const t = I18N[lang].footer;

  const links = [
    { href: '#proyectos', label: t.navProjects },
    { href: '#servicios', label: t.navServices },
    { href: '#sobre-mi', label: t.navAbout },
    { href: '#proceso', label: t.navProcess },
    { href: '#faq', label: t.navFaq },
  ];

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-14 border-b border-borderHairline text-sm">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-textMuted mb-4">
            {t.navTitle}
          </p>
          <ul className="space-y-2.5 text-textSecondary">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    if (onNavigateSection) {
                      e.preventDefault();
                      onNavigateSection(l.href);
                    }
                  }}
                  className="hover:text-textPrimary transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-textMuted mb-4">
            {t.connectTitle}
          </p>
          <ul className="space-y-2.5 text-textSecondary">
            <li>
              <a
                href="https://www.instagram.com/iq.studioweb?lqvp=c2dhYWxkNXM4OHZj&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-textPrimary transition-colors"
              >
                <span>Instagram</span>
                <ArrowIcon direction="up-right" className="w-3.5 h-3.5 shrink-0" />
              </a>
            </li>
            <li>
              <span aria-disabled="true" className="select-none cursor-default">
                LinkedIn
              </span>
            </li>
            <li>
              <a
                href="https://wa.me/5492622683705"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-textPrimary transition-colors"
              >
                <span>{t.whatsapp}</span>
                <ArrowIcon direction="up-right" className="w-3.5 h-3.5 shrink-0" />
              </a>
            </li>
          </ul>
        </div>

        <div className="sm:text-right flex flex-col justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-textMuted mb-4">
              {t.locTitle}
            </p>
            <p className="text-textPrimary font-medium">Mendoza, Argentina</p>
            <p className="text-textSecondary text-xs mt-1">{t.locSub}</p>
          </div>
          <p className="font-mono text-xs text-textMuted mt-6 sm:mt-0">
            © 2026 IgnacioCreativeStudio
          </p>
        </div>
      </div>

      {/* Oversized Full Brand Signature */}
      <div className="pt-10 pb-2 select-none">
        <div className="flex items-start justify-center gap-2 sm:gap-4 w-full text-[#FF2E2E]">
          <IgnazioLogo
            className="w-full max-w-[1160px] h-auto fill-current"
            ariaLabel="IGNAZIO"
          />
          <span className="font-extrabold text-2xl sm:text-4xl lg:text-5xl leading-none mt-1 sm:mt-2">
            ®
          </span>
        </div>
      </div>
    </>
  );
}

export function FooterSection({ lang, onOpenBrief }: CtaAndFooterBlockProps) {
  return (
    <footer className="pt-20 sm:pt-28 pb-8 px-4 sm:px-6 lg:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <CtaCard lang={lang} onOpenBrief={onOpenBrief} />
        <FooterColumnsAndSignature lang={lang} />
      </div>
    </footer>
  );
}
