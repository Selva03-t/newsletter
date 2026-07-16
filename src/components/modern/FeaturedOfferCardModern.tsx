import React from 'react';
import { Section, Text, Button } from '@react-email/components';
import { themeModern, globalStylesModern } from './themeModern';

interface FeaturedOfferCardProps {
  title: React.ReactNode;
  description: React.ReactNode;
  ctaText: string;
  ctaLink: string;
  discountBanner?: string;
}

export const FeaturedOfferCardModern: React.FC<FeaturedOfferCardProps> = ({ title, description, ctaText, ctaLink, discountBanner }) => {
  return (
    <Section style={{
      backgroundImage: 'url("/static/astrowheel.png")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      borderRadius: '16px',
      margin: '10px 0 40px 0',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      overflow: 'hidden'
    }}>
      <div style={{
        backgroundColor: 'rgba(30, 41, 59, 0.85)', // Dark modern overlay (slate-800)
        padding: '40px',
        textAlign: 'center',
      }}>
      <Text style={{
        color: themeModern.colors.accent,
        fontWeight: '800',
        fontSize: '13px',
        letterSpacing: '2px',
        textTransform: 'uppercase',
        margin: '0 0 15px 0'
      }}>
        {discountBanner || 'Exclusive 50% Off'}
      </Text>
      
      <Text style={{
        color: '#FFFFFF',
        fontFamily: themeModern.typography.fontFamily,
        fontSize: '28px',
        fontWeight: '800',
        margin: '0 0 20px 0',
        lineHeight: '1.3'
      }}>
        {title}
      </Text>
      
      <Text style={{
        color: '#CBD5E1',
        fontSize: '16px',
        lineHeight: '1.6',
        margin: '0 0 30px 0'
      }}>
        {description}
      </Text>
      
      <Button href={ctaLink} style={{
        ...globalStylesModern.button,
        backgroundColor: themeModern.colors.secondary,
        color: '#FFFFFF',
        fontSize: '16px',
        padding: '16px 32px'
      }}>
        {ctaText}
      </Button>
      </div>
    </Section>
  );
};
