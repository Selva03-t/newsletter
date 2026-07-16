import React from 'react';
import { Section, Text } from '@react-email/components';
import { themeClassic } from './themeClassic';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      quote: "The career report helped me understand the right timing for changing jobs. Incredibly accurate.",
      author: "Priya M."
    },
    {
      quote: "The remedies were practical and easy to follow. I've seen a noticeable shift in my daily energy.",
      author: "Rahul S."
    }
  ];

  return (
    <Section style={{
      backgroundColor: themeClassic.colors.background,
      padding: '20px 0',
      margin: '20px 0'
    }}>
      {reviews.map((review, index) => (
        <Section key={index} style={{
          backgroundColor: '#FFFFFF',
          borderLeft: `4px solid ${themeClassic.colors.accentSecondary}`,
          padding: '25px',
          marginBottom: '20px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
        }}>
          <Text style={{
            color: themeClassic.colors.accentSecondary,
            fontSize: '20px',
            margin: '0 0 10px 0',
            letterSpacing: '2px'
          }}>
            ★★★★★
          </Text>
          <Text style={{
            color: themeClassic.colors.textPrimary,
            fontSize: '16px',
            lineHeight: '1.6',
            fontStyle: 'italic',
            margin: '0 0 15px 0'
          }}>
            "{review.quote}"
          </Text>
          <Text style={{
            color: themeClassic.colors.textSecondary,
            fontSize: '14px',
            fontWeight: 'bold',
            margin: '0'
          }}>
            — {review.author}
          </Text>
        </Section>
      ))}
    </Section>
  );
};
