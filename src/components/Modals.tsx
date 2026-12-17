import { useEffect, useState, type FormEvent } from 'react';
import { ALL_PROJECTS_ARCHIVE, I18N, STUDIO_EMAIL, type Lang } from '../data/portfolioData';
import { ArrowIcon } from './ArrowIcon';

interface CaseStudyModalProps {
  lang: Lang;
  projectId: number | null;
  onClose: () => void;
  onRequestSimilar: () => void;
}

export function CaseStudyModal({
  lang,
  projectId,
  onClose,
  onRequestSimilar,
}: CaseStudyModalProps) {
  if (projectId === null) return null;
  const project = ALL_PROJECTS_ARCHIVE.find((p) => p.id === projectId) || ALL_PROJECTS_ARCHIVE[0];
  const isEn = lang === 'en';
  const t = I18N[lang].modal;

  const title = isEn ? project.titleEn : project.titleEs;
  const desc = isEn ? project.descEn : project.descEs;
  const challenge = isEn ? project.challengeEn : project.challengeEs;
  const solution = isEn ? project.solutionEn : project.solutionEs;
  const deliverables = isEn ? project.deliverablesEn : project.deliverablesEs;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-2xl max-h-[88dvh] flex flex-col bg-surface border border-borderHairline rounded-[20px] sm:rounded-[24px] p-4 sm:p-8 shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
        <div className="flex items-center justify-between border-b border-borderHairline pb-3 sm:pb-4 shrink-0">
          <span className="font-mono text-[11px] sm:text-xs text-textMuted uppercase tracking-wider">
            {project.number} / {t.caseStudy} — {project.year}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-bgBase border border-borderHairline text-textSecondary hover:text-textPrimary flex items-center justify-center cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="overflow-y-auto flex-1 min-h-0 py-4 sm:py-5 space-y-4 sm:space-y-5 pr-0.5">
          {project.image && (
            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-borderHairline bg-bgBase">
              <img
                src={project.image}
                alt={title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.parentElement?.classList.add('hidden');
                }}
                className="w-full h-full object-cover object-top"
              />
            </div>
          )}

          <div>
            <h3 className="text-xl sm:text-3xl font-extrabold text-textPrimary tracking-tight">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-textSecondary mt-1.5 sm:mt-2 leading-relaxed">{desc}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="bg-bgBase border border-borderHairline rounded-xl p-3.5 sm:p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-textMuted mb-1.5">
                {t.challengeLabel}
              </p>
              <p className="text-xs sm:text-sm text-textSecondary leading-relaxed">{challenge}</p>
            </div>
            <div className="bg-bgBase border border-borderHairline rounded-xl p-3.5 sm:p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-textMuted mb-1.5">
                {t.solutionLabel}
              </p>
              <p className="text-xs sm:text-sm text-textSecondary leading-relaxed">{solution}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {deliverables.map((item) => (
              <span
                key={item}
                className="px-2.5 sm:px-3 py-1 rounded-full bg-bgBase border border-borderHairline font-mono text-[10px] sm:text-[11px] text-textSecondary"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-3 sm:pt-4 border-t border-borderHairline shrink-0">
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestSimilar();
            }}
            className="inline-flex items-center gap-2 bg-textPrimary text-bgBase font-semibold text-xs px-5 py-2.5 rounded-full hover:bg-white transition-colors cursor-pointer"
          >
            <span>{t.similarCta}</span>
            <ArrowIcon direction="up-right" className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface BriefModalProps {
  lang: Lang;
  isOpen: boolean;
  onClose: () => void;
}

export function BriefModal({ lang, isOpen, onClose }: BriefModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [reason, setReason] = useState('');
  const [summary, setSummary] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const t = I18N[lang].brief;

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setErrorMsg(null);
      setIsSubmitting(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedReason = reason.trim();
    const trimmedSummary = summary.trim();
    const isEmailContact = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);

    const endpoint =
      import.meta.env.VITE_CONTACT_ENDPOINT ||
      `https://formsubmit.co/ajax/${STUDIO_EMAIL}`;

    const payload: Record<string, string> = {
      name: trimmedName,
      contact: trimmedContact,
      reason: trimmedReason,
      message: trimmedSummary,
      _subject: `Nueva consulta web: ${trimmedReason} — ${trimmedName}`,
      _template: 'table',
      _captcha: 'false',
      _honey: honeypot,
    };

    if (isEmailContact) {
      payload._replyto = trimmedContact;
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || (data && (data.success === false || data.success === 'false'))) {
        throw new Error('Submission rejected');
      }

      setSubmitted(true);
      setName('');
      setContact('');
      setReason('');
      setSummary('');
    } catch {
      setErrorMsg(t.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-lg max-h-[88dvh] flex flex-col bg-surface border border-borderHairline rounded-[20px] sm:rounded-[24px] p-4 sm:p-8 shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
        <div className="flex items-center justify-between border-b border-borderHairline pb-3 sm:pb-4 shrink-0">
          <div className="flex items-center gap-2 font-mono text-xs text-textSecondary">
            <span className="w-2 h-2 rounded-full bg-sage" />
            <span>{t.badge}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-bgBase border border-borderHairline text-textSecondary hover:text-textPrimary flex items-center justify-center cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="overflow-y-auto flex-1 min-h-0 pt-4 sm:pt-6 pr-0.5">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <h3 className="text-2xl font-extrabold text-textPrimary tracking-tight">
                {t.heading}
              </h3>
              <p className="text-xs sm:text-sm text-textSecondary mt-1">{t.subtitle}</p>
            </div>

            <input
              type="text"
              name="_honey"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div>
                <label className="block font-mono text-[11px] text-textMuted uppercase mb-1.5">
                  {t.nameLabel}
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full bg-bgBase border border-borderHairline focus:border-textPrimary rounded-xl px-3.5 py-2.5 text-sm text-textPrimary outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-textMuted uppercase mb-1.5">
                  {t.contactLabel}
                </label>
                <input
                  type="text"
                  name="contact"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={t.contactPlaceholder}
                  className="w-full bg-bgBase border border-borderHairline focus:border-textPrimary rounded-xl px-3.5 py-2.5 text-sm text-textPrimary outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] text-textMuted uppercase mb-1.5">
                {t.reasonLabel}
              </label>
              <input
                type="text"
                name="reason"
                required
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder={t.reasonPlaceholder}
                className="w-full bg-bgBase border border-borderHairline focus:border-textPrimary rounded-xl px-3.5 py-2.5 text-sm text-textPrimary outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] text-textMuted uppercase mb-1.5">
                {t.summaryLabel}
              </label>
              <textarea
                name="message"
                rows={3}
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder={t.summaryPlaceholder}
                className="w-full bg-bgBase border border-borderHairline focus:border-textPrimary rounded-xl px-3.5 py-2.5 text-sm text-textPrimary outline-none transition-colors resize-none"
              />
            </div>

            {errorMsg && (
              <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-3.5 py-2.5">
                {errorMsg}
              </p>
            )}

            <div className="pt-1 space-y-2.5">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 bg-textPrimary hover:bg-white disabled:opacity-60 disabled:cursor-not-allowed text-bgBase font-semibold text-sm py-3.5 rounded-full transition-colors cursor-pointer"
              >
                <span>{isSubmitting ? t.submitting : t.submit}</span>
                {!isSubmitting && <ArrowIcon direction="up-right" className="w-4 h-4 shrink-0" />}
              </button>

              <a
                href="https://wa.me/5492622683705"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-bgBase hover:bg-surfaceHover border border-borderHairline hover:border-sage/50 text-textPrimary font-semibold text-sm py-3.5 rounded-full transition-colors"
              >
                <span>{t.whatsappCta}</span>
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-sage shrink-0" aria-hidden="true">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.88-9.88 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
                </svg>
              </a>
            </div>
          </form>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-sage/15 border border-sage/40 text-sage flex items-center justify-center mx-auto text-xl">
              ✓
            </div>
            <h4 className="text-xl font-bold text-textPrimary">{t.successTitle}</h4>
            <p className="text-sm text-textSecondary max-w-xs mx-auto">{t.successDesc}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 bg-bgBase border border-borderHairline text-textPrimary text-xs font-mono uppercase px-5 py-2.5 rounded-full hover:bg-surfaceHover cursor-pointer"
            >
              {t.successBtn}
            </button>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
