import { useCallback, useEffect, useState } from 'react';
import { AllProjectsArchive } from './components/AllProjectsArchive';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { FluidCursorCanvas } from './components/InteractiveCanvases';
import { BriefModal, CaseStudyModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProcessAndFaqSection } from './components/ProcessAndFaqSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesAndStatsSection } from './components/ServicesAndStatsSection';
import { TestimonialsAndAboutSection } from './components/TestimonialsAndAboutSection';
import type { Lang } from './data/portfolioData';

export default function App() {
  const [lang, setLang] = useState<Lang>('es');
  const [isArchiveView, setIsArchiveView] = useState<boolean>(
    () => typeof window !== 'undefined' && window.location.hash === '#todos-los-proyectos'
  );
  const [activeCaseId, setActiveCaseId] = useState<number | null>(null);
  const [isBriefOpen, setIsBriefOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const syncHash = () => {
      setIsArchiveView(window.location.hash === '#todos-los-proyectos');
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCaseId(null);
        setIsBriefOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const safeUpdateHash = (hash: string) => {
    try {
      if (window.location.hash !== hash) {
        window.location.hash = hash;
      }
    } catch {
      // Ignore hash restrictions
    }
  };

  const openArchive = useCallback(() => {
    setIsArchiveView(true);
    safeUpdateHash('#todos-los-proyectos');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToSection = useCallback((hash = '#top') => {
    setIsArchiveView(false);
    safeUpdateHash(hash);

    setTimeout(() => {
      if (hash && hash !== '#top') {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 30);
  }, []);

  return (
    <div className="min-h-screen bg-bgBase text-textPrimary">
      <FluidCursorCanvas lang={lang} />

      <Navbar
        lang={lang}
        onChangeLang={setLang}
        onNavigateSection={navigateToSection}
        onOpenBrief={() => setIsBriefOpen(true)}
      />

      {isArchiveView ? (
        <AllProjectsArchive
          lang={lang}
          onBackHome={navigateToSection}
          onOpenCaseStudy={(id) => setActiveCaseId(id)}
          onOpenBrief={() => setIsBriefOpen(true)}
        />
      ) : (
        <>
          <HeroSection lang={lang} onOpenBrief={() => setIsBriefOpen(true)} />
          <ProjectsSection
            lang={lang}
            onOpenCaseStudy={(id) => setActiveCaseId(id)}
            onOpenAllProjects={openArchive}
          />
          <ServicesAndStatsSection
            lang={lang}
            onOpenBrief={() => setIsBriefOpen(true)}
          />
          <TestimonialsAndAboutSection lang={lang} />
          <ProcessAndFaqSection lang={lang} />
          <FooterSection lang={lang} onOpenBrief={() => setIsBriefOpen(true)} />
        </>
      )}

      <CaseStudyModal
        lang={lang}
        projectId={activeCaseId}
        onClose={() => setActiveCaseId(null)}
        onRequestSimilar={() => setIsBriefOpen(true)}
      />

      <BriefModal
        lang={lang}
        isOpen={isBriefOpen}
        onClose={() => setIsBriefOpen(false)}
      />
    </div>
  );
}
