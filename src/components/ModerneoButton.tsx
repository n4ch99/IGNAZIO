import type { CSSProperties } from 'react';
import { ArrowIcon } from './ArrowIcon';

interface ModerneoButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
  innerClassName?: string;
  swipeFrom?: 'bottom' | 'top' | 'alternate';
  duration?: number;
  stagger?: number;
}

export function ModerneoButton({
  label,
  onClick,
  className = '',
  innerClassName = 'font-medium tracking-wide text-sm px-7 py-3.5',
  swipeFrom = 'bottom',
  duration = 360,
  stagger = 22,
}: ModerneoButtonProps) {
  const chars = Array.from(label);

  return (
    <button
      type="button"
      onClick={onClick}
      className={`moderneo-btn group cursor-pointer ${className}`}
    >
      <span className={`moderneo-btn-inner ${innerClassName}`}>
        <span className="moderneo-kinetic-label">
          <span
            className="moderneo-text-wrap"
            style={{ '--motion-duration': `${duration}ms` } as CSSProperties}
          >
            {chars.map((char, idx) => {
              const dir =
                swipeFrom === 'alternate' ? (idx % 2 === 0 ? 'bottom' : 'top') : swipeFrom;
              const displayChar = char === ' ' ? '\u00A0' : char;
              return (
                <span
                  key={`${label}-${idx}`}
                  className="moderneo-char"
                  data-from={dir}
                  style={{ '--char-delay': `${idx * stagger}ms` } as CSSProperties}
                >
                  {displayChar}
                  <span className="moderneo-char-clone" aria-hidden="true">
                    {displayChar}
                  </span>
                </span>
              );
            })}
          </span>
        </span>
        <span className="inline-flex items-center text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowIcon direction="up-right" className="w-4 h-4 shrink-0" />
        </span>
      </span>
    </button>
  );
}
