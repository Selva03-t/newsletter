import React from 'react';
import { Body, Container, Head, Html, Preview, Section, Text, Link, Img } from '@react-email/components';
import { themeVedic } from './themeVedic';

interface VedicLayoutProps {
  children: React.ReactNode;
  previewText: string;
}

export const VedicLayout: React.FC<VedicLayoutProps> = ({ children, previewText }) => {
  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={{ backgroundColor: themeVedic.colors.background, fontFamily: themeVedic.typography.fontFamily }}>
        <Container style={{ 
          backgroundColor: themeVedic.colors.containerBg, 
          margin: '40px auto', 
          border: `4px solid ${themeVedic.colors.primary}`,
          padding: '4px', // Double border effect
        }}>
          <div style={{ border: `1px solid ${themeVedic.colors.primary}` }}>
            
            {/* Header */}
            <Section style={{ 
              padding: '40px 40px 20px',
              textAlign: 'center',
              borderBottom: `2px dashed ${themeVedic.colors.secondary}`
            }}>
              <Img 
                src="https://cdn.astroved.com/images/images-av/AstroVed-Logo.svg" 
                alt="AstroVed" 
                width="240" 
                style={{ display: 'block', margin: '0 auto' }} 
              />
              <Text style={{ 
                color: themeVedic.colors.secondary, 
                fontSize: '14px', 
                letterSpacing: '4px', 
                margin: '10px 0 0 0',
                fontStyle: 'italic'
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
              borderTop: `2px dashed ${themeVedic.colors.secondary}`
            }}>
              <Text style={{ color: themeVedic.colors.textPrimary, fontSize: '15px', lineHeight: '1.6', marginBottom: '20px' }}>
                Thank you for being a valued member of the AstroVed family. We look forward to guiding your journey with personalized Vedic wisdom.
              </Text>
              <Text style={{ color: themeVedic.colors.primary, fontSize: '16px', fontWeight: 'bold', marginBottom: '30px' }}>
                Warm Regards,<br/>
                <span style={{ fontWeight: 'normal', fontStyle: 'italic' }}>The AstroVed Astrology Team</span>
              </Text>
              <Text style={{ color: themeVedic.colors.textSecondary, fontSize: '12px', lineHeight: '1.6' }}>
                © {new Date().getFullYear()} AstroVed. All rights reserved.<br />
                <Link href="https://www.astroved.com/" style={{ color: themeVedic.colors.accent, textDecoration: 'underline' }}>
                  Unsubscribe from our mailing list
                </Link>
              </Text>
            </Section>
            
          </div>
        </Container>
      </Body>
    </Html>
  );
};

