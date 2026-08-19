import React from 'react';
import {
  Html, Head, Preview, Body, Container,
  Section, Row, Column, Img, Text, Button, Link,
} from '@react-email/components';

// ── Vedic Saffron & Sacred Maroon palette ─────────────────────────────────────
const PARCHMENT = '#FDF6EC';
const SAFFRON = '#D97706';
const VERMILLION = '#9A2B1D';
const BURGUNDY = '#7C1D1D';
const GOLD = '#D4AF37';
const GOLD_LIGHT = '#FEF9E7';
const CREAM = '#FFFBF5';
const DARK = '#1C0A00';
const GREY = '#78716C';
const WHITE = '#FFFFFF';
const HAIRLINE = '#E8D5B0';
const fontSerif = 'Georgia, "Times New Roman", serif';
const fontSans = '"Helvetica Neue", Arial, sans-serif';

export default function SadeSatis() {
  return (
    <Html lang="en">
      <Head />
      <Preview>
        ॐ Your Sade Sati is still active, Rahul. Your Vedic reading and remedy plan are waiting.
      </Preview>

      <Body style={{ backgroundColor: PARCHMENT, margin: 0, padding: '32px 0', fontFamily: fontSerif }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: CREAM }}>




          {/* ORNAMENTAL DOUBLE RULE */}
          <Section style={{ padding: '0 40px 16px', textAlign: 'center' }}>

          </Section>

          {/* HEADLINE & URGENCY */}
          <Section style={{ padding: '16px 40px 8px', textAlign: 'center' }}>
            <Text style={{ color: VERMILLION, fontSize: '11px', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase', fontFamily: fontSans, margin: '0 0 16px 0' }}>
              Valid until Nov 15
            </Text>
            <Text style={{ color: GREY, fontSize: '14px', fontStyle: 'italic', margin: '0 0 10px 0' }}>
              Dear Rahul —
            </Text>
            <Text style={{ color: VERMILLION, fontSize: '26px', fontWeight: 'bold', margin: '0 0 12px 0', lineHeight: '1.3' }}>
              Your Sade Sati transit is still active.
            </Text>
            <Text style={{ color: DARK, fontSize: '15px', fontStyle: 'italic', margin: '0 0 24px 0', lineHeight: '1.6' }}>
              Saturn is reshaping your Aries chart. Navigating this 7.5-year cycle requires alignment, not just waiting.
            </Text>
          </Section>

          {/* CTA #1 */}
          <Section style={{ padding: '0 40px 32px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: VERMILLION, color: WHITE, fontWeight: 'bold', fontSize: '15px', fontFamily: fontSans, padding: '14px 36px', textDecoration: 'none', display: 'inline-block', borderRadius: '4px', letterSpacing: '0.5px' }}
            >
              Show Me My Saturn Transit Path
            </Button>
          </Section>

          {/* REVEALS — Simplified, cleaner alignment */}
          <Section style={{ padding: '12px 40px 24px' }}>
            <Text style={{ color: SAFFRON, fontSize: '11px', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase', fontFamily: fontSans, margin: '0 0 16px 0', textAlign: 'center' }}>
              ✦ What Your Chart Shows ✦
            </Text>

            <Section style={{ borderTop: `1px solid ${HAIRLINE}`, padding: '16px 0' }}>
              <Row>
                <Column style={{ width: '32px', verticalAlign: 'middle' }}>
                  <Text style={{ color: SAFFRON, fontSize: '20px', margin: 0 }}>✿</Text>
                </Column>
                <Column style={{ verticalAlign: 'middle' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', margin: '0 0 4px 0' }}>Your Current Phase</Text>
                  <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSans, margin: 0 }}>Rising, Peak, or Setting timing</Text>
                </Column>
              </Row>
            </Section>

            <Section style={{ borderTop: `1px solid ${HAIRLINE}`, padding: '16px 0' }}>
              <Row>
                <Column style={{ width: '32px', verticalAlign: 'middle' }}>
                  <Text style={{ color: SAFFRON, fontSize: '20px', margin: 0 }}>✿</Text>
                </Column>
                <Column style={{ verticalAlign: 'middle' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', margin: '0 0 4px 0' }}>Key Focus Areas</Text>
                  <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSans, margin: 0 }}>Career, finances, or relationships under pressure</Text>
                </Column>
              </Row>
            </Section>

            <Section style={{ borderTop: `1px solid ${HAIRLINE}`, borderBottom: `1px solid ${HAIRLINE}`, padding: '16px 0' }}>
              <Row>
                <Column style={{ width: '32px', verticalAlign: 'middle' }}>
                  <Text style={{ color: SAFFRON, fontSize: '20px', margin: 0 }}>✿</Text>
                </Column>
                <Column style={{ verticalAlign: 'middle' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', margin: '0 0 4px 0' }}>Prescribed Vedic Remedies</Text>
                  <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSans, margin: 0 }}>Specific pujas, mantras, and gemstones for you</Text>
                </Column>
              </Row>
            </Section>
          </Section>

          {/* DARK UNLOCK BOX & DISCOUNT */}
          <Section style={{ padding: '8px 32px 24px' }}>
            <Section style={{ backgroundColor: BURGUNDY, padding: '28px 24px', textAlign: 'center' }}>
              <Text style={{ color: GOLD, fontSize: '11px', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase', fontFamily: fontSans, margin: '0 0 12px 0' }}>
                🔒 The Window is Closing
              </Text>
              <Text style={{ color: WHITE, fontSize: '18px', fontWeight: 'bold', margin: '0 0 16px 0', lineHeight: '1.4' }}>
                Saturn enters Aries soon. Prepare before the shift.
              </Text>
              <Text style={{ color: SAFFRON, fontSize: '12px', fontWeight: 'bold', letterSpacing: '1px', fontFamily: fontSans, borderTop: `1px solid ${GOLD}`, borderRight: `1px solid ${GOLD}`, borderBottom: `1px solid ${GOLD}`, borderLeft: `1px solid ${GOLD}`, display: 'inline-block', padding: '6px 20px', margin: 0, backgroundColor: GOLD_LIGHT }}>
                ◈ Claim 25% Off Today ◈
              </Text>
            </Section>
          </Section>

          {/* CTA #2 — Sade Sati Consultation */}
          <Section style={{ padding: '16px 40px 8px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/AstrologerScheduler.aspx?id=115&promo=SL_MM_LAC"
              style={{ backgroundColor: VERMILLION, color: WHITE, fontWeight: 'bold', fontSize: '14px', fontFamily: fontSans, padding: '13px 36px', textDecoration: 'none', display: 'inline-block', borderRadius: '4px' }}
            >
              Book Sade Sati Consultation
            </Button>
            <Text style={{ color: GREY, fontSize: '11px', fontFamily: fontSans, fontStyle: 'italic', margin: '8px 0 0 0' }}>
              Speak with a certified Vedic astrologer about your Saturn transit
            </Text>
          </Section>

          {/* CTA #3 — Saturn Remedy */}
          <Section style={{ padding: '0 40px 16px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/dosha-pariharam/?promo=SL_MM_Dosha_Remedies"
              style={{ backgroundColor: BURGUNDY, color: GOLD, fontWeight: 'bold', fontSize: '15px', fontFamily: fontSans, padding: '14px 40px', textDecoration: 'none', display: 'inline-block', borderRadius: '4px' }}
            >
              Get My Remedy Plan
            </Button>
            <Text style={{ color: GREY, fontSize: '11px', fontFamily: fontSans, fontStyle: 'italic', margin: '8px 0 0 0' }}>
              Personalized puja &amp; pariharam to ease Saturn's influence
            </Text>
          </Section>

          {/* FOOTER */}
          <Section style={{ padding: '0 40px', textAlign: 'center' }}>
            <Text style={{ color: GOLD, fontSize: '12px', letterSpacing: '6px', margin: 0 }}>
              ◈ ──────── ॐ ──────── ◈
            </Text>
          </Section>
          <Section style={{ padding: '24px 40px 32px', textAlign: 'center' }}>
            <Text style={{ color: SAFFRON, fontSize: '13px', fontWeight: 'bold', letterSpacing: '1.5px', margin: '0 0 4px 0' }}>AstroVed</Text>
            <Text style={{ color: GREY, fontSize: '11px', fontFamily: fontSans, margin: '0 0 12px 0' }}>AstroVed.com Pvt Ltd</Text>
            <Text style={{ color: GREY, fontSize: '11px', fontFamily: fontSans, margin: 0 }}>
              <Link href="https://www.astroved.com/unsubscribe" style={{ color: SAFFRON, textDecoration: 'underline' }}>Unsubscribe</Link>
              {'  ·  '}
              <Link href="https://www.astroved.com/privacy-policy" style={{ color: GREY, textDecoration: 'underline' }}>Privacy Policy</Link>
            </Text>
          </Section>

        </Container>
      </Body>
    </Html>
  );
}
