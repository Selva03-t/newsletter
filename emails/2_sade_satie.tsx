import React from 'react';
import {
  Html, Head, Preview, Body, Container,
  Section, Row, Column, Img, Text, Button, Link, Hr
} from '@react-email/components';

// ── Vedic Saffron & Sacred Maroon palette ─────────────────────────────────────
const PARCHMENT   = '#FDF6EC';
const SAFFRON     = '#D97706';
const VERMILLION  = '#9A2B1D';
const BURGUNDY    = '#7C1D1D';
const GOLD        = '#D4AF37';
const GOLD_LIGHT  = '#FEF9E7';
const CREAM       = '#FFFBF5';
const DARK        = '#1C0A00';
const GREY        = '#78716C';
const WHITE       = '#FFFFFF';
const HAIRLINE    = '#E8D5B0';
const fontSerif   = 'Georgia, "Times New Roman", serif';
const fontSans    = '"Helvetica Neue", Arial, sans-serif';

export default function SadeSatiWinBack() {
  return (
    <Html lang="en">
      <Head />
      <Preview>
        It&apos;s been a while — and Saturn hasn&apos;t been waiting.
      </Preview>

      <Body style={{ backgroundColor: PARCHMENT, margin: 0, padding: '32px 0', fontFamily: fontSerif }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: CREAM }}>

          {/* URGENCY STRIP */}
          <Section style={{ backgroundColor: SAFFRON, padding: '8px 40px', textAlign: 'center' }}>
            <Text style={{ color: WHITE, fontSize: '12px', fontWeight: 'bold', letterSpacing: '3px', textTransform: 'uppercase', margin: 0, fontFamily: fontSans }}>
              ◆ July 20 · ONLY 3 DAYS LEFT ◆
            </Text>
          </Section>

          {/* ORNAMENTAL DOUBLE RULE */}
          <Section style={{ padding: '0 40px 16px', textAlign: 'center' }}>
            &nbsp;
          </Section>

          {/* HEADLINE */}
          <Section style={{ padding: '16px 40px 8px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '14px', fontStyle: 'italic', margin: '0 0 10px 0' }}>
              Dear Rahul, your
            </Text>
            <Text style={{ color: VERMILLION, fontSize: '26px', fontWeight: 'bold', margin: '0 0 12px 0', lineHeight: '1.3' }}>
              Sade Sati Reading is ready
            </Text>
            <Text style={{ color: DARK, fontSize: '13px', fontStyle: 'italic', margin: '0 0 24px 0' }}>
              Prepared from your birth chart on file.
            </Text>
          </Section>

          {/* CTA #1 */}
          <Section style={{ padding: '0 40px 32px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: VERMILLION, color: WHITE, fontWeight: 'bold', fontSize: '15px', fontFamily: fontSans, padding: '14px 36px', textDecoration: 'none', display: 'inline-block', letterSpacing: '0.5px' }}
            >
              Open My Reading
            </Button>
          </Section>

          {/* INTRO PARAGRAPH */}
          <Section style={{ padding: '0 40px 32px', textAlign: 'center' }}>
            <Text style={{ color: DARK, fontSize: '15px', margin: '0 0 16px 0', lineHeight: '1.6' }}>
              It&apos;s been a while since you checked in — and sometimes the delays, setbacks, or sudden obstacles you&apos;ve felt lately aren&apos;t random. They&apos;re often tied to exactly where Saturn sits in your chart right now.
            </Text>
            <Text style={{ color: DARK, fontSize: '15px', margin: 0, lineHeight: '1.6' }}>
              Your Sade Sati reading shows you exactly where you stand in the cycle, and what to do about it.
            </Text>
          </Section>

          {/* REVEALS */}
          <Section style={{ padding: '12px 40px 24px' }}>
            <Text style={{ color: SAFFRON, fontSize: '11px', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase', fontFamily: fontSans, margin: '0 0 8px 0', textAlign: 'center' }}>
              ◆ WHAT THIS REVEALS
            </Text>
            <Text style={{ color: BURGUNDY, fontSize: '16px', fontWeight: 'bold', margin: '0 0 20px 0', textAlign: 'center' }}>
              &nbsp;
            </Text>

            <Section style={{ borderTop: `1px solid ${HAIRLINE}`, padding: '16px 0' }}>
              <Row>
                <Column style={{ width: '32px', verticalAlign: 'middle' }}>
                  <Text style={{ color: SAFFRON, fontSize: '18px', margin: 0 }}>✓</Text>
                </Column>
                <Column style={{ verticalAlign: 'middle' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', margin: '0 0 4px 0' }}>Which months are hardest for you</Text>
                  <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSans, margin: 0 }}>Peak-intensity phases to prepare for, not fear</Text>
                </Column>
              </Row>
            </Section>

            <Section style={{ borderTop: `1px solid ${HAIRLINE}`, padding: '16px 0' }}>
              <Row>
                <Column style={{ width: '32px', verticalAlign: 'middle' }}>
                  <Text style={{ color: SAFFRON, fontSize: '18px', margin: 0 }}>✓</Text>
                </Column>
                <Column style={{ verticalAlign: 'middle' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', margin: '0 0 4px 0' }}>Which decisions need extra caution</Text>
                  <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSans, margin: 0 }}>Career, money, and relationship risk windows</Text>
                </Column>
              </Row>
            </Section>

            <Section style={{ borderTop: `1px solid ${HAIRLINE}`, borderBottom: `1px solid ${HAIRLINE}`, padding: '16px 0' }}>
              <Row>
                <Column style={{ width: '32px', verticalAlign: 'middle' }}>
                  <Text style={{ color: SAFFRON, fontSize: '18px', margin: 0 }}>✓</Text>
                </Column>
                <Column style={{ verticalAlign: 'middle' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', margin: '0 0 4px 0' }}>Personal remedies for your chart</Text>
                  <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSans, margin: 0 }}>Puja, gemstones, and precautions specific to you</Text>
                </Column>
              </Row>
            </Section>
          </Section>

          {/* CTA #2 */}
          <Section style={{ padding: '0 40px 32px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: WHITE, color: VERMILLION, fontWeight: 'bold', fontSize: '15px', fontFamily: fontSans, padding: '14px 36px', textDecoration: 'none', display: 'inline-block', border: `2px solid ${VERMILLION}` }}
            >
              Show Me Where I Stand
            </Button>
          </Section>

          {/* UNLOCK BOX & DISCOUNT */}
          <Section style={{ padding: '8px 32px 32px' }}>
            <Section style={{ backgroundColor: BURGUNDY, padding: '32px 24px', textAlign: 'center' }}>
              <Text style={{ color: GOLD, fontSize: '11px', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase', fontFamily: fontSans, margin: '0 0 12px 0' }}>
                🔒 UNLOCK YOUR READING
              </Text>
              <Text style={{ color: WHITE, fontSize: '16px', fontStyle: 'italic', margin: '0 0 24px 0', lineHeight: '1.6' }}>
                &quot;After 7.5 years, Saturn enters your Aries — on Nov 15. Here&apos;s exactly what that means for you.&quot;
              </Text>
              <Section>
                <Button
                  href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
                  style={{ backgroundColor: GOLD, color: BURGUNDY, fontWeight: 'bold', fontSize: '15px', fontFamily: fontSans, padding: '14px 32px', textDecoration: 'none', display: 'inline-block' }}
                >
                  Unlock My Sade Sati Reading
                </Button>
              </Section>
            </Section>
          </Section>

          {/* DISCOUNT BADGE */}
          <Section style={{ padding: '0 40px 24px', textAlign: 'center' }}>
            <Text style={{ color: SAFFRON, fontSize: '12px', fontWeight: 'bold', letterSpacing: '1px', fontFamily: fontSans, border: `1px solid ${GOLD}`, display: 'inline-block', padding: '6px 20px', margin: 0, backgroundColor: GOLD_LIGHT }}>
              ⟲ FLAT 25% OFF Today ⟲
            </Text>
          </Section>

          {/* CTA #3 */}
          <Section style={{ padding: '0 40px 16px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: VERMILLION, color: WHITE, fontWeight: 'bold', fontSize: '15px', fontFamily: fontSans, padding: '14px 36px', textDecoration: 'none', display: 'inline-block' }}
            >
              Get My Reading Now
            </Button>
          </Section>

          {/* REASSURANCE */}
          <Section style={{ padding: '8px 40px 24px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '12px', fontFamily: fontSans, margin: 0 }}>
              Delivered in 72 hours · PDF on email · <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: GREY, textDecoration: 'underline' }}>See details</Link>
            </Text>
          </Section>

          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: HAIRLINE, margin: 0 }} />
          </Section>

          {/* P.S. */}
          <Section style={{ padding: '24px 40px 24px' }}>
            <Text style={{ color: GREY, fontSize: '13px', margin: 0, lineHeight: '1.6' }}>
              P.S. Only 3 days left before Saturn shifts position in your chart. <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: VERMILLION, textDecoration: 'underline' }}>Open your reading here.</Link>
            </Text>
          </Section>

          {/* REMEDY UPSELL */}
          <Section style={{ padding: '0 32px 32px' }}>
            <Section style={{ backgroundColor: GOLD_LIGHT, padding: '24px', border: `1px solid ${HAIRLINE}`, borderTop: `3px solid ${SAFFRON}` }}>
              <Text style={{ color: BURGUNDY, fontSize: '14px', fontWeight: 'bold', margin: '0 0 8px 0' }}>
                Recommended Remedy: Shani Shanti Pooja
              </Text>
              <Text style={{ color: DARK, fontSize: '14px', margin: '0 0 16px 0', lineHeight: '1.5' }}>
                Minimize Saturn&apos;s negative impact and restore steadiness during your transit.
              </Text>
              <Button
                href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
                style={{ backgroundColor: WHITE, color: BURGUNDY, fontWeight: 'bold', fontSize: '14px', fontFamily: fontSans, padding: '10px 24px', textDecoration: 'none', display: 'inline-block', border: `1px solid ${BURGUNDY}` }}
              >
                Book Shani Shanti Pooja
              </Button>
            </Section>
          </Section>

          {/* FOOTER */}
          <Section style={{ padding: '0 40px', textAlign: 'center' }}>
            <Text style={{ color: GOLD, fontSize: '12px', letterSpacing: '6px', margin: 0 }}>
              ◈ ──────── ॐ ──────── ◈
            </Text>
          </Section>
          <Section style={{ padding: '24px 40px 32px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '11px', fontFamily: fontSans, margin: 0 }}>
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
