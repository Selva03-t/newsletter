import React from 'react';
import {
  Html, Head, Preview, Body, Container,
  Section, Row, Column, Img, Text, Button, Link, Hr,
} from '@react-email/components';

// Alert Purple palette
const LAVENDER = '#EDE9F7';
const PURPLE_BRIGHT = '#6D28D9';
const PURPLE_DEEP = '#4C1D95';
const PURPLE_DARK = '#3B0F70';
const GOLD = '#D4AF37';
const WHITE = '#FFFFFF';
const DARK = '#1F2937';
const GREY = '#6B7280';
const CREAM = '#F4E9C9';
const CARD_LAVENDER = '#F3F0FC';
const fontSans = '"Helvetica Neue", Arial, sans-serif';
const fontSerif = 'Georgia, "Times New Roman", serif';

export default function SadeSati() {
  return (
    <Html lang="en">
      <Head />
      <Preview>
        Saturn's 7.5-year transit is affecting your chart right now — your personal Sade Sati reading is ready.
      </Preview>

      <Body style={{ backgroundColor: LAVENDER, margin: 0, padding: '32px 0', fontFamily: fontSans }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: LAVENDER }}>



          {/* URGENCY STRIP — no border, diamond glyphs */}
          <Section style={{ padding: '4px 40px 20px', textAlign: 'center' }}>
            <Text style={{ color: PURPLE_BRIGHT, fontSize: '12px', fontWeight: 'bold', fontFamily: fontSans, letterSpacing: '2px', textTransform: 'uppercase', margin: 0 }}>
              ◆ July 20 · ONLY 3 DAYS LEFT ◆
            </Text>
          </Section>

          {/* HEADLINE */}
          <Section style={{ padding: '0 40px 8px', textAlign: 'center' }}>
            <Text style={{ color: DARK, fontSize: '18px', fontWeight: '400', margin: '0 0 6px 0', lineHeight: '1.4' }}>
              Dear Rahul, your
            </Text>
            <Text style={{ color: PURPLE_DEEP, fontSize: '26px', fontWeight: 'bold', margin: 0, lineHeight: '1.3' }}>
              Sade Sati Reading is ready
            </Text>
          </Section>

          {/* TRUST SUBTEXT */}
          <Section style={{ padding: '8px 40px 24px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '13px', margin: 0, fontStyle: 'italic' }}>
              Prepared from your birth chart on file.
            </Text>
          </Section>

          {/* CTA #1 */}
          <Section style={{ padding: '0 40px 32px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: PURPLE_BRIGHT, color: WHITE, fontWeight: 'bold', fontSize: '15px', padding: '14px 36px', textDecoration: 'none', display: 'inline-block', borderRadius: '6px' }}
            >
              Open My Reading
            </Button>
          </Section>

          {/* WHITE REVEAL CARD */}
          <Section style={{ padding: '0 32px 24px' }}>
            <Section style={{ backgroundColor: WHITE, padding: '28px 28px', borderTop: '1px solid #D8D0F0', borderRight: '1px solid #D8D0F0', borderBottom: '1px solid #D8D0F0', borderLeft: '1px solid #D8D0F0' }}>
              <Text style={{ color: PURPLE_BRIGHT, fontSize: '10px', fontWeight: 'bold', letterSpacing: '2.5px', textTransform: 'uppercase', margin: '0 0 8px 0' }}>
                ◆ WHAT THIS REVEALS
              </Text>
              <Text style={{ color: DARK, fontSize: '17px', fontWeight: 'bold', margin: '0 0 20px 0', lineHeight: '1.4' }}>

              </Text>

              {/* Reveal Row 1 */}
              <Section style={{ borderLeft: `3px solid ${PURPLE_BRIGHT}`, backgroundColor: CARD_LAVENDER, padding: '14px 16px', marginBottom: '10px' }}>
                <Row>
                  <Column style={{ width: '24px', verticalAlign: 'top' }}>
                    <Text style={{ color: PURPLE_BRIGHT, fontSize: '15px', margin: 0 }}>✓</Text>
                  </Column>
                  <Column style={{ verticalAlign: 'top', paddingLeft: '8px' }}>
                    <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', margin: '0 0 2px 0' }}>Which months are hardest for you</Text>
                    <Text style={{ color: GREY, fontSize: '13px', margin: 0 }}>Peak-intensity phase timing →</Text>
                  </Column>
                </Row>
              </Section>

              {/* Reveal Row 2 */}
              <Section style={{ borderLeft: `3px solid ${PURPLE_BRIGHT}`, backgroundColor: CARD_LAVENDER, padding: '14px 16px', marginBottom: '10px' }}>
                <Row>
                  <Column style={{ width: '24px', verticalAlign: 'top' }}>
                    <Text style={{ color: PURPLE_BRIGHT, fontSize: '15px', margin: 0 }}>✓</Text>
                  </Column>
                  <Column style={{ verticalAlign: 'top', paddingLeft: '8px' }}>
                    <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', margin: '0 0 2px 0' }}>Which decisions need extra caution</Text>
                    <Text style={{ color: GREY, fontSize: '13px', margin: 0 }}>Career, finance, and relationship risk windows →</Text>
                  </Column>
                </Row>
              </Section>

              {/* Reveal Row 3 */}
              <Section style={{ borderLeft: `3px solid ${PURPLE_BRIGHT}`, backgroundColor: CARD_LAVENDER, padding: '14px 16px' }}>
                <Row>
                  <Column style={{ width: '24px', verticalAlign: 'top' }}>
                    <Text style={{ color: PURPLE_BRIGHT, fontSize: '15px', margin: 0 }}>✓</Text>
                  </Column>
                  <Column style={{ verticalAlign: 'top', paddingLeft: '8px' }}>
                    <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', margin: '0 0 2px 0' }}>Personal remedies for your chart</Text>
                    <Text style={{ color: GREY, fontSize: '13px', margin: 0 }}>Puja, gemstones, precautions specific to you →</Text>
                  </Column>
                </Row>
              </Section>
            </Section>
          </Section>

          {/* CTA #2 — Sade Sati Consultation */}
          <Section style={{ padding: '0 40px 8px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/AstrologerScheduler.aspx?id=115&promo=SL_MM_LAC"
              style={{ backgroundColor: PURPLE_BRIGHT, color: WHITE, fontWeight: 'bold', fontSize: '14px', padding: '13px 36px', textDecoration: 'none', display: 'inline-block', borderRadius: '6px' }}
            >
              Book Sade Sati Consultation
            </Button>
            <Text style={{ color: GREY, fontSize: '11px', fontFamily: fontSans, fontStyle: 'italic', margin: '8px 0 0 0' }}>
              Speak with a certified Vedic astrologer about your Saturn transit
            </Text>
          </Section>

          {/* DARK UNLOCK BOX — only dark fill in this template */}
          <Section style={{ padding: '0 32px 28px' }}>
            <Section style={{ backgroundColor: PURPLE_DARK, padding: '28px 28px' }}>
              <Text style={{ color: GOLD, fontSize: '10px', fontWeight: 'bold', letterSpacing: '2.5px', textTransform: 'uppercase', margin: '0 0 10px 0', textAlign: 'center' }}>
                🔒 UNLOCK YOUR READING
              </Text>
              <Text style={{ color: WHITE, fontSize: '15px', fontFamily: fontSerif, lineHeight: '1.75', textAlign: 'center', margin: '0 0 20px 0' }}>
                After 7.5 years, Saturn enters your Aries — on Nov 15. The months immediately before and after this shift are the most consequential of your Sade Sati. Your reading maps exactly what to do now.
              </Text>
              <Section style={{ textAlign: 'center' }}>
                <Button
                  href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
                  style={{ backgroundColor: 'transparent', color: GOLD, fontWeight: 'bold', fontSize: '14px', padding: '11px 28px', textDecoration: 'none', display: 'inline-block', borderTop: `1px solid ${GOLD}`, borderRight: `1px solid ${GOLD}`, borderBottom: `1px solid ${GOLD}`, borderLeft: `1px solid ${GOLD}` }}
                >
                  Unlock Reading
                </Button>
              </Section>
            </Section>
          </Section>

          {/* DISCOUNT BADGE — white pill, gold border */}
          <Section style={{ padding: '0 40px 20px', textAlign: 'center' }}>
            <Text style={{ color: GOLD, fontSize: '12px', fontWeight: 'bold', letterSpacing: '1.5px', textTransform: 'uppercase', backgroundColor: WHITE, borderTop: `1px solid ${GOLD}`, borderRight: `1px solid ${GOLD}`, borderBottom: `1px solid ${GOLD}`, borderLeft: `1px solid ${GOLD}`, display: 'inline-block', padding: '6px 20px', margin: 0 }}>
              ⟲ FLAT 25% OFF Today ⟲
            </Text>
          </Section>

          {/* CTA #3 — Saturn Remedy */}
          <Section style={{ padding: '0 40px 8px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/dosha-pariharam/?promo=SL_MM_Dosha_Remedies"
              style={{ backgroundColor: PURPLE_DARK, color: GOLD, fontWeight: 'bold', fontSize: '15px', padding: '14px 40px', textDecoration: 'none', display: 'inline-block', borderRadius: '6px', borderTop: `1px solid ${GOLD}`, borderRight: `1px solid ${GOLD}`, borderBottom: `1px solid ${GOLD}`, borderLeft: `1px solid ${GOLD}` }}
            >
              Get My Remedy Plan
            </Button>
            <Text style={{ color: GREY, fontSize: '11px', fontFamily: fontSans, fontStyle: 'italic', margin: '8px 0 0 0' }}>
              Personalized puja &amp; pariharam to ease Saturn's influence
            </Text>
          </Section>

          {/* REASSURANCE */}
          <Section style={{ padding: '8px 40px 24px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '12px', margin: 0 }}>
              Delivered in 72 hours · PDF on email ·{' '}
              <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: GREY, textDecoration: 'underline' }}>See details</Link>
            </Text>
          </Section>

          <Hr style={{ borderColor: '#D8D0F0', margin: '0 40px' }} />

          {/* P.S. */}
          <Section style={{ padding: '20px 40px' }}>
            <Text style={{ color: GREY, fontSize: '13px', fontStyle: 'italic', margin: 0, lineHeight: '1.6' }}>
              P.S. Only 3 days left before Saturn changes position on Nov 15. This affects your chart directly.{' '}
              <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: PURPLE_BRIGHT, textDecoration: 'underline' }}>Open your reading here.</Link>
            </Text>
          </Section>

          {/* FOOTER */}
          <Section style={{ padding: '20px 40px', textAlign: 'center', borderTop: `1px solid #D8D0F0` }}>
            <Text style={{ color: PURPLE_DEEP, fontSize: '13px', fontWeight: 'bold', margin: '0 0 4px 0' }}>AstroVed</Text>
            <Text style={{ color: GREY, fontSize: '11px', margin: '0 0 10px 0' }}>AstroVed.com Pvt Ltd</Text>
            <Text style={{ color: GREY, fontSize: '11px', margin: 0 }}>
              <Link href="https://www.astroved.com/unsubscribe" style={{ color: PURPLE_BRIGHT, textDecoration: 'underline' }}>Unsubscribe</Link>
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
