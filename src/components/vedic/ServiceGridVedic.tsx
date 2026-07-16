import React from 'react';
import { Section, Row, Column, Text, Button } from '@react-email/components';
import { themeVedic } from './themeVedic';

interface ServiceItem {
  title: string;
  description: string;
  link: string;
  iconText: string;
}

interface ServiceGridProps {
  services: ServiceItem[];
}

export const ServiceGridVedic: React.FC<ServiceGridProps> = ({ services }) => {
  return (
    <Section style={{ margin: '40px 0' }}>
      <Text style={{
        color: themeVedic.colors.primary,
        fontFamily: themeVedic.typography.fontFamily,
        fontSize: '26px',
        textAlign: 'center',
        borderBottom: `2px solid ${themeVedic.colors.secondary}`,
        paddingBottom: '15px',
        marginBottom: '40px'
      }}>
        Explore Other Cosmic Paths
      </Text>
      
      {services.map((service, index) => (
        <Section key={index} style={{
          backgroundColor: '#FFFFFF',
          border: `1px solid ${themeVedic.colors.border}`,
          borderLeft: `6px solid ${themeVedic.colors.primary}`,
          padding: '30px',
          marginBottom: '25px',
        }}>
          <Row>
            <Column style={{ width: '80px', verticalAlign: 'middle', textAlign: 'center' }}>
              <div style={{
                color: themeVedic.colors.primary,
                fontSize: '32px',
                lineHeight: '56px',
              }}>
                {service.iconText}
              </div>
            </Column>
            <Column style={{ verticalAlign: 'middle', paddingLeft: '15px' }}>
              <Text style={{
                color: themeVedic.colors.primary,
                fontFamily: themeVedic.typography.fontFamily,
                fontSize: '20px',
                margin: '0 0 8px 0'
              }}>
                {service.title}
              </Text>
              <Text style={{
                color: themeVedic.colors.textPrimary,
                fontSize: '15px',
                lineHeight: '1.6',
                margin: '0 0 15px 0'
              }}>
                {service.description}
              </Text>
              <Button href={service.link} style={{
                backgroundColor: 'transparent',
                color: themeVedic.colors.accent,
                fontWeight: 'bold',
                fontSize: '14px',
                textDecoration: 'none',
                display: 'inline-block',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                Read More ✦
              </Button>
            </Column>
          </Row>
        </Section>
      ))}
    </Section>
  );
};
