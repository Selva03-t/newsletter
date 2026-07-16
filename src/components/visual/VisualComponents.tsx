import React from 'react';
import { Section, Text, Button, Row, Column } from '@react-email/components';

export const WelcomeSectionAstrology: React.FC = () => (
  <Section style={{ padding: '50px 30px 20px', textAlign: 'center' }}>
    <Text style={{ color: '#FACC15', fontFamily: "'Cinzel', serif", fontSize: '38px', margin: '0 0 20px 0', lineHeight: '1.3' }}>
      Welcome To Your Cosmic Journey
    </Text>
    <Text style={{ color: '#F8FAFC', fontSize: '16px', lineHeight: '1.8', margin: '0', fontWeight: '300' }}>
      You have taken the first step toward understanding your true path. The planets at your exact moment of birth hold the blueprint to your career, love, and spiritual growth. Let us decode it together.
    </Text>
  </Section>
);

export const TrustSectionAstrology: React.FC = () => {
  return (
    <Section style={{ margin: '40px 0', textAlign: 'center', padding: '0 30px' }}>
      <Text style={{ color: '#FACC15', fontFamily: "'Cinzel', serif", fontSize: '24px', margin: '0 0 20px 0' }}>
        Guided By Masters
      </Text>
      <Text style={{ color: '#CBD5E1', fontSize: '15px', lineHeight: '1.8', margin: '0', fontWeight: '300' }}>
        With over 20 years of experience, our Vedic Astrologers dive deep into ancient scriptures to bring you highly personalized, accurate insights that you cannot find in automated apps.
      </Text>
    </Section>
  );
};

export const FinalCTAAstrology: React.FC = () => (
  <Section style={{ padding: '50px 30px', textAlign: 'center', backgroundColor: 'rgba(234, 179, 8, 0.05)', borderTop: '1px solid rgba(234, 179, 8, 0.2)' }}>
    <Text style={{ color: '#F8FAFC', fontFamily: "'Cinzel', serif", fontSize: '28px', margin: '0 0 30px 0' }}>
      Ready To Unlock Your Blueprint?
    </Text>
    <Button href="https://www.astroved.com/" style={{ backgroundColor: '#FACC15', color: '#000000', fontFamily: "'Montserrat', sans-serif", fontWeight: '700', fontSize: '14px', padding: '16px 40px', borderRadius: '30px', textTransform: 'uppercase', letterSpacing: '1px', textDecoration: 'none', display: 'inline-block' }}>
      Start My Journey
    </Button>
  </Section>
);

interface FeaturedOfferCardProps {
  title: React.ReactNode;
  description: React.ReactNode;
  ctaText: string;
  ctaLink: string;
  imageUrl?: string;
}

export const FeaturedOfferCardAstrology: React.FC<FeaturedOfferCardProps> = ({ title, description, ctaText, ctaLink, imageUrl }) => {
  const bgImage = imageUrl || "/static/vedic_cosmic_bg.png";
  return (
    <Section style={{ margin: '40px 30px' }}>
      <Section style={{ 
        borderRadius: '16px', 
        overflow: 'hidden', 
        border: '1px solid rgba(234, 179, 8, 0.4)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      }}>
        {/* THIS SECTION USES AN ASTROLOGY BACKGROUND IMAGE */}
        <div style={{
          backgroundImage: `url("${bgImage}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '60px 40px',
          textAlign: 'center'
        }}>
          <div style={{
            backgroundColor: 'rgba(9, 16, 38, 0.7)',
            padding: '40px 30px',
            borderRadius: '12px',
            backdropFilter: 'blur(3px)'
          }}>
            <Text style={{ color: '#FACC15', fontFamily: "'Cinzel', serif", fontSize: '28px', margin: '0 0 20px 0', lineHeight: '1.3' }}>
              {title}
            </Text>
            <Text style={{ color: '#F8FAFC', fontSize: '15px', lineHeight: '1.8', margin: '0 0 35px 0', fontWeight: '300' }}>
              {description}
            </Text>
            <Button href={ctaLink} style={{ backgroundColor: 'transparent', color: '#FACC15', border: '2px solid #FACC15', fontFamily: "'Montserrat', sans-serif", fontWeight: '600', fontSize: '14px', padding: '14px 36px', borderRadius: '30px', textTransform: 'uppercase', letterSpacing: '1px', textDecoration: 'none', display: 'inline-block' }}>
              {ctaText}
            </Button>
          </div>
        </div>
      </Section>
    </Section>
  );
};

interface ServiceItem {
  title: string;
  description: string;
  link: string;
  icon: string;
}

interface ServiceGridProps {
  services: ServiceItem[];
}

export const ServiceGridAstrology: React.FC<ServiceGridProps> = ({ services }) => {
  return (
    <Section style={{ margin: '60px 30px', borderTop: '1px solid rgba(234, 179, 8, 0.2)', paddingTop: '40px' }}>
      <Text style={{ color: '#F8FAFC', fontFamily: "'Cinzel', serif", fontSize: '24px', margin: '0 0 40px 0', textAlign: 'center' }}>
        Explore Essential Reports
      </Text>
      {services.map((service, index) => (
        <Section key={index} style={{ marginBottom: '25px', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '25px' }}>
          <Row>
            <Column style={{ width: '60px', verticalAlign: 'middle', textAlign: 'center' }}>
              <Text style={{ fontSize: '32px', margin: '0' }}>{service.icon}</Text>
            </Column>
            <Column style={{ verticalAlign: 'middle', paddingLeft: '20px' }}>
              <Text style={{ color: '#FACC15', fontFamily: "'Cinzel', serif", fontSize: '20px', margin: '0 0 10px 0' }}>
                {service.title}
              </Text>
              <Text style={{ color: '#CBD5E1', fontSize: '14px', lineHeight: '1.6', margin: '0 0 15px 0', fontWeight: '300' }}>
                {service.description}
              </Text>
              <Button href={service.link} style={{ color: '#38BDF8', fontFamily: "'Montserrat', sans-serif", fontWeight: '600', fontSize: '12px', textDecoration: 'none', display: 'inline-block', textTransform: 'uppercase', letterSpacing: '2px' }}>
                View Details →
              </Button>
            </Column>
          </Row>
        </Section>
      ))}
    </Section>
  );
};

