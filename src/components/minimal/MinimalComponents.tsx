import React from 'react';
import { Section, Text, Button, Row, Column } from '@react-email/components';
import { themeMinimal, globalStylesMinimal } from './themeMinimal';

export const UrgencySectionMinimal: React.FC = () => (
  <Section style={{ borderTop: `1px solid ${themeMinimal.colors.border}`, borderBottom: `1px solid ${themeMinimal.colors.border}`, padding: '40px 0', margin: '60px 0' }}>
    <Text style={{ color: themeMinimal.colors.textSecondary, fontSize: '11px', fontWeight: '500', letterSpacing: '4px', textTransform: 'uppercase', margin: '0 0 15px 0' }}>
      Limited Time
    </Text>
    <Text style={{ color: themeMinimal.colors.primary, fontFamily: themeMinimal.typography.headingFontFamily, fontSize: '28px', margin: '0 0 15px 0' }}>
      Offer Ends In 3 Days
    </Text>
    <Text style={{ color: themeMinimal.colors.textSecondary, fontSize: '14px', margin: '0', fontWeight: '300' }}>
      Exclusive pricing strictly reserved for returning members.
    </Text>
  </Section>
);

export const TrustSectionMinimal: React.FC = () => {
  const trustPoints = [
    "Personalized Birth Chart Analysis",
    "Experienced Vedic Astrologers",
    "Practical Remedies Included",
    "Trusted by Customers Worldwide"
  ];
  return (
    <Section style={{ margin: '60px 0' }}>
      <Text style={{ color: themeMinimal.colors.primary, fontFamily: themeMinimal.typography.headingFontFamily, fontSize: '24px', margin: '0 0 30px 0' }}>
        Why Thousands Trust AstroVed
      </Text>
      {trustPoints.map((point, index) => (
        <Text key={index} style={{ color: themeMinimal.colors.textPrimary, fontSize: '15px', margin: '0 0 20px 0', fontWeight: '300', borderBottom: `1px solid ${themeMinimal.colors.border}`, paddingBottom: '15px' }}>
          {point}
        </Text>
      ))}
    </Section>
  );
};

export const TestimonialsMinimal: React.FC = () => {
  const reviews = [
    { quote: "The career report helped me understand the right timing for changing jobs.", author: "Priya M." },
    { quote: "The remedies were practical and easy to follow. I've seen a noticeable shift.", author: "Rahul S." }
  ];
  return (
    <Section style={{ margin: '60px 0' }}>
      {reviews.map((review, index) => (
        <Section key={index} style={{ marginBottom: '40px' }}>
          <Text style={{ color: themeMinimal.colors.textPrimary, fontFamily: themeMinimal.typography.headingFontFamily, fontSize: '20px', lineHeight: '1.6', fontStyle: 'italic', margin: '0 0 20px 0' }}>
            "{review.quote}"
          </Text>
          <Text style={{ color: themeMinimal.colors.textSecondary, fontSize: '12px', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '2px', margin: '0' }}>
            — {review.author}
          </Text>
        </Section>
      ))}
    </Section>
  );
};

export const FinalCTAMinimal: React.FC = () => (
  <Section style={{ padding: '60px 0', margin: '60px 0', borderTop: `1px solid ${themeMinimal.colors.border}` }}>
    <Text style={{ color: themeMinimal.colors.primary, fontFamily: themeMinimal.typography.headingFontFamily, fontSize: '32px', margin: '0 0 40px 0', lineHeight: '1.2' }}>
      Ready To Discover What The Stars Have Planned?
    </Text>
    <Button href="https://www.astroved.com/" style={{ ...globalStylesMinimal.button, backgroundColor: themeMinimal.colors.primary, color: '#FFFFFF', fontSize: '13px', padding: '18px 40px', letterSpacing: '3px' }}>
      Get My Personalized Report
    </Button>
  </Section>
);

interface FeaturedOfferCardProps {
  title: React.ReactNode;
  description: React.ReactNode;
  ctaText: string;
  ctaLink: string;
  discountBanner?: string;
}

export const FeaturedOfferCardMinimal: React.FC<FeaturedOfferCardProps> = ({ title, description, ctaText, ctaLink, discountBanner }) => {
  return (
    <Section style={{ margin: '40px 0 80px 0' }}>
      <Text style={{ color: themeMinimal.colors.textSecondary, fontWeight: '500', fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', margin: '0 0 25px 0' }}>
        {discountBanner || 'Exclusive 50% Off'}
      </Text>
      <Text style={{ color: themeMinimal.colors.primary, fontFamily: themeMinimal.typography.headingFontFamily, fontSize: '42px', margin: '0 0 30px 0', lineHeight: '1.1' }}>
        {title}
      </Text>
      <Text style={{ color: themeMinimal.colors.textPrimary, fontSize: '16px', lineHeight: '1.8', fontWeight: '300', margin: '0 0 40px 0' }}>
        {description}
      </Text>
      <Button href={ctaLink} style={{ ...globalStylesMinimal.button, backgroundColor: 'transparent', color: themeMinimal.colors.primary, fontSize: '13px', padding: '16px 0', borderBottom: `2px solid ${themeMinimal.colors.primary}`, borderRadius: '0' }}>
        {ctaText}
      </Button>
    </Section>
  );
};

interface ServiceItem {
  title: string;
  description: string;
  link: string;
  iconText: string;
}

interface ServiceGridProps {
  services: ServiceItem[];
}

export const ServiceGridMinimal: React.FC<ServiceGridProps> = ({ services }) => {
  return (
    <Section style={{ margin: '80px 0' }}>
      <Text style={{ color: themeMinimal.colors.primary, fontFamily: themeMinimal.typography.headingFontFamily, fontSize: '28px', margin: '0 0 40px 0' }}>
        Explore Other Cosmic Paths
      </Text>
      {services.map((service, index) => (
        <Section key={index} style={{ marginBottom: '40px' }}>
          <Row>
            <Column style={{ width: '40px', verticalAlign: 'top' }}>
              <Text style={{ fontSize: '24px', margin: '0' }}>{service.iconText}</Text>
            </Column>
            <Column style={{ verticalAlign: 'top', paddingLeft: '20px' }}>
              <Text style={{ color: themeMinimal.colors.primary, fontFamily: themeMinimal.typography.headingFontFamily, fontSize: '22px', margin: '0 0 15px 0' }}>
                {service.title}
              </Text>
              <Text style={{ color: themeMinimal.colors.textPrimary, fontSize: '15px', lineHeight: '1.8', fontWeight: '300', margin: '0 0 20px 0' }}>
                {service.description}
              </Text>
              <Button href={service.link} style={{ backgroundColor: 'transparent', color: themeMinimal.colors.textSecondary, fontWeight: '500', fontSize: '11px', textDecoration: 'none', display: 'inline-block', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: `1px solid ${themeMinimal.colors.textSecondary}`, paddingBottom: '4px' }}>
                Explore
              </Button>
            </Column>
          </Row>
        </Section>
      ))}
    </Section>
  );
};

