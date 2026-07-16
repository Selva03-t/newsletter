export const themeModern = {
  colors: {
    background: '#F8FAFC',
    containerBg: '#FFFFFF',
    primary: '#1E1B4B', // Midnight Purple
    secondary: '#6366F1', // Vibrant Indigo
    accent: '#10B981', // Emerald Green (for success/buttons)
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    border: '#E2E8F0',
  },
  typography: {
    fontFamily: "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif",
  }
};

export const globalStylesModern = {
  heading: {
    fontFamily: themeModern.typography.fontFamily,
    fontSize: '32px',
    fontWeight: '800',
    color: themeModern.colors.primary,
    lineHeight: '1.2',
    margin: '0 0 20px 0',
    letterSpacing: '-0.5px'
  },
  text: {
    fontFamily: themeModern.typography.fontFamily,
    fontSize: '16px',
    lineHeight: '1.6',
    color: themeModern.colors.textSecondary,
    margin: '0 0 20px 0'
  },
  button: {
    fontFamily: themeModern.typography.fontFamily,
    fontWeight: '600',
    borderRadius: '12px',
    textAlign: 'center' as const,
    display: 'inline-block',
  }
};
