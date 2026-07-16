import React from 'react';
import { Section, Text } from '@react-email/components';
import { themeClassic } from './themeClassic';

export const UrgencySection: React.FC = () => {
  return (
    <Section style={{
      backgroundColor: '#FEF3C7', // Soft warning yellow/gold
      borderTop: `4px solid ${themeClassic.colors.accentSecondary}`,
      borderBottom: `4px solid ${themeClassic.colors.accentSecondary}`,
      padding: '30px',
      textAlign: 'center',
      margin: '40px 0'
    }}>
      <Text style={{
        color: '#B45309',
        fontSize: '14px',
        fontWeight: 'bold',
        letterSpacing: '3px',
        textTransform: 'uppercase',
        margin: '0 0 10px 0'
      }}>
        LIMITED TIME
      </Text>
      
      <Text style={{
        color: themeClassic.colors.accentPrimary,
        fontFamily: themeClassic.typography.headingFontFamily,
        fontSize: '28px',
        fontWeight: 'bold',
        margin: '0 0 10px 0'
      }}>
        Offer Ends In 3 Days
      </Text>
      
      <Text style={{
        color: themeClassic.colors.textSecondary,
        fontSize: '16px',
        margin: '0',
        fontStyle: 'italic'
      }}>
        Exclusive pricing strictly reserved for returning members.
      </Text>
    </Section>
  );
};
