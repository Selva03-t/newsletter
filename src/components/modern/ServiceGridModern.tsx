import React from 'react';
import { Section, Row, Column, Text, Button } from '@react-email/components';
import { themeModern } from './themeModern';

interface ServiceItem {
  title: string;
  description: string;
  link: string;
  iconText: string;
}

interface ServiceGridProps {
  services: ServiceItem[];
}

export const ServiceGridModern: React.FC<ServiceGridProps> = ({ services }) => {
  return (
    <Section style={{ margin: '40px 0' }}>
      <Text style={{
        color: themeModern.colors.primary,
        fontFamily: themeModern.typography.fontFamily,
        fontSize: '24px',
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: '30px'
      }}>
        Explore Other Cosmic Paths
      </Text>
      
      {services.map((service, index) => (
        <Section key={index} style={{
          backgroundColor: '#FFFFFF',
          border: `1px solid ${themeModern.colors.border}`,
          borderRadius: '16px',
          padding: '25px',
          marginBottom: '20px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)'
        }}>
          <Row>
            <Column style={{ width: '70px', verticalAlign: 'middle', textAlign: 'center' }}>
              <div style={{
                backgroundColor: '#EEF2FF', // soft indigo bg for icon
                color: themeModern.colors.secondary,
                width: '50px',
                height: '50px',
                borderRadius: '12px',
                display: 'inline-block',
                fontSize: '24px',
                lineHeight: '50px',
              }}>
                {service.iconText}
              </div>
            </Column>
            <Column style={{ verticalAlign: 'middle', paddingLeft: '15px' }}>
              <Text style={{
                color: themeModern.colors.primary,
                fontFamily: themeModern.typography.fontFamily,
                fontSize: '18px',
                fontWeight: '800',
                margin: '0 0 5px 0'
              }}>
                {service.title}
              </Text>
              <Text style={{
                color: themeModern.colors.textSecondary,
                fontSize: '14px',
                lineHeight: '1.5',
                margin: '0 0 10px 0'
              }}>
                {service.description}
              </Text>
              <Button href={service.link} style={{
                color: themeModern.colors.secondary,
                fontWeight: '600',
                fontSize: '14px',
                textDecoration: 'none',
                display: 'inline-block'
              }}>
                Explore →
              </Button>
            </Column>
          </Row>
        </Section>
      ))}
    </Section>
  );
};
