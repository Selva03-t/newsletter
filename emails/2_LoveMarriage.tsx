import React from 'react';
import {
  Html, Head, Preview, Body, Container,
  Section, Row, Column, Img, Text, Button, Link, Hr,
} from '@react-email/components';

const NAVY     = '#0B162C';
const GOLD     = '#D4AF37';
const CREAM    = '#F4E9C9';
const OFFWHITE = '#F8F6F1';
const WHITE    = '#FFFFFF';
const MUTED    = '#6B7280';
const CARDGOLD = '#FBF6E9';
const fontStack = 'Georgia, "Times New Roman", serif';
const sansStack = '"Helvetica Neue", Arial, sans-serif';

export default function LoveMarriage() {
  return (
    <Html lang="en">
      <Head />
      <Preview>
        Your Love &amp; Marriage reading is ready — Venus changes signs soon, directly affecting your relationship house.
      </Preview>
      <Body style={{ backgroundColor: OFFWHITE, margin: 0, padding: '32px 0', fontFamily: fontStack }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: WHITE, borderTop: `1px solid ${NAVY}`, borderRight: `1px solid ${NAVY}`, borderBottom: `1px solid ${NAVY}`, borderLeft: `1px solid ${NAVY}` }}>

          {/* HEADER WORDMARK */}
          <Section style={{ backgroundColor: NAVY, padding: '20px 40px', textAlign: 'center', borderBottom: `3px solid ${GOLD}` }}>
            <Img
              src="https://cdn.astroved.com/images/images-av/AstroVed-Logo.svg"
              alt="AstroVed"
              width="160"
              style={{ display: 'block', margin: '0 auto' }}
            />
          </Section>

          {/* URGENCY STRIP */}
          <Section style={{ backgroundColor: OFFWHITE, padding: '12px 40px', textAlign: 'center' }}>
            <Text style={{ color: GOLD, fontSize: '11px', fontFamily: sansStack, fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase', margin: 0 }}>
              ◆ Nov 12 · ONLY 3 DAYS LEFT ◆
            </Text>
          </Section>

          {/* HEADLINE */}
          <Section style={{ padding: '32px 40px 8px', textAlign: 'center' }}>
            <Text style={{ color: NAVY, fontSize: '18px', fontFamily: fontStack, margin: '0 0 6px 0', lineHeight: '1.4' }}>
              Dear Rahul, your
            </Text>
            <Text style={{ color: GOLD, fontSize: '26px', fontWeight: 'bold', fontFamily: fontStack, margin: 0, lineHeight: '1.3' }}>
              Love &amp; Marriage Reading is ready
            </Text>
          </Section>

          {/* TRUST SUBTEXT */}
          <Section style={{ padding: '8px 40px 24px', textAlign: 'center' }}>
            <Text style={{ color: MUTED, fontSize: '13px', fontFamily: sansStack, margin: 0, fontStyle: 'italic' }}>
              Prepared from your birth chart on file.
            </Text>
          </Section>

          {/* CTA #1 */}
          <Section style={{ padding: '0 40px 32px', textAlign: 'center' }}>
            <Button href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: GOLD, color: NAVY, fontWeight: 'bold', fontSize: '15px', fontFamily: sansStack, padding: '14px 36px', textDecoration: 'none', display: 'inline-block', borderRadius: '4px' }}>
              Open My Reading
            </Button>
          </Section>

          <Hr style={{ borderColor: '#E5E0D8', margin: '0 40px' }} />

          {/* BENEFIT CARD */}
          <Section style={{ padding: '32px 40px' }}>
            <Section style={{ borderTop: `3px solid ${GOLD}`, borderRight: `1px solid ${NAVY}`, borderBottom: `1px solid ${NAVY}`, borderLeft: `1px solid ${NAVY}`, backgroundColor: WHITE, padding: '28px' }}>
              <Text style={{ color: GOLD, fontSize: '10px', fontFamily: sansStack, fontWeight: 'bold', letterSpacing: '2.5px', textTransform: 'uppercase', margin: '0 0 10px 0' }}>
                ◆ WHAT THIS REVEALS
              </Text>
              <Text style={{ color: NAVY, fontSize: '17px', fontWeight: 'bold', fontFamily: fontStack, margin: '0 0 20px 0', lineHeight: '1.4' }}>
               
              </Text>

              <Section style={{ borderLeft: `3px solid ${GOLD}`, backgroundColor: CARDGOLD, padding: '14px 16px', marginBottom: '12px' }}>
                <Row>
                  <Column style={{ width: '24px', verticalAlign: 'top' }}>
                    <Text style={{ color: GOLD, fontSize: '16px', margin: 0, fontFamily: sansStack }}>✓</Text>
                  </Column>
                  <Column style={{ verticalAlign: 'top', paddingLeft: '8px' }}>
                    <Text style={{ color: NAVY, fontSize: '15px', fontWeight: 'bold', fontFamily: fontStack, margin: '0 0 2px 0' }}>Which months are best for commitment</Text>
                    <Text style={{ color: MUTED, fontSize: '13px', fontFamily: sansStack, margin: 0 }}>Engagement, marriage, moving in together →</Text>
                  </Column>
                </Row>
              </Section>

              <Section style={{ borderLeft: `3px solid ${GOLD}`, backgroundColor: CARDGOLD, padding: '14px 16px', marginBottom: '12px' }}>
                <Row>
                  <Column style={{ width: '24px', verticalAlign: 'top' }}>
                    <Text style={{ color: GOLD, fontSize: '16px', margin: 0, fontFamily: sansStack }}>✓</Text>
                  </Column>
                  <Column style={{ verticalAlign: 'top', paddingLeft: '8px' }}>
                    <Text style={{ color: NAVY, fontSize: '15px', fontWeight: 'bold', fontFamily: fontStack, margin: '0 0 2px 0' }}>Which periods need extra patience</Text>
                    <Text style={{ color: MUTED, fontSize: '13px', fontFamily: sansStack, margin: 0 }}>Relationship friction windows to plan around →</Text>
                  </Column>
                </Row>
              </Section>

              <Section style={{ borderLeft: `3px solid ${GOLD}`, backgroundColor: CARDGOLD, padding: '14px 16px' }}>
                <Row>
                  <Column style={{ width: '24px', verticalAlign: 'top' }}>
                    <Text style={{ color: GOLD, fontSize: '16px', margin: 0, fontFamily: sansStack }}>✓</Text>
                  </Column>
                  <Column style={{ verticalAlign: 'top', paddingLeft: '8px' }}>
                    <Text style={{ color: NAVY, fontSize: '15px', fontWeight: 'bold', fontFamily: fontStack, margin: '0 0 2px 0' }}>Personal remedies for harmony</Text>
                    <Text style={{ color: MUTED, fontSize: '13px', fontFamily: sansStack, margin: 0 }}>Specific to your Venus and 7th house →</Text>
                  </Column>
                </Row>
              </Section>
            </Section>
          </Section>

          {/* CTA #2 */}
          <Section style={{ padding: '0 40px 32px', textAlign: 'center' }}>
            <Button href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: NAVY, color: WHITE, fontWeight: 'bold', fontSize: '15px', fontFamily: sansStack, padding: '14px 36px', textDecoration: 'none', display: 'inline-block', borderRadius: '4px' }}>
              Show Me My Reading
            </Button>
          </Section>

          {/* DARK UNLOCK BOX */}
          <Section style={{ padding: '0 40px 32px' }}>
            <Section style={{ backgroundColor: NAVY, padding: '28px', borderTop: `1px solid ${GOLD}`, borderRight: `1px solid ${GOLD}`, borderBottom: `1px solid ${GOLD}`, borderLeft: `1px solid ${GOLD}` }}>
              <Text style={{ color: GOLD, fontSize: '10px', fontFamily: sansStack, fontWeight: 'bold', letterSpacing: '2.5px', textTransform: 'uppercase', margin: '0 0 12px 0', textAlign: 'center' }}>
                🔒 UNLOCK YOUR READING
              </Text>
              <Text style={{ color: CREAM, fontSize: '15px', fontFamily: fontStack, lineHeight: '1.7', textAlign: 'center', margin: '0 0 20px 0' }}>
                Venus changes signs on Nov 15, directly affecting your relationship house. The shift resets the emotional tone of your closest bonds — your reading identifies the exact window of opportunity this creates for you.
              </Text>
              <Section style={{ textAlign: 'center' }}>
                <Button href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
                  style={{ backgroundColor: GOLD, color: NAVY, fontWeight: 'bold', fontSize: '14px', fontFamily: sansStack, padding: '12px 32px', textDecoration: 'none', display: 'inline-block', borderRadius: '4px' }}>
                  Unlock Reading
                </Button>
              </Section>
            </Section>
          </Section>

          {/* DISCOUNT BADGE */}
          <Section style={{ padding: '0 40px 24px', textAlign: 'center' }}>
            <Text style={{ color: GOLD, fontSize: '12px', fontFamily: sansStack, fontWeight: 'bold', letterSpacing: '1.5px', textTransform: 'uppercase', borderTop: `1px solid ${GOLD}`, borderRight: `1px solid ${GOLD}`, borderBottom: `1px solid ${GOLD}`, borderLeft: `1px solid ${GOLD}`, display: 'inline-block', padding: '6px 20px', margin: 0 }}>
              ⟲ FLAT 25% OFF Today ⟲
            </Text>
          </Section>

          {/* CTA #3 */}
          <Section style={{ padding: '0 40px 16px', textAlign: 'center' }}>
            <Button href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: GOLD, color: NAVY, fontWeight: 'bold', fontSize: '16px', fontFamily: sansStack, padding: '16px 40px', textDecoration: 'none', display: 'inline-block', borderRadius: '4px' }}>
              Get My Reading Now
            </Button>
          </Section>

          {/* REASSURANCE */}
          <Section style={{ padding: '8px 40px 24px', textAlign: 'center' }}>
            <Text style={{ color: MUTED, fontSize: '12px', fontFamily: sansStack, margin: 0 }}>
              Delivered in 72 hours · PDF on email ·{' '}
              <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: MUTED, textDecoration: 'underline' }}>See details</Link>
            </Text>
          </Section>

          <Hr style={{ borderColor: '#E5E0D8', margin: '0 40px' }} />

          {/* P.S. */}
          <Section style={{ padding: '20px 40px' }}>
            <Text style={{ color: MUTED, fontSize: '13px', fontFamily: fontStack, fontStyle: 'italic', margin: 0, lineHeight: '1.6' }}>
              P.S. Only 3 days left before Venus changes signs on Nov 15. This affects your relationship house directly.{' '}
              <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: NAVY, textDecoration: 'underline' }}>Open your reading here.</Link>
            </Text>
          </Section>

          {/* FOOTER */}
          <Section style={{ backgroundColor: NAVY, padding: '24px 40px', textAlign: 'center', borderTop: `3px solid ${GOLD}` }}>
            <Text style={{ color: GOLD, fontSize: '14px', fontFamily: fontStack, fontWeight: 'bold', margin: '0 0 6px 0' }}>AstroVed</Text>
            <Text style={{ color: CREAM, fontSize: '11px', fontFamily: sansStack, margin: '0 0 12px 0' }}>
              AstroVed.com Pvt Ltd
            </Text>
            <Text style={{ color: CREAM, fontSize: '11px', fontFamily: sansStack, margin: 0 }}>
              <Link href="https://www.astroved.com/unsubscribe" style={{ color: CREAM, textDecoration: 'underline' }}>Unsubscribe</Link>
              {'  ·  '}
              <Link href="https://www.astroved.com/privacy-policy" style={{ color: CREAM, textDecoration: 'underline' }}>Privacy Policy</Link>
              {'  ·  '}
              <Link href="https://www.astroved.com/" style={{ color: CREAM, textDecoration: 'underline' }}>View in Browser</Link>
            </Text>
          </Section>

        </Container>
      </Body>
    </Html>
  );
}
