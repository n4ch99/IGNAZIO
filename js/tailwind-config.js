tailwind.config = {
  theme: {
    extend: {
      colors: {
        bgBase: '#111113',
        surface: '#18181B',
        surfaceHover: '#222226',
        borderHairline: '#27272A',
        textPrimary: '#F4F4F5',
        textSecondary: '#A1A1AA',
        textMuted: '#71717A',
        sage: '#4ADE80',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Barlow Condensed"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        poppins: ['"Poppins"', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        tighter: '-0.03em',
      }
    }
  }
};
