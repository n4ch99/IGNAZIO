import { useState } from 'react';
import { I18N, type Lang } from '../data/portfolioData';
import { IgnazioLogo } from './IgnazioLogo';
import { ModerneoButton } from './ModerneoButton';

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onNavigateSection: (hash: string) => void;
  onOpenBrief: () => void;
}

export function Navbar({
  lang,
  onChangeLang,
  onNavigateSection,
  onOpenBrief,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = I18N[lang].nav;

  const navItems = [
    { href: '#proyectos', label: t.projects },
    { href: '#servicios', label: t.services },
    { href: '#sobre-mi', label: t.about },
    { href: '#proceso', label: t.process },
    { href: '#faq', label: t.faq },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(href);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 lg:px-10 pt-4 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 lg:gap-4">
        {/* Left: Mobile/Tablet IGNAZIO Logo Pill + Desktop Language Switcher (ES | EN) */}
        <div className="pointer-events-auto flex items-center justify-start lg:w-48 shrink-0">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#top');
            }}
            aria-label="IGNAZIO"
            className="lg:hidden h-10 flex items-center bg-surface/85 backdrop-blur-md border border-borderHairline rounded-full px-3.5 shadow-lg shadow-black/30 text-textPrimary"
          >
            <IgnazioLogo
              className="h-[13px] w-auto text-textPrimary fill-current block"
              ariaHidden
            />
          </a>

          <div
            role="group"
            aria-label="Seleccionar idioma"
            className="hidden lg:flex h-10 items-center bg-surface/85 backdrop-blur-md border border-borderHairline rounded-full p-1 font-mono text-[11px] shadow-lg shadow-black/30"
          >
            <button
              type="button"
              onClick={() => onChangeLang('es')}
              className={`h-full px-2.5 rounded-full font-medium transition-colors cursor-pointer flex items-center ${
                lang === 'es'
                  ? 'bg-textPrimary text-bgBase'
                  : 'text-textMuted hover:text-textPrimary'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`h-full px-2.5 rounded-full font-medium transition-colors cursor-pointer flex items-center ${
                lang === 'en'
                  ? 'bg-textPrimary text-bgBase'
                  : 'text-textMuted hover:text-textPrimary'
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Center: Mobile/Tablet Language Switcher + Desktop Unified Pill */}
        <div className="pointer-events-auto flex items-center justify-center">
          <div
            role="group"
            aria-label="Seleccionar idioma"
            className="lg:hidden h-10 flex items-center bg-surface/85 backdrop-blur-md border border-borderHairline rounded-full p-1 font-mono text-[11px] shadow-lg shadow-black/30"
          >
            <button
              type="button"
              onClick={() => onChangeLang('es')}
              className={`h-full px-2.5 rounded-full font-medium transition-colors cursor-pointer flex items-center ${
                lang === 'es'
                  ? 'bg-textPrimary text-bgBase'
                  : 'text-textMuted hover:text-textPrimary'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`h-full px-2.5 rounded-full font-medium transition-colors cursor-pointer flex items-center ${
                lang === 'en'
                  ? 'bg-textPrimary text-bgBase'
                  : 'text-textMuted hover:text-textPrimary'
              }`}
            >
              EN
            </button>
          </div>

          <div className="hidden lg:flex h-10 items-center bg-surface/85 backdrop-blur-md border border-borderHairline rounded-full pl-4 pr-1.5 shadow-lg shadow-black/30">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#top');
              }}
              aria-label="IGNAZIO"
              className="flex items-center font-extrabold tracking-tight text-base text-textPrimary pr-4"
            >
              <IgnazioLogo
                className="h-[14px] w-auto text-textPrimary fill-current block"
                ariaHidden
              />
            </a>

            <span
              aria-hidden="true"
              className="inline-block w-[1px] h-4 bg-borderHairline mr-1.5"
            />

            <nav aria-label="Navegación principal" className="flex items-center gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium text-textSecondary hover:text-textPrimary hover:bg-surfaceHover transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Right: Mobile/Tablet Dropdown Menu Button + Desktop CTA Pill Button */}
        <div className="pointer-events-auto flex items-center justify-end lg:w-48 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobileNavDropdown"
            aria-label="Abrir menú de navegación"
            className="lg:hidden h-10 w-10 rounded-full bg-surface/85 backdrop-blur-md border border-borderHairline text-textPrimary hover:bg-surfaceHover flex items-center justify-center shadow-lg shadow-black/30 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 stroke-current"
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 stroke-current"
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>

          <ModerneoButton
            label={t.cta}
            onClick={onOpenBrief}
            className="hidden lg:inline-flex h-10 shrink-0"
            innerClassName="h-full font-medium tracking-wide text-xs px-6 whitespace-nowrap gap-2.5"
            swipeFrom="bottom"
            duration={360}
            stagger={22}
          />
        </div>
      </div>

      {/* Mobile & Tablet Dropdown Navigation Panel */}
      {mobileMenuOpen && (
        <div
          id="mobileNavDropdown"
          className="lg:hidden pointer-events-auto max-w-7xl mx-auto mt-2.5 bg-surface/95 backdrop-blur-xl border border-borderHairline rounded-[22px] p-4 shadow-2xl shadow-black/80"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="px-4 py-3 rounded-xl text-sm font-medium text-textSecondary hover:text-textPrimary hover:bg-surfaceHover transition-colors flex items-center justify-between"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="mt-3 pt-3 border-t border-borderHairline">
            <ModerneoButton
              label={t.cta}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBrief();
              }}
              className="w-full h-11"
              innerClassName="w-full h-full font-semibold tracking-wide text-xs px-5"
              swipeFrom="bottom"
              duration={360}
              stagger={22}
            />
          </div>
        </div>
      )}
    </header>
  );
}
