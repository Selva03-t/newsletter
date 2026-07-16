import React from 'react';
import {
  Html, Head, Preview, Body, Container,
  Section, Row, Column, Img, Text, Button, Link, Hr,
} from '@react-email/components';

// Modern Dashboard palette — white bg, amber + charcoal
const WHITE      = '#FFFFFF';
const CHARCOAL   = '#1F2937';
const AMBER      = '#B8860B';
const AMBERLIGHT = '#FDF8EC';
const GREY       = '#6B7280';
const DIVIDER    = '#E5E7EB';
const fontSans   = '"Helvetica Neue", Arial, sans-serif';

export default function CareerWealth() {
  return (
    <Html lang="en">
      <Head />
      <Preview>
        Your Career and Wealth reading is ready — Jupiter enters your 2nd house on Nov 15.
      </Preview>

      <Body style={{ backgroundColor: WHITE, margin: 0, padding: '40px 0', fontFamily: fontSans }}>
        <Container style={{ maxWidth: '640px', margin: '0 auto', backgroundColor: WHITE, borderTop: `1px solid ${DIVIDER}`, borderRight: `1px solid ${DIVIDER}`, borderBottom: `1px solid ${DIVIDER}`, borderLeft: `1px solid ${DIVIDER}` }}>



          {/* URGENCY STRIP — amber chip, left-aligned */}
          <Section style={{ padding: '20px 40px 0' }}>
            <Text
              style={{
                color: AMBER,
                fontSize: '11px',
                fontWeight: 'bold',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                backgroundColor: AMBERLIGHT,
                display: 'inline-block',
                padding: '5px 14px',
                margin: 0,
              }}
            >
              ◆ Nov 12 — 3 days left
            </Text>
          </Section>

          {/* HEADLINE — left-aligned, bold, tight tracking */}
          <Section style={{ padding: '20px 40px 4px' }}>
            <Text
              style={{
                color: CHARCOAL,
                fontSize: '13px',
                fontWeight: '400',
                margin: '0 0 6px 0',
                letterSpacing: '0.3px',
              }}
            >
              Dear Rahul,
            </Text>
            <Text
              style={{
                color: CHARCOAL,
                fontSize: '30px',
                fontWeight: 'bold',
                margin: 0,
                lineHeight: '1.15',
                letterSpacing: '-0.8px',
              }}
            >
              Your Career &amp; Wealth Reading is ready
            </Text>
          </Section>

          {/* TRUST SUBTEXT — left-aligned */}
          <Section style={{ padding: '8px 40px 28px' }}>
            <Text style={{ color: GREY, fontSize: '13px', margin: 0 }}>
              Prepared from your birth chart on file.
            </Text>
          </Section>

          {/* CTA #1 — charcoal fill, white text (primary) */}
          <Section style={{ padding: '0 40px 32px' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{
                backgroundColor: CHARCOAL,
                color: WHITE,
                fontWeight: 'bold',
                fontSize: '14px',
                padding: '14px 36px',
                textDecoration: 'none',
                display: 'inline-block',
                borderRadius: '4px',
                letterSpacing: '0.3px',
              }}
            >
              View My Wealth Timeline
            </Button>
          </Section>

          {/* DIVIDER */}
          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: DIVIDER, margin: 0 }} />
          </Section>

          {/* 3-COLUMN STAT BLOCK — the reveal rows */}
          <Section style={{ padding: '32px 40px 8px' }}>
            <Text
              style={{
                color: AMBER,
                fontSize: '10px',
                fontWeight: 'bold',
                letterSpacing: '2.5px',
                textTransform: 'uppercase',
                margin: '0 0 16px 0',
              }}
            >
              ◆ WHAT THIS REVEALS
            </Text>
            <Text
              style={{
                color: CHARCOAL,
                fontSize: '16px',
                fontWeight: 'bold',
                margin: '0 0 24px 0',
              }}
            >
              
            </Text>
          </Section>

          <Section style={{ padding: '0 40px 32px' }}>
            <Row>
              {/* Stat col 1 */}
              <Column style={{ width: '33%', paddingRight: '12px', verticalAlign: 'top', borderBottom: `2px solid ${AMBER}` }}>
                <Text style={{ color: AMBER, fontSize: '26px', fontWeight: 'bold', margin: '0 0 6px 0', lineHeight: '1' }}>01</Text>
                <Text style={{ color: CHARCOAL, fontSize: '14px', fontWeight: 'bold', margin: '0 0 4px 0', lineHeight: '1.3' }}>
                  Best months for career moves
                </Text>
                <Text style={{ color: GREY, fontSize: '12px', margin: '0 0 12px 0', lineHeight: '1.4' }}>
                  Promotions, job changes, launches
                </Text>
              </Column>
              {/* Stat col 2 */}
              <Column style={{ width: '33%', paddingLeft: '6px', paddingRight: '6px', verticalAlign: 'top', borderBottom: `2px solid ${AMBER}` }}>
                <Text style={{ color: AMBER, fontSize: '26px', fontWeight: 'bold', margin: '0 0 6px 0', lineHeight: '1' }}>02</Text>
                <Text style={{ color: CHARCOAL, fontSize: '14px', fontWeight: 'bold', margin: '0 0 4px 0', lineHeight: '1.3' }}>
                  Financial caution periods
                </Text>
                <Text style={{ color: GREY, fontSize: '12px', margin: '0 0 12px 0', lineHeight: '1.4' }}>
                  Avoid risky decisions in these windows
                </Text>
              </Column>
              {/* Stat col 3 */}
              <Column style={{ width: '33%', paddingLeft: '12px', verticalAlign: 'top', borderBottom: `2px solid ${AMBER}` }}>
                <Text style={{ color: AMBER, fontSize: '26px', fontWeight: 'bold', margin: '0 0 6px 0', lineHeight: '1' }}>03</Text>
                <Text style={{ color: CHARCOAL, fontSize: '14px', fontWeight: 'bold', margin: '0 0 4px 0', lineHeight: '1.3' }}>
                  Remedies for stability
                </Text>
                <Text style={{ color: GREY, fontSize: '12px', margin: '0 0 12px 0', lineHeight: '1.4' }}>
                  Specific to your wealth houses
                </Text>
              </Column>
            </Row>
          </Section>

          {/* CTA #2 — amber fill, charcoal text (secondary) */}
          <Section style={{ padding: '0 40px 32px' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{
                backgroundColor: AMBER,
                color: CHARCOAL,
                fontWeight: 'bold',
                fontSize: '14px',
                padding: '14px 36px',
                textDecoration: 'none',
                display: 'inline-block',
                borderRadius: '4px',
                letterSpacing: '0.3px',
              }}
            >
              Explore Income Opportunities
            </Button>
          </Section>

          {/* DIVIDER */}
          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: DIVIDER, margin: 0 }} />
          </Section>

          {/* UNLOCK — bordered rectangle, not filled dark box */}
          <Section style={{ padding: '32px 40px' }}>
            <Section style={{ borderTop: `1px solid ${CHARCOAL}`, borderRight: `1px solid ${CHARCOAL}`, borderBottom: `1px solid ${CHARCOAL}`, borderLeft: `1px solid ${CHARCOAL}`, backgroundColor: WHITE, padding: '28px 28px' }}>
              <Text
                style={{
                  color: AMBER,
                  fontSize: '10px',
                  fontWeight: 'bold',
                  letterSpacing: '2.5px',
                  textTransform: 'uppercase',
                  margin: '0 0 10px 0',
                }}
              >
                🔒 UNLOCK YOUR READING
              </Text>
              <Text
                style={{
                  color: CHARCOAL,
                  fontSize: '20px',
                  fontWeight: 'bold',
                  margin: '0 0 8px 0',
                  lineHeight: '1.3',
                  letterSpacing: '-0.3px',
                }}
              >
                Jupiter enters your 2nd house of wealth on Nov 15
              </Text>
              <Text style={{ color: GREY, fontSize: '14px', margin: '0 0 20px 0', lineHeight: '1.6' }}>
                This transit opens a window for financial growth that will not repeat for 12 years. Your reading shows exactly how to act on it before the window closes.
              </Text>
              <Button
                href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
                style={{
                  backgroundColor: CHARCOAL,
                  color: WHITE,
                  fontWeight: 'bold',
                  fontSize: '14px',
                  padding: '13px 32px',
                  textDecoration: 'none',
                  display: 'inline-block',
                  borderRadius: '4px',
                }}
              >
                Access Career Forecast
              </Button>
            </Section>
          </Section>

          {/* DISCOUNT BADGE — amber fill, white text, sharp chip */}
          <Section style={{ padding: '0 40px 24px' }}>
            <Text
              style={{
                color: WHITE,
                fontSize: '11px',
                fontWeight: 'bold',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                backgroundColor: AMBER,
                display: 'inline-block',
                padding: '6px 18px',
                margin: 0,
              }}
            >
              ⟲ FLAT 25% OFF Today ⟲
            </Text>
          </Section>

          {/* CTA #3 — charcoal primary */}
          <Section style={{ padding: '0 40px 16px' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{
                backgroundColor: CHARCOAL,
                color: WHITE,
                fontWeight: 'bold',
                fontSize: '15px',
                padding: '16px 44px',
                textDecoration: 'none',
                display: 'inline-block',
                borderRadius: '4px',
                letterSpacing: '0.3px',
              }}
            >
              Reveal Financial Caution Periods
            </Button>
          </Section>

          {/* REASSURANCE — left-aligned */}
          <Section style={{ padding: '8px 40px 28px' }}>
            <Text style={{ color: GREY, fontSize: '12px', margin: 0 }}>
              Delivered in 72 hours · PDF on email ·{' '}
              <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: GREY, textDecoration: 'underline' }}>
                See details
              </Link>
            </Text>
          </Section>

          {/* DIVIDER */}
          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: DIVIDER, margin: 0 }} />
          </Section>

          {/* P.S. — left-aligned */}
          <Section style={{ padding: '24px 40px' }}>
            <Text style={{ color: GREY, fontSize: '13px', fontStyle: 'italic', margin: 0, lineHeight: '1.6' }}>
              P.S. Only 3 days left before Jupiter changes position on Nov 15. This directly affects your wealth house.{' '}
              <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: CHARCOAL, textDecoration: 'underline' }}>
                Open your reading here.
              </Link>
            </Text>
          </Section>

          {/* FOOTER — left-aligned, thin charcoal top border */}
          <Section style={{ padding: '20px 40px', borderTop: `1px solid ${CHARCOAL}` }}>
            <Text style={{ color: CHARCOAL, fontSize: '13px', fontWeight: 'bold', margin: '0 0 4px 0' }}>AstroVed</Text>
            <Text style={{ color: GREY, fontSize: '11px', margin: '0 0 10px 0' }}>AstroVed.com Pvt Ltd</Text>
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
