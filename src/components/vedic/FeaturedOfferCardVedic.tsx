import React from 'react';
import { Section, Text, Button } from '@react-email/components';
import { themeVedic, globalStylesVedic } from './themeVedic';

interface FeaturedOfferCardProps {
  title: React.ReactNode;
  description: React.ReactNode;
  ctaText: string;
  ctaLink: string;
  discountBanner?: string;
}

export const FeaturedOfferCardVedic: React.FC<FeaturedOfferCardProps> = ({ title, description, ctaText, ctaLink, discountBanner }) => {
  return (
    <Section style={{
      backgroundColor: themeVedic.colors.containerBg,
      border: `2px solid ${themeVedic.colors.primary}`,
      padding: '40px',
      textAlign: 'center',
      margin: '10px 0 40px 0',
    }}>
      <Text style={{
        color: themeVedic.colors.accent,
        fontWeight: 'bold',
        fontSize: '14px',
        letterSpacing: '3px',
        textTransform: 'uppercase',
        margin: '0 0 15px 0'
      }}>
        ✧ {discountBanner || 'Exclusive 50% Off'} ✧
      </Text>
      
      <Text style={{
        color: themeVedic.colors.primary,
        fontFamily: themeVedic.typography.fontFamily,
        fontSize: '30px',
        margin: '0 0 20px 0',
        lineHeight: '1.4'
      }}>
        {title}
      </Text>
      
      <Text style={{
        color: themeVedic.colors.textPrimary,
        fontSize: '17px',
        lineHeight: '1.7',
        margin: '0 0 30px 0'
      }}>
        {description}
      </Text>
      
      <Button href={ctaLink} style={{
        ...globalStylesVedic.button,
        backgroundColor: themeVedic.colors.primary,
        color: '#FFFFFF',
        fontSize: '16px',
        padding: '16px 36px',
        border: `1px solid ${themeVedic.colors.secondary}`
      }}>
        {ctaText}
      </Button>
    </Section>
  );
};
