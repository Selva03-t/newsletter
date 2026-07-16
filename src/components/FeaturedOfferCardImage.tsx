import React from 'react';
import { Section, Text, Button } from '@react-email/components';
import { themeClassic, globalStylesClassic } from './themeClassic';

interface FeaturedOfferCardImageProps {
  title: React.ReactNode;
  description: React.ReactNode;
  ctaText: string;
  ctaLink: string;
  discountBanner?: string;
  imageUrl?: string;
}

export const FeaturedOfferCardImage: React.FC<FeaturedOfferCardImageProps> = ({ title, description, ctaText, ctaLink, discountBanner, imageUrl }) => {
  const bgImage = imageUrl || "/static/astrowheel.png";
  return (
    <Section style={{ margin: '10px 0 40px 0' }}>
      <Section style={{
        borderRadius: '8px',
        overflow: 'hidden',
        border: `2px solid ${themeClassic.colors.accentSecondary}`,
        boxShadow: '0 15px 35px rgba(11, 22, 44, 0.2)',
      }}>
        {/* ASTRO BACKGROUND IMAGE */}
        <div style={{
          backgroundImage: `url("${bgImage}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '50px 30px',
          textAlign: 'center'
        }}>
          {/* CONTENT OVERLAY */}
          <div style={{
            backgroundColor: 'rgba(11, 22, 44, 0.85)', // Deep Navy Overlay
            padding: '40px',
            borderRadius: '8px',
            border: `1px solid rgba(212, 175, 55, 0.3)`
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
              fontSize: '30px',
              fontWeight: 'bold',
              margin: '0 0 20px 0',
              lineHeight: '1.3'
            }}>
              {title}
            </Text>
            
            <Text style={{
              color: '#EBE5D9',
              fontSize: '16px',
              lineHeight: '1.7',
              margin: '0 0 30px 0'
            }}>
              {description}
            </Text>
            
            <Button href={ctaLink} style={{
              ...globalStylesClassic.button,
              backgroundColor: themeClassic.colors.accentSecondary,
              color: themeClassic.colors.accentPrimary,
              border: `1px solid ${themeClassic.colors.accentSecondary}`,
              fontSize: '16px',
              padding: '16px 32px'
            }}>
              {ctaText}
            </Button>
          </div>
        </div>
      </Section>
    </Section>
  );
};
