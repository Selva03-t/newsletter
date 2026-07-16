import React from 'react';
import { Section, Text } from '@react-email/components';
import { themeClassic } from './themeClassic';

export const TrustSection: React.FC = () => {
  const trustPoints = [
    "Personalized Birth Chart Analysis",
    "Experienced Vedic Astrologers",
    "Practical Remedies Included",
    "Trusted by Customers Worldwide"
  ];

  return (
    <Section style={{
      backgroundColor: '#FFFFFF',
      border: `1px solid ${themeClassic.colors.borderStrong}`,
      padding: '40px',
      margin: '40px 0',
      textAlign: 'center'
    }}>
      <Text style={{
        color: themeClassic.colors.accentPrimary,
        fontFamily: themeClassic.typography.headingFontFamily,
        fontSize: '24px',
        fontWeight: 'bold',
        margin: '0 0 25px 0'
      }}>
        Why Thousands Trust AstroVed
      </Text>
      
      {trustPoints.map((point, index) => (
        <Text key={index} style={{
          color: themeClassic.colors.textSecondary,
          fontSize: '16px',
          margin: '0 0 15px 0',
          fontWeight: 'bold'
        }}>
          <span style={{ color: themeClassic.colors.accentSecondary, marginRight: '10px' }}>★</span>
          {point}
        </Text>
      ))}
    </Section>
  );
};
