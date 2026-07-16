import React from 'react';
import { Body, Container, Head, Html, Preview, Section, Text, Link, Img } from '@react-email/components';

interface AstrologyLayoutProps {
  children: React.ReactNode;
  previewText: string;
}

export const AstrologyLayout: React.FC<AstrologyLayoutProps> = ({ children, previewText }) => {
  return (
    <Html>
      <Head>
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Montserrat:wght@300;400;600&display=swap" rel="stylesheet" />
      </Head>
      <Preview>{previewText}</Preview>
      <Body style={{ backgroundColor: '#020617', margin: '0', padding: '0', fontFamily: "'Montserrat', sans-serif" }}>
        
        {/* ENTIRE EMAIL WRAPPED IN A STARFIELD BACKGROUND */}
        <div style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?q=80&w=2000")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          width: '100%',
          padding: '40px 0'
        }}>
          <Container style={{ 
            backgroundColor: 'rgba(9, 16, 38, 0.85)', // Deep translucent navy
            margin: '0 auto', 
            maxWidth: '650px',
            borderRadius: '16px',
            border: '1px solid rgba(234, 179, 8, 0.3)',
            boxShadow: '0 0 40px rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(10px)',
            overflow: 'hidden'
          }}>
            
            {/* Header */}
            <Section style={{ 
              padding: '40px 0',
              textAlign: 'center',
              borderBottom: '1px solid rgba(234, 179, 8, 0.2)'
            }}>
              <Img 
                src="https://cdn.astroved.com/images/images-av/AstroVed-Logo.svg" 
                alt="AstroVed" 
                width="200" 
                style={{ display: 'block', margin: '0 auto' }} 
              />
              <Text style={{ 
                color: '#CBD5E1', 
                fontSize: '12px', 
                letterSpacing: '4px',
                textTransform: 'uppercase',
                margin: '15px 0 0 0',
              }}>
               
              </Text>
            </Section>

            {/* Main Content */}
            <Section>
              {children}
            </Section>

            {/* Footer */}
            <Section style={{ 
              textAlign: 'center', 
              padding: '50px 40px', 
              backgroundColor: 'rgba(2, 6, 23, 0.9)',
              borderTop: '1px solid rgba(234, 179, 8, 0.2)',
            }}>
              <Text style={{ color: '#94A3B8', fontSize: '14px', lineHeight: '1.8', marginBottom: '30px' }}>
                The universe brought you here for a reason. We are honored to guide you on this cosmic journey.
              </Text>
              <Text style={{ color: '#FACC15', fontSize: '16px', marginBottom: '30px', fontWeight: '600' }}>
                With Light & Blessings,<br/>
                <span style={{ fontFamily: "'Cinzel', serif", fontSize: '20px', marginTop: '10px', display: 'inline-block' }}>The AstroVed Masters</span>
              </Text>
              <Text style={{ color: '#64748B', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                © {new Date().getFullYear()} AstroVed. All rights reserved.<br />
                <Link href="https://www.astroved.com/" style={{ color: '#94A3B8', textDecoration: 'underline', marginTop: '15px', display: 'inline-block' }}>
                  Unsubscribe from our cosmic network
                </Link>
              </Text>
            </Section>
          </Container>
        </div>
      </Body>
    </Html>
  );
};
