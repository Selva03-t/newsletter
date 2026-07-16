export const themeVedic = {
  colors: {
    background: '#FDFBF7', // warm parchment
    containerBg: '#FFFBEB', // deep parchment
    primary: '#7F1D1D', // Deep Maroon/Crimson
    secondary: '#D97706', // Marigold / Saffron
    accent: '#B45309', // Dark Saffron
    textPrimary: '#451A03', // Deep Brown
    textSecondary: '#78350F', // Muted Brown
    border: '#FDE68A', // Gold/Saffron border
  },
  typography: {
    fontFamily: "'Georgia', 'Times New Roman', serif",
  }
};

export const globalStylesVedic = {
  heading: {
    fontFamily: themeVedic.typography.fontFamily,
    fontSize: '30px',
    fontWeight: 'normal',
    color: themeVedic.colors.primary,
    lineHeight: '1.4',
    margin: '0 0 20px 0',
    textAlign: 'center' as const,
  },
  text: {
    fontFamily: themeVedic.typography.fontFamily,
    fontSize: '17px',
    lineHeight: '1.7',
    color: themeVedic.colors.textPrimary,
    margin: '0 0 20px 0',
    textAlign: 'center' as const,
  },
  button: {
    fontFamily: themeVedic.typography.fontFamily,
    fontWeight: 'bold',
    borderRadius: '4px',
    textAlign: 'center' as const,
    display: 'inline-block',
    textTransform: 'uppercase' as const,
    letterSpacing: '1px'
  }
};
