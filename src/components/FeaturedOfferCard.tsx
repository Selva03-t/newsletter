import React from 'react';
import { Section, Text, Button } from '@react-email/components';
import { themeClassic, globalStylesClassic } from './themeClassic';

interface FeaturedOfferCardProps {
  title: React.ReactNode;
  description: React.ReactNode;
  ctaText: string;
  ctaLink: string;
  discountBanner?: string;
}

export const FeaturedOfferCard: React.FC<FeaturedOfferCardProps> = ({ title, description, ctaText, ctaLink, discountBanner }) => {
  return (
    <Section style={{
      backgroundColor: themeClassic.colors.accentPrimary,
      border: `2px solid ${themeClassic.colors.accentSecondary}`,
      borderRadius: '8px',
      padding: '40px',
      textAlign: 'center',
      margin: '10px 0 40px 0',
      boxShadow: '0 15px 35px rgba(11, 22, 44, 0.2)',
    }}>
      <Text style={{
        color: themeClassic.colors.accentSecondary,
        fontWeight: 'bold',
        fontSize: '14px',
        letterSpacing: '3px',
        textTransform: 'uppercase',
        margin: '0 0 15px 0'
      }}>
        ✦ {discountBanner || 'Exclusive 50% Off'} ✦
      </Text>
      
      <Text style={{
        color: '#FFFFFF',
        fontFamily: themeClassic.typography.headingFontFamily,
        fontSize: '32px',
        fontWeight: 'bold',
        margin: '0 0 20px 0',
        lineHeight: '1.3'
      }}>
        {title}
      </Text>
      
      <Text style={{
        color: '#EBE5D9',
        fontSize: '18px',
        lineHeight: '1.6',
        margin: '0 0 30px 0'
      }}>
        {description}
      </Text>
      
      <Button href={ctaLink} style={{
        ...globalStylesClassic.button,
        backgroundColor: themeClassic.colors.accentSecondary,
        color: themeClassic.colors.accentPrimary,
        border: `1px solid ${themeClassic.colors.accentSecondary}`,
        fontSize: '18px',
        padding: '16px 32px'
      }}>
        {ctaText}
      </Button>
    </Section>
  );
};
