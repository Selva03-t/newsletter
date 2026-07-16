import React from 'react';
import {
  Html, Head, Preview, Body, Container,
  Section, Row, Column, Text, Button, Link, Hr, Img,
} from '@react-email/components';

const BG          = '#F7F3EE';
const CREAM       = '#FDFBF7';
const PURPLE      = '#7E22CE';
const PURPLE_DEEP = '#3B0764';
const AMBER       = '#D97706';
const AMBER_LIGHT = '#FEF9E7';
const WHITE       = '#FFFFFF';
const GREY        = '#6B7280';
const DARK        = '#1F2937';
const DIVIDER     = '#E5E7EB';
const CTA_URL     = 'https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions';
const fontSans    = '"Helvetica Neue", Arial, sans-serif';
const fontSerif   = 'Georgia, "Times New Roman", serif';

export default function Sun() {
  return (
    <Html lang="en">
      <Head />
      <Preview>Unlock Your Potential 🚀 The current planetary transits are creating powerful shifts in career and wealth. Are you ready?</Preview>

      <Body style={{ backgroundColor: BG, margin: 0, padding: '40px 0', fontFamily: fontSans }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: CREAM, border: `1px solid ${DIVIDER}` }}>

          {/* HERO BANNER */}
          <Section style={{ backgroundColor: PURPLE_DEEP, padding: '40px 40px 32px', textAlign: 'center' }}>
            <Text style={{ color: AMBER, fontSize: '11px', fontWeight: 'bold', letterSpacing: '3px', textTransform: 'uppercase', margin: '0 0 16px 0', fontFamily: fontSans }}>
              ✦ UNLOCK YOUR POTENTIAL 🚀
            </Text>
            <Text style={{ color: WHITE, fontSize: '30px', fontWeight: 'bold', margin: '0 0 12px 0', lineHeight: '1.2', fontFamily: fontSerif }}>
              Powerful shifts in Career<br />&amp; Wealth are opening now
            </Text>
            <Text style={{ color: '#E9D5FF', fontSize: '14px', margin: '0 0 28px 0', lineHeight: '1.65', fontFamily: fontSans }}>
              Right now, specific planetary alignments are opening new doors for professional growth,
              promotions, and financial stability. Are you ready?
            </Text>
            <Button
              href={CTA_URL}
              style={{ backgroundColor: AMBER, color: PURPLE_DEEP, fontWeight: 'bold', fontSize: '15px', fontFamily: fontSans, padding: '14px 36px', textDecoration: 'none', display: 'inline-block' }}
            >
              Claim 50% OFF: Career Report
            </Button>
            <Text style={{ color: '#C4B5FD', fontSize: '11px', margin: '12px 0 0 0', fontFamily: fontSans, letterSpacing: '1px', textTransform: 'uppercase' }}>
              ⏳ Offer Valid for 48 Hours Only
            </Text>
          </Section>

          {/* DIVIDER */}
          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: DIVIDER, margin: 0 }} />
          </Section>

          {/* BODY COPY */}
          <Section style={{ padding: '32px 48px', textAlign: 'center' }}>
            <Text style={{ color: DARK, fontSize: '15px', margin: '0 0 16px 0', lineHeight: '1.7', fontFamily: fontSerif }}>
              Dear Member, it&apos;s been a while since you visited us! Right now, specific planetary
              alignments are opening new doors for professional growth, promotions, and financial stability.
            </Text>
            <Text style={{ color: GREY, fontSize: '14px', margin: 0, lineHeight: '1.7', fontFamily: fontSans }}>
              Don&apos;t miss out on what the universe has planned for your <strong>Career Path</strong>.
              Let us help you seize these opportunities with clarity.
            </Text>
          </Section>

          {/* DIVIDER */}
          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: DIVIDER, margin: 0 }} />
          </Section>

          {/* REMEDY UPSELL CARD */}
          <Section style={{ padding: '28px 40px 32px' }}>
            <Section style={{ backgroundColor: AMBER_LIGHT, padding: '28px 28px', borderTop: `3px solid ${AMBER}` }}>
              <Text style={{ color: PURPLE, fontSize: '10px', fontWeight: 'bold', letterSpacing: '2.5px', textTransform: 'uppercase', margin: '0 0 10px 0', textAlign: 'center', fontFamily: fontSans }}>
                ✦ Recommended Remedy
              </Text>
              <Text style={{ color: PURPLE_DEEP, fontSize: '20px', fontWeight: 'bold', margin: '0 0 10px 0', lineHeight: '1.3', textAlign: 'center', fontFamily: fontSerif }}>
                Attract Wealth &amp; Success
              </Text>
              <Text style={{ color: GREY, fontSize: '13px', margin: '0 0 20px 0', lineHeight: '1.65', textAlign: 'center', fontFamily: fontSans }}>
                Enhance your career prospects and remove workplace negativity with our powerful,
                authentic Lakshmi Kubera Homa.
              </Text>
              <Section style={{ textAlign: 'center' }}>
                <Button
                  href={CTA_URL}
                  style={{ backgroundColor: PURPLE, color: WHITE, fontWeight: 'bold', fontSize: '14px', fontFamily: fontSans, padding: '12px 28px', textDecoration: 'none', display: 'inline-block' }}
                >
                  Book Lakshmi Kubera Homa
                </Button>
              </Section>
            </Section>
          </Section>

          {/* FOOTER */}
          <Section style={{ padding: '20px 40px', textAlign: 'center', backgroundColor: '#F9FAFB', borderTop: `1px solid ${DIVIDER}` }}>
            <Text style={{ color: GREY, fontSize: '11px', margin: 0, fontFamily: fontSans }}>
              © 2026 AstroVed. All rights reserved.
            </Text>
            <Text style={{ color: GREY, fontSize: '11px', margin: '8px 0 0 0', fontFamily: fontSans }}>
              <Link href="https://www.astroved.com/unsubscribe" style={{ color: GREY, textDecoration: 'underline' }}>Unsubscribe</Link>
              {'  ·  '}
              <Link href="https://www.astroved.com/privacy-policy" style={{ color: GREY, textDecoration: 'underline' }}>Privacy Policy</Link>
              {'  ·  '}
              <Link href="https://www.astroved.com/" style={{ color: GREY, textDecoration: 'underline' }}>View in Browser</Link>
            </Text>
          </Section>

        </Container>
      </Body>
    </Html>
  );
}
