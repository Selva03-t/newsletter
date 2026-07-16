export const themeVisual = {
  colors: {
    background: '#040714', // Deepest Cosmic Blue
    containerBg: '#091026', // Slightly lighter cosmic blue
    primary: '#EAB308', // Glowing Gold
    secondary: '#38BDF8', // Starlight Cyan
    textPrimary: '#F8FAFC',
    textSecondary: '#94A3B8',
    border: '#1E293B',
  },
  typography: {
    headingFontFamily: "'Cinzel', 'Times New Roman', serif", // Cinematic Serif
    bodyFontFamily: "'Lato', 'Inter', sans-serif",
  }
};

export const globalStylesVisual = {
  heading: {
    fontFamily: themeVisual.typography.headingFontFamily,
    fontSize: '34px',
    fontWeight: 'normal',
    color: themeVisual.colors.primary,
    lineHeight: '1.2',
    margin: '0 0 20px 0',
    textAlign: 'center' as const,
  },
  text: {
    fontFamily: themeVisual.typography.bodyFontFamily,
    fontSize: '16px',
    lineHeight: '1.7',
    color: themeVisual.colors.textSecondary,
    margin: '0 0 20px 0',
    textAlign: 'center' as const,
  },
  button: {
    fontFamily: themeVisual.typography.bodyFontFamily,
    fontWeight: '700',
    borderRadius: '30px', // Pill shape
    textAlign: 'center' as const,
    display: 'inline-block',
    textTransform: 'uppercase' as const,
    letterSpacing: '1px'
  }
};
