import React from 'react';
import { Body, Container, Head, Html, Preview, Section, Text, Img, Link } from '@react-email/components';
import { themeModern } from './themeModern';

interface ModernLayoutProps {
  children: React.ReactNode;
  previewText: string;
}

export const ModernLayout: React.FC<ModernLayoutProps> = ({ children, previewText }) => {
  return (
    <Html>
      <Head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap" rel="stylesheet" />
      </Head>
      <Preview>{previewText}</Preview>
      <Body style={{ backgroundColor: themeModern.colors.background, fontFamily: themeModern.typography.fontFamily }}>
        <Container style={{ 
          backgroundColor: themeModern.colors.containerBg, 
          margin: '40px auto', 
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: '0 10px 40px rgba(30, 27, 75, 0.08)' 
        }}>
          
          {/* Header */}
          <Section style={{ 
            backgroundColor: themeModern.colors.primary, 
            padding: '30px 40px',
            textAlign: 'center'
          }}>
            <Img 
              src="https://cdn.astroved.com/images/images-av/AstroVed-Logo.svg" 
              alt="AstroVed" 
              width="220" 
              style={{ display: 'block', margin: '0 auto' }} 
            />
            <Text style={{ 
              color: themeModern.colors.secondary, 
              fontSize: '12px', 
              textTransform: 'uppercase', 
              letterSpacing: '2px', 
              margin: '5px 0 0 0',
              fontWeight: '600'
            }}>
             
            </Text>
          </Section>

          {/* Main Content */}
          <Section style={{ padding: '40px' }}>
            {children}
          </Section>

          {/* Footer */}
          <Section style={{ 
            textAlign: 'center', 
            padding: '40px', 
            backgroundColor: '#F1F5F9',
            borderTop: `1px solid ${themeModern.colors.border}`
          }}>
            <Text style={{ color: themeModern.colors.textPrimary, fontSize: '15px', lineHeight: '1.6', marginBottom: '20px' }}>
              Thank you for being a valued member of the AstroVed family. We look forward to guiding your journey with personalized Vedic wisdom.
            </Text>
            <Text style={{ color: themeModern.colors.textPrimary, fontSize: '15px', fontWeight: '800', marginBottom: '30px' }}>
              Warm Regards,<br/>
              <span style={{ fontWeight: '400', color: themeModern.colors.textSecondary }}>The AstroVed Astrology Team</span>
            </Text>
            <Text style={{ color: themeModern.colors.textSecondary, fontSize: '12px', lineHeight: '1.6' }}>
              © {new Date().getFullYear()} AstroVed. All rights reserved.<br />
              <Link href="https://www.astroved.com/" style={{ color: themeModern.colors.secondary, textDecoration: 'none', fontWeight: '600' }}>
                Unsubscribe from our mailing list
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};
