import React from 'react';
import {
  Html, Head, Preview, Body, Container,
  Section, Row, Column, Img, Text, Button, Link, Hr,
} from '@react-email/components';

const MINT          = '#F0FDF4';
const EMERALD       = '#047857';
const EMERALD_MID   = '#059669';
const EMERALD_LIGHT = '#ECFDF5';
const DARK          = '#064E3B';
const CHARCOAL      = '#1F2937';
const GREY          = '#6B7280';
const WHITE         = '#FFFFFF';
const DIVIDER       = '#D1FAE5';
const fontSans    = '"Helvetica Neue", Arial, sans-serif';

export default function CareerWealthWinBack() {
  return (
    <Html lang="en">
      <Head />
      <Preview>
        While you were away, a window opened.
      </Preview>

      <Body style={{ backgroundColor: MINT, margin: 0, padding: '32px 0', fontFamily: fontSans }}>
        <Container style={{ maxWidth: '620px', margin: '0 auto', backgroundColor: WHITE, border: `1px solid ${DIVIDER}` }}>

          {/* URGENCY */}
          <Section style={{ padding: '20px 40px 0', textAlign: 'center' }}>
            <Text style={{ color: WHITE, fontSize: '12px', fontWeight: 'bold', fontFamily: fontSans, letterSpacing: '1px', backgroundColor: EMERALD_MID, display: 'inline-block', padding: '6px 20px', margin: 0 }}>
              ◆ July 20 · ONLY 3 DAYS LEFT ◆
            </Text>
          </Section>

          {/* HEADLINE */}
          <Section style={{ padding: '24px 44px 8px', textAlign: 'center' }}>
            <Text style={{ color: CHARCOAL, fontSize: '15px', fontWeight: '300', margin: '0 0 8px 0', letterSpacing: '0.3px' }}>
              Dear Rahul, your
            </Text>
            <Text style={{ color: DARK, fontSize: '28px', fontWeight: 'bold', margin: '0 0 8px 0', lineHeight: '1.25', letterSpacing: '-0.5px' }}>
              Career &amp; Wealth Reading is ready
            </Text>
            <Text style={{ color: GREY, fontSize: '13px', margin: 0 }}>
              Prepared from your birth chart on file.
            </Text>
          </Section>

          {/* CTA #1 */}
          <Section style={{ padding: '16px 40px 32px', textAlign: 'center' }}>
            <Button href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: EMERALD, color: WHITE, fontWeight: 'bold', fontSize: '15px', padding: '14px 40px', textDecoration: 'none', display: 'inline-block' }}>
              See My Opportunities
            </Button>
          </Section>

          {/* INTRO PARAGRAPH */}
          <Section style={{ padding: '0 44px 28px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '14px', margin: '0 0 16px 0', lineHeight: '1.7' }}>
              Since your last visit, real movement has happened in your chart — the kind that opens doors in career, income, and business timing.
            </Text>
            <Text style={{ color: GREY, fontSize: '14px', margin: 0, lineHeight: '1.7' }}>
              Your reading shows exactly which months to move on, and which to hold back.
            </Text>
          </Section>

          <Hr style={{ borderColor: DIVIDER, margin: '0 40px' }} />

          {/* REVEALS */}
          <Section style={{ padding: '28px 40px 8px' }}>
            <Text style={{ color: EMERALD, fontSize: '10px', fontWeight: 'bold', letterSpacing: '2.5px', textTransform: 'uppercase', margin: '0 0 8px 0' }}>◆ WHAT THIS REVEALS</Text>
            <Text style={{ color: CHARCOAL, fontSize: '17px', fontWeight: 'bold', margin: '0 0 20px 0' }}></Text>
          </Section>

          <Section style={{ padding: '0 40px' }}>
            <Section style={{ backgroundColor: EMERALD_LIGHT, padding: '16px 20px', marginBottom: '10px', borderLeft: `3px solid ${EMERALD}` }}>
              <Row>
                <Column style={{ width: '28px', verticalAlign: 'middle' }}>
                  <Text style={{ color: EMERALD, fontSize: '18px', fontWeight: 'bold', margin: 0 }}>✓</Text>
                </Column>
                <Column style={{ verticalAlign: 'middle' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', margin: '0 0 3px 0' }}>Which months favor career moves</Text>
                  <Text style={{ color: GREY, fontSize: '13px', margin: 0 }}>Promotions, job changes, business launches</Text>
                </Column>
              </Row>
            </Section>
          </Section>

          <Section style={{ padding: '0 40px' }}>
            <Section style={{ backgroundColor: EMERALD_LIGHT, padding: '16px 20px', marginBottom: '10px', borderLeft: `3px solid ${EMERALD}` }}>
              <Row>
                <Column style={{ width: '28px', verticalAlign: 'middle' }}>
                  <Text style={{ color: EMERALD, fontSize: '18px', fontWeight: 'bold', margin: 0 }}>✓</Text>
                </Column>
                <Column style={{ verticalAlign: 'middle' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', margin: '0 0 3px 0' }}>Which periods need financial caution</Text>
                  <Text style={{ color: GREY, fontSize: '13px', margin: 0 }}>Windows to avoid risky decisions</Text>
                </Column>
              </Row>
            </Section>
          </Section>

          <Section style={{ padding: '0 40px 28px' }}>
            <Section style={{ backgroundColor: EMERALD_LIGHT, padding: '16px 20px', borderLeft: `3px solid ${EMERALD}` }}>
              <Row>
                <Column style={{ width: '28px', verticalAlign: 'middle' }}>
                  <Text style={{ color: EMERALD, fontSize: '18px', fontWeight: 'bold', margin: 0 }}>✓</Text>
                </Column>
                <Column style={{ verticalAlign: 'middle' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', margin: '0 0 3px 0' }}>Personal remedies for stability</Text>
                  <Text style={{ color: GREY, fontSize: '13px', margin: 0 }}>Specific to your chart&apos;s wealth houses</Text>
                </Column>
              </Row>
            </Section>
          </Section>

          {/* CTA #2 */}
          <Section style={{ padding: '0 40px 28px', textAlign: 'center' }}>
            <Button href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: WHITE, color: EMERALD, fontWeight: 'bold', fontSize: '15px', padding: '13px 36px', textDecoration: 'none', display: 'inline-block', border: `2px solid ${EMERALD}` }}>
              Unlock My Career Window
            </Button>
          </Section>

          {/* UNLOCK BOX */}
          <Section style={{ padding: '16px 40px 32px' }}>
            <Section style={{ backgroundColor: EMERALD_LIGHT, padding: '28px 28px', borderLeft: `4px solid ${EMERALD}` }}>
              <Text style={{ color: EMERALD, fontSize: '10px', fontWeight: 'bold', letterSpacing: '2.5px', textTransform: 'uppercase', margin: '0 0 10px 0' }}>
                🔒 UNLOCK YOUR READING
              </Text>
              <Text style={{ color: DARK, fontSize: '16px', margin: '0 0 24px 0', lineHeight: '1.5', fontStyle: 'italic' }}>
                &quot;Jupiter enters your 2nd house of wealth on Nov 15 — here&apos;s exactly what it opens up for you.&quot;
              </Text>
              <Button href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
                style={{ backgroundColor: EMERALD, color: WHITE, fontWeight: 'bold', fontSize: '14px', padding: '12px 28px', textDecoration: 'none', display: 'inline-block' }}>
                Claim My Career Report
              </Button>
            </Section>
          </Section>

          {/* DISCOUNT BADGE */}
          <Section style={{ padding: '0 40px 20px', textAlign: 'center' }}>
            <Text style={{ color: WHITE, fontSize: '12px', fontWeight: 'bold', letterSpacing: '1px', backgroundColor: EMERALD_MID, display: 'inline-block', padding: '7px 22px', margin: 0 }}>
              ⟲ FLAT 25% OFF Today ⟲
            </Text>
          </Section>

          {/* CTA #3 */}
          <Section style={{ padding: '0 40px 16px', textAlign: 'center' }}>
            <Button href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: EMERALD, color: WHITE, fontWeight: 'bold', fontSize: '16px', padding: '16px 48px', textDecoration: 'none', display: 'inline-block' }}>
              Get My Reading Now
            </Button>
          </Section>

          <Section style={{ padding: '8px 40px 24px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '12px', margin: 0 }}>
              Delivered in 72 hours · PDF on email ·{' '}
              <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: GREY, textDecoration: 'underline' }}>See details</Link>
            </Text>
          </Section>

          <Hr style={{ borderColor: DIVIDER, margin: '0 40px' }} />

          {/* P.S. */}
          <Section style={{ padding: '24px 40px' }}>
            <Text style={{ color: GREY, fontSize: '13px', margin: 0, lineHeight: '1.6' }}>
              P.S. This window is open for 3 more days. <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: EMERALD, textDecoration: 'underline' }}>See what it means for you here.</Link>
            </Text>
          </Section>

          {/* REMEDY UPSELL */}
          <Section style={{ padding: '0 32px 32px' }}>
            <Section style={{ backgroundColor: WHITE, padding: '24px', border: `1px solid ${DIVIDER}`, borderTop: `3px solid ${EMERALD}` }}>
              <Text style={{ color: CHARCOAL, fontSize: '14px', fontWeight: 'bold', margin: '0 0 8px 0' }}>
                Recommended Remedy: Lakshmi Kubera Homa
              </Text>
              <Text style={{ color: GREY, fontSize: '14px', margin: '0 0 16px 0', lineHeight: '1.5' }}>
                Enhance career prospects and remove workplace negativity.
              </Text>
              <Button
                href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
                style={{ backgroundColor: WHITE, color: EMERALD, fontWeight: 'bold', fontSize: '14px', fontFamily: fontSans, padding: '10px 24px', textDecoration: 'none', display: 'inline-block', border: `1px solid ${EMERALD}` }}
              >
                Book Lakshmi Kubera Homa
              </Button>
            </Section>
          </Section>

          {/* FOOTER */}
          <Section style={{ padding: '20px 40px', textAlign: 'center', borderTop: `1px solid ${DIVIDER}` }}>
            <Text style={{ color: GREY, fontSize: '11px', margin: 0 }}>
              <Link href="https://www.astroved.com/unsubscribe" style={{ color: GREY, textDecoration: 'underline' }}>Unsubscribe</Link>
              {'  ·  '}
              <Link href="https://www.astroved.com/privacy-policy" style={{ color: GREY, textDecoration: 'underline' }}>Privacy Policy</Link>
            </Text>
          </Section>

        </Container>
      </Body>
    </Html>
  );
}
