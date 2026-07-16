import React from 'react';
import { Section, Text, Row, Column, Button, Img } from '@react-email/components';
import { themeClassic } from './themeClassic';

interface ServiceItem {
  title: string;
  description: string;
  link: string;
  iconText: string;
}

interface ServiceGridProps {
  services: ServiceItem[];
}

export const ServiceGrid: React.FC<ServiceGridProps> = ({ services }) => {
  return (
    <Section style={{ margin: '40px 0' }}>
      <Text style={{
        color: themeClassic.colors.accentPrimary,
        fontFamily: themeClassic.typography.headingFontFamily,
        fontSize: '28px',
        textAlign: 'center',
        borderBottom: `2px solid ${themeClassic.colors.accentSecondary}`,
        paddingBottom: '20px',
        marginBottom: '40px',
        fontWeight: 'bold'
      }}>
        Popular Cosmic Reports
      </Text>
      
      {services.map((service, index) => (
        <Section key={index} style={{
          backgroundColor: '#FFFFFF',
          border: `1px solid ${themeClassic.colors.borderStrong}`,
          borderLeft: `6px solid ${themeClassic.colors.accentSecondary}`,
          padding: '30px',
          marginBottom: '25px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
        }}>
          <Row>
            <Column style={{ width: '80px', verticalAlign: 'middle', textAlign: 'center' }}>
              <div style={{
                backgroundColor: themeClassic.colors.background,
                border: `2px solid ${themeClassic.colors.accentSecondary}`,
                color: themeClassic.colors.accentPrimary,
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                display: 'inline-block',
                fontWeight: 'normal',
                fontSize: '28px',
                lineHeight: '56px',
                fontFamily: themeClassic.typography.headingFontFamily
              }}>
                {service.iconText}
              </div>
            </Column>
            <Column style={{ verticalAlign: 'middle', paddingLeft: '20px' }}>
              <Text style={{
                color: themeClassic.colors.accentPrimary,
                fontFamily: themeClassic.typography.headingFontFamily,
                fontSize: '22px',
                margin: '0 0 10px 0',
                fontWeight: 'bold'
              }}>
                {service.title}
              </Text>
              <Text style={{
                color: themeClassic.colors.textSecondary,
                fontSize: '16px',
                lineHeight: '1.6',
                margin: '0 0 15px 0'
              }}>
                {service.description}
              </Text>
              <Button href={service.link} style={{
                backgroundColor: 'transparent',
                color: themeClassic.colors.accentSecondary,
                fontWeight: 'bold',
                fontSize: '15px',
                textDecoration: 'none',
                display: 'inline-block',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                Learn More →
              </Button>
            </Column>
          </Row>
        </Section>
      ))}
    </Section>
  );
};
