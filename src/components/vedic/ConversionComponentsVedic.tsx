import React from 'react';
import { Section, Text, Button, Row, Column } from '@react-email/components';
import { themeVedic } from './themeVedic';

export const UrgencySectionVedic = () => (
  <Section style={{ padding: '30px', textAlign: 'center', backgroundColor: '#FFF5F5', border: '1px dashed #E53E3E', borderRadius: '8px', margin: '40px 0' }}>
    <Text style={{ color: '#E53E3E', fontWeight: 'bold', fontSize: '18px', margin: '0 0 10px 0' }}>⏳ Limited Time Offer Ends Soon</Text>
    <Text style={{ margin: '0', fontSize: '15px' }}>Claim your discount before the planetary alignment shifts.</Text>
  </Section>
);

export const TrustSectionVedic = () => (
  <Section style={{ padding: '40px 0', textAlign: 'center' }}>
    <Text style={{ color: themeVedic.colors.primary, fontWeight: 'bold', fontSize: '20px', margin: '0 0 20px 0' }}>Trusted by Thousands Worldwide</Text>
    <Row>
      <Column style={{ width: '33%', textAlign: 'center' }}>
        <Text style={{ fontSize: '24px', margin: '0 0 10px 0' }}>🔒</Text>
        <Text style={{ fontSize: '13px', fontWeight: 'bold', margin: '0' }}>100% Secure</Text>
      </Column>
      <Column style={{ width: '33%', textAlign: 'center' }}>
        <Text style={{ fontSize: '24px', margin: '0 0 10px 0' }}>⭐</Text>
        <Text style={{ fontSize: '13px', fontWeight: 'bold', margin: '0' }}>Expert Astrologers</Text>
      </Column>
      <Column style={{ width: '33%', textAlign: 'center' }}>
        <Text style={{ fontSize: '24px', margin: '0 0 10px 0' }}>📜</Text>
        <Text style={{ fontSize: '13px', fontWeight: 'bold', margin: '0' }}>Ancient Vedic Wisdom</Text>
      </Column>
    </Row>
  </Section>
);

export const TestimonialsVedic = () => (
  <Section style={{ padding: '40px 30px', backgroundColor: '#FAF5FF', borderRadius: '12px', margin: '40px 0' }}>
    <Text style={{ color: themeVedic.colors.primary, fontWeight: 'bold', fontSize: '20px', textAlign: 'center', margin: '0 0 20px 0' }}>What Our Clients Say</Text>
    <Text style={{ fontStyle: 'italic', fontSize: '15px', color: '#4A5568', lineHeight: '1.6', margin: '0 0 10px 0' }}>
      "The precision of my Vedic reading was astonishing. It gave me the clarity I needed for my career."
    </Text>
    <Text style={{ fontWeight: 'bold', fontSize: '14px', color: themeVedic.colors.primary, margin: '0' }}>- Sarah M.</Text>
  </Section>
);

export const FinalCTAVedic = () => (
  <Section style={{ padding: '40px 30px', textAlign: 'center', borderTop: `1px solid ${themeVedic.colors.primary}` }}>
    <Text style={{ color: themeVedic.colors.primary, fontWeight: 'bold', fontSize: '22px', margin: '0 0 20px 0' }}>Ready to embrace your destiny?</Text>
    <Button href="https://www.astroved.com/" style={{ backgroundColor: themeVedic.colors.primary, color: '#FFFFFF', padding: '15px 30px', borderRadius: '4px', fontWeight: 'bold', textDecoration: 'none' }}>
      Start Your Journey Now
    </Button>
  </Section>
);
