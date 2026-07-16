export const themeClassic = {
  colors: {
    background: '#EBE5D9', // Premium Ivory/Parchment
    containerBg: '#FFFFFF',
    textPrimary: '#0F172A',
    textSecondary: '#334155',
    accentPrimary: '#0B162C', // Very Deep Luxury Navy
    accentSecondary: '#D4AF37', // True Metallic Gold
    border: '#D1C7B3',
    borderStrong: '#B0A387',
  },
  typography: {
    fontFamily: '"Merriweather", "Georgia", serif',
    headingFontFamily: '"Merriweather", "Georgia", serif',
  },
  spacing: {
    padding: '40px',
    margin: '40px auto',
  },
  borderRadius: {
    base: '0px',
    lg: '4px',
    pill: '9999px',
  },
};

export const globalStylesClassic = {
  main: {
    backgroundColor: themeClassic.colors.background,
    fontFamily: themeClassic.typography.fontFamily,
    padding: '20px 0',
  },
  container: {
    backgroundColor: themeClassic.colors.containerBg,
    border: `1px solid ${themeClassic.colors.borderStrong}`,
    borderRadius: '12px',
    margin: themeClassic.spacing.margin,
    maxWidth: '680px',
    overflow: 'hidden',
    boxShadow: '0 20px 40px rgba(11, 22, 44, 0.1)',
  },
  text: {
    color: themeClassic.colors.textSecondary,
    fontSize: '17px',
    lineHeight: '1.8',
    margin: '0 0 20px 0',
  },
  heading: {
    color: themeClassic.colors.accentPrimary,
    fontFamily: themeClassic.typography.headingFontFamily,
    fontSize: '32px',
    fontWeight: '700',
    textAlign: 'center' as const,
    margin: '0 0 30px 0',
    lineHeight: '1.3',
  },
  button: {
    backgroundColor: themeClassic.colors.accentSecondary,
    color: themeClassic.colors.accentPrimary,
    padding: '14px 28px',
    fontWeight: 'bold',
    fontSize: '16px',
    borderRadius: '4px',
    textDecoration: 'none',
    display: 'inline-block',
    textAlign: 'center' as const,
    border: `1px solid ${themeClassic.colors.accentSecondary}`,
    boxShadow: '0 4px 10px rgba(212, 175, 55, 0.4)',
  }
};
