import React from 'react';
import { Body, Container, Head, Html, Preview, Section, Text, Link, Img } from '@react-email/components';
import { themeMinimal } from './themeMinimal';

interface MinimalLayoutProps {
  children: React.ReactNode;
  previewText: string;
}

export const MinimalLayout: React.FC<MinimalLayoutProps> = ({ children, previewText }) => {
  return (
    <Html>
      <Head>
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500&display=swap" rel="stylesheet" />
      </Head>
      <Preview>{previewText}</Preview>
      <Body style={{ backgroundColor: themeMinimal.colors.background, fontFamily: themeMinimal.typography.bodyFontFamily }}>
        <Container style={{ 
          backgroundColor: themeMinimal.colors.containerBg, 
          margin: '40px auto', 
          maxWidth: '600px',
          padding: '40px'
        }}>
          {/* Header */}
          <Section style={{ textAlign: 'center', marginBottom: '40px' }}>
            <Img 
              src="https://cdn.astroved.com/images/images-av/AstroVed-Logo.svg" 
              alt="AstroVed" 
              width="180" 
              style={{ display: 'block', margin: '0 auto' }} 
            />
          </Section>

          {/* Main Content */}
          <Section>
            {children}
          </Section>

          {/* Footer */}
          <Section style={{ 
            textAlign: 'center', 
            marginTop: '60px', 
            paddingTop: '20px', 
            borderTop: `1px solid ${themeMinimal.colors.border}`
          }}>
            <Text style={{ color: themeMinimal.colors.textSecondary, fontSize: '14px', lineHeight: '1.6' }}>
              Thank you for trusting AstroVed.
            </Text>
            <Text style={{ color: themeMinimal.colors.textSecondary, fontSize: '12px' }}>
              © {new Date().getFullYear()} AstroVed. All rights reserved.<br />
              <Link href="https://www.astroved.com/" style={{ color: themeMinimal.colors.primary, textDecoration: 'none' }}>
                Unsubscribe
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};
