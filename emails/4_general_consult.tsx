import React from 'react';
import {
  Html, Head, Preview, Body, Container,
  Section, Row, Column, Img, Text, Button, Link, Hr,
} from '@react-email/components';

const IVORY       = '#FFFBF5';
const TERRA       = '#C2714F';
const TERRA_DEEP  = '#9A4E30';
const TERRA_LIGHT = '#FEF0E8';
const TERRA_TINT  = '#FDF5EE';
const DARK        = '#292219';
const GREY        = '#7B6E65';
const WHITE       = '#FFFFFF';
const fontSerif   = 'Georgia, "Times New Roman", serif';
const fontSans    = '"Helvetica Neue", Arial, sans-serif';

export default function GeneralConsultationNewCustomer() {
  return (
    <Html lang="en">
      <Head />
      <Preview>
        Since you joined us, here&apos;s what your chart is already telling us.
      </Preview>

      <Body style={{ backgroundColor: IVORY, margin: 0, padding: '40px 0', fontFamily: fontSans }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: WHITE, border: '1px solid #EDE4D8' }}>

          {/* HEADER */}
          <Section style={{ backgroundColor: TERRA, padding: '6px 0', textAlign: 'center' }} />
          <Section style={{ padding: '24px 40px 16px', textAlign: 'center' }}>
            &nbsp;
          </Section>

          {/* CONTEXT STRIP */}
          <Section style={{ padding: '0 40px 16px', textAlign: 'center' }}>
            <Text style={{ color: TERRA, fontSize: '12px', fontWeight: 'bold', fontFamily: fontSans, letterSpacing: '2px', textTransform: 'uppercase', margin: 0 }}>
              ◆ July 20 · ONLY 3 DAYS LEFT ◆
            </Text>
          </Section>

          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: '#EDE4D8', borderStyle: 'dashed', margin: 0 }} />
          </Section>

          {/* HEADLINE */}
          <Section style={{ padding: '28px 48px 8px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '15px', fontFamily: fontSerif, fontStyle: 'italic', margin: '0 0 10px 0' }}>
              Dear Rahul, your
            </Text>
            <Text style={{ color: TERRA_DEEP, fontSize: '26px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 10px 0', lineHeight: '1.3' }}>
              General Astrology Consultation is ready
            </Text>
            <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSans, margin: 0 }}>
              Based on your exact birth date, time, and place.
            </Text>
          </Section>

          <Section style={{ padding: '16px 40px 32px', textAlign: 'center' }}>
            <Button href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: TERRA, color: WHITE, fontWeight: 'bold', fontSize: '15px', padding: '14px 36px', textDecoration: 'none', display: 'inline-block' }}>
              Explore My Chart
            </Button>
          </Section>

          {/* INTRO PARAGRAPH */}
          <Section style={{ padding: '0 40px 32px', textAlign: 'center' }}>
            <Text style={{ color: DARK, fontSize: '14px', fontFamily: fontSerif, margin: '0 0 16px 0', lineHeight: '1.7' }}>
              Welcome to AstroVed. Every birth chart holds a blueprint — the timing of your career moves, the shape of your relationships, and the patterns behind your biggest decisions.
            </Text>
            <Text style={{ color: DARK, fontSize: '14px', fontFamily: fontSerif, margin: 0, lineHeight: '1.7' }}>
              This is the start of understanding yours. Let&apos;s walk through it together.
            </Text>
          </Section>

          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: '#EDE4D8', borderStyle: 'dashed', margin: 0 }} />
          </Section>

          {/* REVEALS */}
          <Section style={{ padding: '28px 40px 8px' }}>
            <Text style={{ color: TERRA, fontSize: '10px', fontWeight: 'bold', letterSpacing: '2.5px', textTransform: 'uppercase', margin: '0 0 8px 0' }}>
              ◆ WHAT THIS REVEALS
            </Text>
            <Text style={{ color: DARK, fontSize: '17px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 20px 0' }}>
              &nbsp;
            </Text>
          </Section>

          <Section style={{ padding: '0 40px 10px' }}>
            <Section style={{ backgroundColor: TERRA_LIGHT, padding: '18px 20px', borderLeft: `3px solid ${TERRA}` }}>
              <Row>
                <Column style={{ width: '32px', verticalAlign: 'middle' }}>
                  <Text style={{ color: TERRA, fontSize: '18px', fontWeight: 'bold', margin: 0 }}>✓</Text>
                </Column>
                <Column style={{ verticalAlign: 'middle' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 3px 0' }}>Which areas of your life need attention right now</Text>
                  <Text style={{ color: GREY, fontSize: '13px', margin: 0 }}>Career, finance, health, and relationships in one view</Text>
                </Column>
              </Row>
            </Section>
          </Section>

          <Section style={{ padding: '0 40px 10px' }}>
            <Section style={{ backgroundColor: TERRA_LIGHT, padding: '18px 20px', borderLeft: `3px solid ${TERRA}` }}>
              <Row>
                <Column style={{ width: '32px', verticalAlign: 'middle' }}>
                  <Text style={{ color: TERRA, fontSize: '18px', fontWeight: 'bold', margin: 0 }}>✓</Text>
                </Column>
                <Column style={{ verticalAlign: 'middle' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 3px 0' }}>Which planetary period (dasha) you&apos;re currently in</Text>
                  <Text style={{ color: GREY, fontSize: '13px', margin: 0 }}>What it means for the months ahead</Text>
                </Column>
              </Row>
            </Section>
          </Section>

          <Section style={{ padding: '0 40px 24px' }}>
            <Section style={{ backgroundColor: TERRA_LIGHT, padding: '18px 20px', borderLeft: `3px solid ${TERRA}` }}>
              <Row>
                <Column style={{ width: '32px', verticalAlign: 'middle' }}>
                  <Text style={{ color: TERRA, fontSize: '18px', fontWeight: 'bold', margin: 0 }}>✓</Text>
                </Column>
                <Column style={{ verticalAlign: 'middle' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 3px 0' }}>Personalized guidance for your exact chart</Text>
                  <Text style={{ color: GREY, fontSize: '13px', margin: 0 }}>Clear next steps, not vague predictions</Text>
                </Column>
              </Row>
            </Section>
          </Section>

          {/* CTA #2 */}
          <Section style={{ padding: '0 40px 32px', textAlign: 'center' }}>
            <Button href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: WHITE, color: TERRA_DEEP, fontWeight: 'bold', fontSize: '15px', padding: '13px 36px', textDecoration: 'none', display: 'inline-block', border: `2px solid ${TERRA}` }}>
              See My Full Picture
            </Button>
          </Section>

          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: '#EDE4D8', borderStyle: 'dashed', margin: 0 }} />
          </Section>

          {/* UNLOCK BOX */}
          <Section style={{ padding: '32px 40px' }}>
            <Section style={{ backgroundColor: TERRA_TINT, padding: '28px 28px', borderTop: `3px solid ${TERRA}`, textAlign: 'center' }}>
              <Text style={{ color: TERRA, fontSize: '11px', fontWeight: 'bold', letterSpacing: '2.5px', textTransform: 'uppercase', margin: '0 0 12px 0' }}>
                ✦ SOMETHING WORTH KNOWING
              </Text>
              <Text style={{ color: DARK, fontSize: '16px', fontFamily: fontSerif, fontStyle: 'italic', margin: '0 0 24px 0', lineHeight: '1.5' }}>
                &quot;Your current planetary period shifts on Nov 15 — here&apos;s what changes for you when it does.&quot;
              </Text>
              <Button href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
                style={{ backgroundColor: TERRA, color: WHITE, fontWeight: 'bold', fontSize: '14px', padding: '12px 28px', textDecoration: 'none', display: 'inline-block' }}>
                Unlock My Full Reading
              </Button>
            </Section>
          </Section>

          {/* DISCOUNT BADGE */}
          <Section style={{ padding: '0 40px 20px', textAlign: 'center' }}>
            <Text style={{ color: TERRA_DEEP, fontSize: '12px', fontWeight: 'bold', letterSpacing: '0.5px', border: `1.5px solid ${TERRA}`, display: 'inline-block', padding: '7px 22px', margin: 0, backgroundColor: TERRA_LIGHT }}>
              ✦ Welcome Offer: 25% Off Your First Reading ✦
            </Text>
          </Section>

          {/* CTA #3 */}
          <Section style={{ padding: '0 40px 16px', textAlign: 'center' }}>
            <Button href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: TERRA, color: WHITE, fontWeight: 'bold', fontSize: '15px', padding: '15px 44px', textDecoration: 'none', display: 'inline-block' }}>
              Start My Reading
            </Button>
          </Section>

          <Section style={{ padding: '8px 40px 24px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '12px', margin: 0 }}>
              Delivered in 72 hours · PDF on email · <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: GREY, textDecoration: 'underline' }}>See details</Link>
            </Text>
          </Section>

          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: '#EDE4D8', borderStyle: 'dashed', margin: 0 }} />
          </Section>

          {/* P.S. */}
          <Section style={{ padding: '24px 40px' }}>
            <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSerif, fontStyle: 'italic', margin: 0, lineHeight: '1.7' }}>
              P.S. This is just the beginning — we&apos;ll keep helping you understand what&apos;s ahead. <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: TERRA, textDecoration: 'underline' }}>Explore your chart here.</Link>
            </Text>
          </Section>

          {/* REMEDY UPSELL */}
          <Section style={{ padding: '0 32px 32px' }}>
            <Section style={{ backgroundColor: WHITE, padding: '24px', border: '1px solid #EDE4D8', borderTop: `3px solid ${TERRA}` }}>
              <Text style={{ color: DARK, fontSize: '14px', fontWeight: 'bold', margin: '0 0 8px 0' }}>
                Recommended Next Step: Personalized Kundli Remedy Consultation
              </Text>
              <Text style={{ color: GREY, fontSize: '14px', margin: '0 0 16px 0', lineHeight: '1.5' }}>
                A one-on-one session to walk through your remedies in detail.
              </Text>
              <Button
                href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
                style={{ backgroundColor: WHITE, color: TERRA_DEEP, fontWeight: 'bold', fontSize: '14px', padding: '10px 24px', textDecoration: 'none', display: 'inline-block', border: `1px solid ${TERRA}` }}
              >
                Book My Consultation
              </Button>
            </Section>
          </Section>

          {/* FOOTER */}
          <Section style={{ padding: '20px 40px', textAlign: 'center', borderTop: '1px solid #EDE4D8' }}>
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
