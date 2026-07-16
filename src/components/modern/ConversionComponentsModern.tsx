import React from 'react';
import { Section, Text, Button, Row, Column } from '@react-email/components';
import { themeModern, globalStylesModern } from './themeModern';

export const UrgencySectionModern: React.FC = () => (
  <Section style={{
    backgroundColor: '#EEF2FF', // Soft Indigo
    borderRadius: '12px',
    padding: '25px',
    textAlign: 'center',
    margin: '40px 0'
  }}>
    <Text style={{ color: themeModern.colors.secondary, fontSize: '14px', fontWeight: '800', letterSpacing: '2px', textTransform: 'uppercase', margin: '0 0 10px 0' }}>
      ⚡ LIMITED TIME
    </Text>
    <Text style={{ color: themeModern.colors.primary, fontFamily: themeModern.typography.fontFamily, fontSize: '24px', fontWeight: '800', margin: '0 0 10px 0' }}>
      Offer Ends In 3 Days
    </Text>
    <Text style={{ color: themeModern.colors.textSecondary, fontSize: '15px', margin: '0' }}>
      Exclusive pricing strictly reserved for returning members.
    </Text>
  </Section>
);

export const TrustSectionModern: React.FC = () => {
  const trustPoints = [
    "Personalized Birth Chart Analysis",
    "Experienced Vedic Astrologers",
    "Practical Remedies Included",
    "Trusted by Customers Worldwide"
  ];
  return (
    <Section style={{ backgroundColor: '#FFFFFF', border: `1px solid ${themeModern.colors.border}`, borderRadius: '12px', padding: '35px', margin: '40px 0', textAlign: 'center' }}>
      <Text style={{ color: themeModern.colors.primary, fontFamily: themeModern.typography.fontFamily, fontSize: '22px', fontWeight: '800', margin: '0 0 25px 0' }}>
        Why Thousands Trust AstroVed
      </Text>
      {trustPoints.map((point, index) => (
        <Text key={index} style={{ color: themeModern.colors.textSecondary, fontSize: '15px', margin: '0 0 15px 0', fontWeight: '600' }}>
          <span style={{ color: themeModern.colors.accent, marginRight: '10px' }}>✓</span> {point}
        </Text>
      ))}
    </Section>
  );
};

export const TestimonialsModern: React.FC = () => {
  const reviews = [
    { quote: "The career report helped me understand the right timing for changing jobs.", author: "Priya M." },
    { quote: "The remedies were practical and easy to follow. I've seen a noticeable shift.", author: "Rahul S." }
  ];
  return (
    <Section style={{ padding: '20px 0', margin: '20px 0' }}>
      {reviews.map((review, index) => (
        <Section key={index} style={{ backgroundColor: '#F8FAFC', borderRadius: '12px', padding: '25px', marginBottom: '20px' }}>
          <Text style={{ color: '#F59E0B', fontSize: '16px', margin: '0 0 10px 0', letterSpacing: '2px' }}>★★★★★</Text>
          <Text style={{ color: themeModern.colors.textPrimary, fontSize: '15px', lineHeight: '1.6', margin: '0 0 15px 0' }}>"{review.quote}"</Text>
          <Text style={{ color: themeModern.colors.secondary, fontSize: '14px', fontWeight: '800', margin: '0' }}>— {review.author}</Text>
        </Section>
      ))}
    </Section>
  );
};

export const FinalCTAModern: React.FC = () => (
  <Section style={{ backgroundColor: themeModern.colors.primary, borderRadius: '16px', padding: '40px 30px', textAlign: 'center', margin: '40px 0' }}>
    <Text style={{ color: '#FFFFFF', fontFamily: themeModern.typography.fontFamily, fontSize: '26px', fontWeight: '800', margin: '0 0 25px 0', lineHeight: '1.3' }}>
      Ready To Discover What The Stars Have Planned?
    </Text>
    <Button href="https://www.astroved.com/" style={{ ...globalStylesModern.button, backgroundColor: themeModern.colors.secondary, color: '#FFFFFF', fontSize: '16px', padding: '16px 32px' }}>
      Get My Personalized Report
    </Button>
  </Section>
);

