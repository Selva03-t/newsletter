import React from 'react';
import { Html, Head, Body, Container, Section, Text, Link, Hr, Img } from '@react-email/components';
import { themeClassic, globalStylesClassic } from './themeClassic';

interface ClassicLayoutProps {
  children: React.ReactNode;
  previewText?: string;
  isWinback?: boolean;
}

export const ClassicLayout: React.FC<ClassicLayoutProps> = ({ children, previewText, isWinback }) => {
  return (
    <Html>
      <Head>
        <title>{previewText || 'AstroVed Newsletter'}</title>
      </Head>
      <Body style={globalStylesClassic.main}>
        <Container style={globalStylesClassic.container}>
          
          {/* Header */}
          <Section style={{ textAlign: 'center', padding: '50px 30px', backgroundColor: themeClassic.colors.accentPrimary, borderBottom: `4px solid ${themeClassic.colors.accentSecondary}` }}>
            <Img 
              src="https://cdn.astroved.com/images/images-av/AstroVed-Logo.svg" 
              alt="AstroVed" 
              width="250" 
              style={{ display: 'block', margin: '0 auto' }} 
            />
            <Text style={{
              color: themeClassic.colors.accentSecondary,
              fontSize: '14px',
              letterSpacing: '4px',
              margin: '15px 0 0 0',
              textTransform: 'uppercase',
              fontWeight: 'bold'
            }}>
            </Text>
          </Section>

          {/* Conditional Win-back Badge */}
          {isWinback && (
            <Section style={{ textAlign: 'center', backgroundColor: '#F9F7F1', borderBottom: `1px solid ${themeClassic.colors.borderStrong}` }}>
              <Text style={{
                color: themeClassic.colors.accentPrimary,
                fontSize: '16px',
                padding: '16px',
                margin: 0,
                fontStyle: 'italic',
                fontFamily: themeClassic.typography.headingFontFamily,
                letterSpacing: '1px'
              }}>
                Welcome Back to AstroVed
              </Text>
            </Section>
          )}

          {/* Content */}
          <Section style={{ padding: '50px' }}>
            {children}
          </Section>

          {/* Footer */}
          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: themeClassic.colors.border, margin: '0' }} />
          </Section>
          <Section style={{ textAlign: 'center', padding: '40px 40px', backgroundColor: themeClassic.colors.containerBg }}>
            <Text style={{ color: themeClassic.colors.textPrimary, fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
              Thank you for being a valued member of the AstroVed family. We look forward to guiding your journey with personalized Vedic wisdom.
            </Text>
            <Text style={{ color: themeClassic.colors.textPrimary, fontSize: '16px', fontWeight: 'bold', marginBottom: '30px' }}>
              Warm Regards,<br/>
              <span style={{ fontWeight: 'normal', color: themeClassic.colors.textSecondary }}>The AstroVed Astrology Team</span>
            </Text>
            <Text style={{ color: themeClassic.colors.textSecondary, fontSize: '12px', lineHeight: '1.6' }}>
              © {new Date().getFullYear()} AstroVed. All rights reserved.<br />
              <Link href="https://www.astroved.com/" style={{ color: themeClassic.colors.accentPrimary, textDecoration: 'underline' }}>
                Unsubscribe from our mailing list
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

