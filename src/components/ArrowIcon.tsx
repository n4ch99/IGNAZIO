interface ArrowIconProps {
  direction?: 'up-right' | 'right' | 'left';
  className?: string;
}

export function ArrowIcon({
  direction = 'up-right',
  className = 'w-[1em] h-[1em] inline-block shrink-0',
}: ArrowIconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {direction === 'up-right' && (
        <>
          <path d="M4.5 11.5L11.5 4.5" />
          <path d="M5.5 4.5H11.5V10.5" />
        </>
      )}
      {direction === 'right' && (
        <>
          <path d="M3 8H13" />
          <path d="M9 4L13 8L9 12" />
        </>
      )}
      {direction === 'left' && (
        <>
          <path d="M13 8H3" />
          <path d="M7 4L3 8L7 12" />
        </>
      )}
    </svg>
  );
}
