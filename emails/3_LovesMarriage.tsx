import React from 'react';
import {
  Html, Head, Preview, Body, Container,
  Section, Row, Column, Img, Text, Button, Link, Hr,
} from '@react-email/components';

// ── Golden Hour / Warm Amber palette ──────────────────────────────────────────
const CREAM       = '#FFF8EE';
const AMBER       = '#D97706';
const AMBER_DEEP  = '#B45309';
const AMBER_LIGHT = '#FFFBEB';
const AMBER_TINT  = '#FEF3C7';
const CORAL       = '#EA580C';
const DARK        = '#292524';
const GREY        = '#78716C';
const WHITE       = '#FFFFFF';
const fontSans    = '"Helvetica Neue", Arial, sans-serif';
const fontSerif   = 'Georgia, "Times New Roman", serif';

// RECURRING / EVERGREEN / PAID TRAFFIC — Love & Marriage offer
// Audience: broad — must work every month + cold paid traffic, no prior relationship assumed
export default function LovesMarriage() {
  return (
    <Html lang="en">
      <Head />
      <Preview>
        Wondering what the stars say about your relationships this month? Your Love &amp; Marriage reading is ready.
      </Preview>

      <Body style={{ backgroundColor: CREAM, margin: 0, padding: '32px 0', fontFamily: fontSans }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: CREAM }}>



          {/* URGENCY — amber pill, no specific one-time date claim */}
          <Section style={{ padding: '12px 40px 8px', textAlign: 'center' }}>
            <Text style={{ color: WHITE, fontSize: '11px', fontWeight: 'bold', letterSpacing: '1px', backgroundColor: AMBER, display: 'inline-block', padding: '6px 20px', borderRadius: '999px', margin: 0 }}>
              ★ This month&apos;s outlook is ready for Rahul
            </Text>
          </Section>

          {/* HEADLINE — curiosity hook, universally relatable, no brand assumption */}
          <Section style={{ padding: '20px 44px 6px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '14px', fontWeight: '300', margin: '0 0 8px 0', lineHeight: '2', letterSpacing: '0.3px' }}>
              Wondering what the stars say about your relationships right now?
            </Text>
            <Text style={{ color: AMBER_DEEP, fontSize: '27px', fontWeight: 'bold', fontFamily: fontSerif, margin: 0, lineHeight: '1.35' }}>
              Your Love &amp; Marriage Reading is ready.
            </Text>
          </Section>

          {/* TRUST SUBTEXT */}
          <Section style={{ padding: '8px 44px 24px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '13px', margin: 0, fontStyle: 'italic', lineHeight: '1.6' }}>
              Prepared from your birth chart — specific to you, not a generic forecast.
            </Text>
          </Section>

          {/* CTA #1 */}
          <Section style={{ padding: '0 40px 32px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: AMBER, color: WHITE, fontWeight: 'bold', fontSize: '15px', padding: '14px 40px', textDecoration: 'none', display: 'inline-block', borderRadius: '999px' }}
            >
              Check My Relationship Timing
            </Button>
          </Section>

          {/* REVEALS — floating white cards with amber top accent, star bullets */}
          <Section style={{ padding: '0 40px 8px' }}>
            <Text style={{ color: AMBER, fontSize: '10px', fontWeight: 'bold', letterSpacing: '2.5px', textTransform: 'uppercase', margin: '0 0 8px 0', textAlign: 'center' }}>
              ★ WHAT THIS READING COVERS
            </Text>
          </Section>

          {/* Card 1 — floating white card, amber top border */}
          <Section style={{ padding: '0 32px 12px' }}>
            <Section style={{ backgroundColor: WHITE, padding: '18px 20px', borderTop: `3px solid ${AMBER}` }}>
              <Row>
                <Column style={{ width: '28px', verticalAlign: 'top' }}>
                  <Text style={{ color: AMBER, fontSize: '18px', margin: 0, lineHeight: '1.3' }}>★</Text>
                </Column>
                <Column style={{ verticalAlign: 'top', paddingLeft: '10px' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 4px 0', lineHeight: '1.3' }}>Which months are best for commitment</Text>
                  <Text style={{ color: GREY, fontSize: '13px', margin: 0, lineHeight: '1.5' }}>Engagement, marriage, deepening a relationship</Text>
                </Column>
              </Row>
            </Section>
          </Section>

          {/* Card 2 */}
          <Section style={{ padding: '0 32px 12px' }}>
            <Section style={{ backgroundColor: WHITE, padding: '18px 20px', borderTop: `3px solid ${CORAL}` }}>
              <Row>
                <Column style={{ width: '28px', verticalAlign: 'top' }}>
                  <Text style={{ color: CORAL, fontSize: '18px', margin: 0, lineHeight: '1.3' }}>★</Text>
                </Column>
                <Column style={{ verticalAlign: 'top', paddingLeft: '10px' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 4px 0', lineHeight: '1.3' }}>Which periods need extra patience</Text>
                  <Text style={{ color: GREY, fontSize: '13px', margin: 0, lineHeight: '1.5' }}>Relationship friction windows to plan around</Text>
                </Column>
              </Row>
            </Section>
          </Section>

          {/* Card 3 */}
          <Section style={{ padding: '0 32px 24px' }}>
            <Section style={{ backgroundColor: WHITE, padding: '18px 20px', borderTop: `3px solid ${AMBER_DEEP}` }}>
              <Row>
                <Column style={{ width: '28px', verticalAlign: 'top' }}>
                  <Text style={{ color: AMBER_DEEP, fontSize: '18px', margin: 0, lineHeight: '1.3' }}>★</Text>
                </Column>
                <Column style={{ verticalAlign: 'top', paddingLeft: '10px' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 4px 0', lineHeight: '1.3' }}>Personal remedies for harmony</Text>
                  <Text style={{ color: GREY, fontSize: '13px', margin: 0, lineHeight: '1.5' }}>Specific to your Venus and 7th house</Text>
                </Column>
              </Row>
            </Section>
          </Section>

          {/* CTA #2 */}
          <Section style={{ padding: '0 40px 32px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: WHITE, color: AMBER_DEEP, fontWeight: 'bold', fontSize: '15px', padding: '13px 36px', textDecoration: 'none', display: 'inline-block', borderTop: `2px solid ${AMBER}`, borderRight: `2px solid ${AMBER}`, borderBottom: `2px solid ${AMBER}`, borderLeft: `2px solid ${AMBER}` }}
            >
              See My Marriage Prospects
            </Button>
          </Section>

          {/* UNLOCK — amber-tinted card, recurring-safe monthly framing */}
          <Section style={{ padding: '0 32px 28px' }}>
            <Section style={{ backgroundColor: AMBER_TINT, padding: '28px 28px', textAlign: 'center' }}>
              <Text style={{ color: AMBER_DEEP, fontSize: '10px', fontWeight: 'bold', letterSpacing: '2.5px', textTransform: 'uppercase', margin: '0 0 10px 0' }}>
                🔒 THIS MONTH&apos;S RELATIONSHIP SHIFT
              </Text>
              <Text style={{ color: DARK, fontSize: '17px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 8px 0', lineHeight: '1.4' }}>
                Venus changes signs on Nov 15
              </Text>
              <Text style={{ color: GREY, fontSize: '14px', margin: '0 0 20px 0', lineHeight: '1.65' }}>
                Each month, Venus&apos;s position directly shapes the emotional tone of your relationships and romantic opportunities. This month&apos;s shift into Aries creates a specific pattern in your 7th house — your reading explains what that means for you personally.
              </Text>
              <Button
                href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
                style={{ backgroundColor: AMBER, color: WHITE, fontWeight: 'bold', fontSize: '14px', padding: '12px 28px', textDecoration: 'none', display: 'inline-block', borderRadius: '999px' }}
              >
                Unlock My Romance Forecast
              </Button>
            </Section>
          </Section>

          {/* DISCOUNT BADGE — amber pill */}
          <Section style={{ padding: '0 40px 20px', textAlign: 'center' }}>
            <Text style={{ color: WHITE, fontSize: '12px', fontWeight: 'bold', letterSpacing: '0.5px', backgroundColor: AMBER_DEEP, display: 'inline-block', padding: '7px 22px', margin: 0 }}>
              ⟲ FLAT 25% OFF Today ⟲
            </Text>
          </Section>

          {/* CTA #3 */}
          <Section style={{ padding: '0 40px 16px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: AMBER, color: WHITE, fontWeight: 'bold', fontSize: '16px', padding: '16px 48px', textDecoration: 'none', display: 'inline-block', borderRadius: '999px' }}
            >
              Reveal My Venus Transits
            </Button>
          </Section>

          {/* REASSURANCE */}
          <Section style={{ padding: '8px 40px 28px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '12px', margin: 0 }}>
              Delivered in 72 hours · PDF on email ·{' '}
              <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: GREY, textDecoration: 'underline' }}>See details</Link>
            </Text>
          </Section>

          {/* P.S. — evergreen-safe, gentle nudge, no hard countdown */}
          <Section style={{ padding: '0 48px 32px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '13px', fontStyle: 'italic', margin: 0, lineHeight: '1.8' }}>
              P.S. Every month brings a new planetary picture for your relationships — this one is worth understanding before it passes.{' '}
              <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: AMBER_DEEP, textDecoration: 'underline' }}>Open your reading here.</Link>
            </Text>
          </Section>

          {/* FOOTER — centered, no border (only template with no footer divider) */}
          <Section style={{ padding: '0 40px 36px', textAlign: 'center' }}>
            <Text style={{ color: AMBER, fontSize: '13px', fontWeight: 'bold', margin: '0 0 4px 0' }}>AstroVed</Text>
            <Text style={{ color: GREY, fontSize: '11px', margin: '0 0 12px 0' }}>AstroVed.com Pvt Ltd</Text>
            <Text style={{ color: GREY, fontSize: '11px', margin: 0 }}>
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
