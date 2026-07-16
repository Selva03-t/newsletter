export const themeMinimal = {
  colors: {
    background: '#FFFFFF',
    containerBg: '#FFFFFF',
    primary: '#111827', // Almost Black
    textPrimary: '#1F2937', // Charcoal
    textSecondary: '#6B7280', // Stone Gray
    border: '#E5E7EB', // Very light gray
  },
  typography: {
    headingFontFamily: "'Playfair Display', 'Times New Roman', serif",
    bodyFontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  }
};

export const globalStylesMinimal = {
  heading: {
    fontFamily: themeMinimal.typography.headingFontFamily,
    fontSize: '36px',
    fontWeight: 'normal',
    color: themeMinimal.colors.primary,
    lineHeight: '1.2',
    margin: '0 0 30px 0',
    textAlign: 'left' as const,
    letterSpacing: '-0.5px'
  },
  text: {
    fontFamily: themeMinimal.typography.bodyFontFamily,
    fontSize: '15px',
    lineHeight: '1.8',
    color: themeMinimal.colors.textPrimary,
    margin: '0 0 25px 0',
    textAlign: 'left' as const,
    fontWeight: '300'
  },
  button: {
    fontFamily: themeMinimal.typography.bodyFontFamily,
    fontWeight: '500',
    textAlign: 'center' as const,
    display: 'inline-block',
    textTransform: 'uppercase' as const,
    letterSpacing: '2px'
  }
};
