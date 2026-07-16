import React from 'react';
import { Section, Text, Button } from '@react-email/components';
import { themeClassic, globalStylesClassic } from './themeClassic';

export const FinalCTA: React.FC = () => {
  return (
    <Section style={{
      backgroundColor: themeClassic.colors.accentPrimary,
      padding: '50px 30px',
      textAlign: 'center',
      margin: '40px 0',
      borderTop: `4px solid ${themeClassic.colors.accentSecondary}`
    }}>
      <Text style={{
        color: '#FFFFFF',
        fontFamily: themeClassic.typography.headingFontFamily,
        fontSize: '28px',
        fontWeight: 'bold',
        margin: '0 0 30px 0',
        lineHeight: '1.4'
      }}>
        Ready To Discover What The Stars Have Planned?
      </Text>
      
      <Button href="https://www.astroved.com/" style={{
        ...globalStylesClassic.button,
        backgroundColor: themeClassic.colors.accentSecondary,
        color: themeClassic.colors.accentPrimary,
        border: `1px solid ${themeClassic.colors.accentSecondary}`,
        fontSize: '18px',
        padding: '16px 36px',
        boxShadow: '0 4px 15px rgba(212, 175, 55, 0.3)',
      }}>
        Get My Personalized Report
      </Button>
    </Section>
  );
};

