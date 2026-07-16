import React from 'react';
import {
  Html, Head, Preview, Body, Container,
  Section, Row, Column, Img, Text, Button, Link, Hr,
} from '@react-email/components';

// ── Warm Terracotta palette ────────────────────────────────────────────────────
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

// NEW CUSTOMER NURTURE — General Consultation offer · Warm welcome, discovery tone
// Audience: 0–30 day new customers — NO absence/lapse language
export default function GeneralConsultations() {
  return (
    <Html lang="en">
      <Head />
      <Preview>
        Since you joined us — here&apos;s what your chart is already telling us. Your General Consultation reading is ready.
      </Preview>

      <Body style={{ backgroundColor: IVORY, margin: 0, padding: '40px 0', fontFamily: fontSans }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: WHITE, borderTop: '1px solid #EDE4D8', borderRight: '1px solid #EDE4D8', borderBottom: '1px solid #EDE4D8', borderLeft: '1px solid #EDE4D8' }}>

          {/* HEADER — terracotta top accent */}
          <Section style={{ backgroundColor: TERRA, padding: '6px 0', textAlign: 'center' }} />
          <Section style={{ padding: '24px 40px 20px', textAlign: 'center' }}>
            
          </Section>

          {/* URGENCY STRIP — italic centered, terracotta, no glyphs */}
          <Section style={{ padding: '0 40px 16px', textAlign: 'center' }}>
            <Text style={{ color: TERRA, fontSize: '12px', fontStyle: 'italic', fontFamily: fontSerif, letterSpacing: '0.3px', margin: 0 }}>
              Your reading is ready — Nov 12
            </Text>
          </Section>

          {/* DASHED RULE */}
          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: '#EDE4D8', borderStyle: 'dashed', margin: 0 }} />
          </Section>

          {/* HEADLINE — warm welcome, new customer tone (NO "welcome back") */}
          <Section style={{ padding: '28px 48px 8px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '14px', fontFamily: fontSerif, fontWeight: '400', margin: '0 0 8px 0', lineHeight: '1.5' }}>
              Since you joined us, Rahul —
            </Text>
            <Text style={{ color: TERRA_DEEP, fontSize: '26px', fontWeight: 'bold', fontFamily: fontSerif, margin: 0, lineHeight: '1.3' }}>
              here&apos;s what your chart is already telling us.
            </Text>
          </Section>

          {/* TRUST SUBTEXT */}
          <Section style={{ padding: '10px 48px 20px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSerif, fontStyle: 'italic', margin: 0, lineHeight: '1.55' }}>
              Your General Consultation reading has been prepared from your birth chart on file — this is just the beginning of what we can show you.
            </Text>
          </Section>

          {/* DASHED RULE */}
          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: '#EDE4D8', borderStyle: 'dashed', margin: 0 }} />
          </Section>

          {/* CTA #1 — discovery language */}
          <Section style={{ padding: '24px 40px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: TERRA, color: WHITE, fontWeight: 'bold', fontSize: '15px', fontFamily: fontSans, padding: '14px 36px', textDecoration: 'none', display: 'inline-block', borderRadius: '6px' }}
            >
              Map My Current Life Phase
            </Button>
          </Section>

          {/* DASHED RULE */}
          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: '#EDE4D8', borderStyle: 'dashed', margin: 0 }} />
          </Section>

          {/* REVEALS — full-width tile layout */}
          <Section style={{ padding: '28px 40px 8px' }}>
            <Text style={{ color: TERRA, fontSize: '10px', fontWeight: 'bold', letterSpacing: '2.5px', textTransform: 'uppercase', fontFamily: fontSans, margin: '0 0 8px 0' }}>
              ◆ WHAT YOUR READING EXPLORES
            </Text>
            <Text style={{ color: DARK, fontSize: '17px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 20px 0', lineHeight: '1.4' }}>
            
            </Text>
          </Section>

          {/* Tile 1 */}
          <Section style={{ padding: '0 40px 10px' }}>
            <Section style={{ backgroundColor: TERRA_LIGHT, padding: '18px 20px', borderRadius: '6px' }}>
              <Row>
                <Column style={{ width: '44px', verticalAlign: 'middle' }}>
                  <Text style={{ color: WHITE, backgroundColor: TERRA, fontSize: '13px', fontWeight: 'bold', margin: 0, padding: '5px 8px', textAlign: 'center', borderRadius: '4px', display: 'inline-block' }}>01</Text>
                </Column>
                <Column style={{ verticalAlign: 'middle', paddingLeft: '14px' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 3px 0' }}>Which areas of life need attention now</Text>
                  <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSans, margin: 0 }}>Career, finance, health, and relationships — all in one view</Text>
                </Column>
              </Row>
            </Section>
          </Section>

          {/* Tile 2 */}
          <Section style={{ padding: '0 40px 10px' }}>
            <Section style={{ backgroundColor: TERRA_LIGHT, padding: '18px 20px', borderRadius: '6px' }}>
              <Row>
                <Column style={{ width: '44px', verticalAlign: 'middle' }}>
                  <Text style={{ color: WHITE, backgroundColor: TERRA, fontSize: '13px', fontWeight: 'bold', margin: 0, padding: '5px 8px', textAlign: 'center', borderRadius: '4px', display: 'inline-block' }}>02</Text>
                </Column>
                <Column style={{ verticalAlign: 'middle', paddingLeft: '14px' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 3px 0' }}>Which planetary period you are in</Text>
                  <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSans, margin: 0 }}>Your current dasha and what it means for the months ahead</Text>
                </Column>
              </Row>
            </Section>
          </Section>

          {/* Tile 3 */}
          <Section style={{ padding: '0 40px 24px' }}>
            <Section style={{ backgroundColor: TERRA_LIGHT, padding: '18px 20px', borderRadius: '6px' }}>
              <Row>
                <Column style={{ width: '44px', verticalAlign: 'middle' }}>
                  <Text style={{ color: WHITE, backgroundColor: TERRA, fontSize: '13px', fontWeight: 'bold', margin: 0, padding: '5px 8px', textAlign: 'center', borderRadius: '4px', display: 'inline-block' }}>03</Text>
                </Column>
                <Column style={{ verticalAlign: 'middle', paddingLeft: '14px' }}>
                  <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 3px 0' }}>Personalized guidance for your chart</Text>
                  <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSans, margin: 0 }}>Clear next steps, not vague predictions</Text>
                </Column>
              </Row>
            </Section>
          </Section>

          {/* CTA #2 — curiosity-driven */}
          <Section style={{ padding: '0 40px 28px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: WHITE, color: TERRA_DEEP, fontWeight: 'bold', fontSize: '15px', fontFamily: fontSans, padding: '13px 36px', textDecoration: 'none', display: 'inline-block', borderTop: `2px solid ${TERRA}`, borderRight: `2px solid ${TERRA}`, borderBottom: `2px solid ${TERRA}`, borderLeft: `2px solid ${TERRA}` }}
            >
              Review My Planetary Periods
            </Button>
          </Section>

          {/* DASHED RULE */}
          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: '#EDE4D8', borderStyle: 'dashed', margin: 0 }} />
          </Section>

          {/* UNLOCK — terracotta tinted card, discovery framing (not fear) */}
          <Section style={{ padding: '28px 40px' }}>
            <Section style={{ backgroundColor: TERRA_TINT, padding: '28px 28px', borderTop: `3px solid ${TERRA}` }}>
              <Text style={{ color: TERRA, fontSize: '10px', fontWeight: 'bold', letterSpacing: '2.5px', textTransform: 'uppercase', fontFamily: fontSans, margin: '0 0 10px 0', textAlign: 'center' }}>
                🔒 SOMETHING INTERESTING IN YOUR CHART
              </Text>
              <Text style={{ color: DARK, fontSize: '17px', fontWeight: 'bold', fontFamily: fontSerif, textAlign: 'center', margin: '0 0 8px 0', lineHeight: '1.4' }}>
                Your current planetary period shifts on Nov 15
              </Text>
              <Text style={{ color: GREY, fontSize: '14px', fontFamily: fontSans, textAlign: 'center', margin: '0 0 20px 0', lineHeight: '1.65' }}>
                This is one of the most important timing signals in Vedic astrology — and it&apos;s happening soon for you. Your reading explains what this shift means for career, relationships, and personal growth, in plain language.
              </Text>
              <Section style={{ textAlign: 'center' }}>
                <Button
                  href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
                  style={{ backgroundColor: TERRA, color: WHITE, fontWeight: 'bold', fontSize: '14px', fontFamily: fontSans, padding: '12px 28px', textDecoration: 'none', display: 'inline-block', borderRadius: '6px' }}
                >
                  Unlock Personal Guidance
                </Button>
              </Section>
            </Section>
          </Section>

          {/* DISCOUNT BADGE — new member framing */}
          <Section style={{ padding: '0 40px 20px', textAlign: 'center' }}>
            <Text style={{ color: TERRA_DEEP, fontSize: '12px', fontWeight: 'bold', letterSpacing: '0.5px', fontFamily: fontSans, borderTop: `1.5px solid ${TERRA}`, borderRight: `1.5px solid ${TERRA}`, borderBottom: `1.5px solid ${TERRA}`, borderLeft: `1.5px solid ${TERRA}`, display: 'inline-block', padding: '7px 22px', margin: 0, backgroundColor: TERRA_LIGHT }}>
              🎁 Welcome Offer: 25% Off Your First Reading
            </Text>
          </Section>

          {/* CTA #3 */}
          <Section style={{ padding: '0 40px 16px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: TERRA, color: WHITE, fontWeight: 'bold', fontSize: '15px', fontFamily: fontSans, padding: '15px 44px', textDecoration: 'none', display: 'inline-block', borderRadius: '6px' }}
            >
              See My Full Vedic Blueprint
            </Button>
          </Section>

          {/* REASSURANCE */}
          <Section style={{ padding: '8px 40px 28px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '12px', fontFamily: fontSans, margin: 0 }}>
              Delivered in 72 hours · PDF on email ·{' '}
              <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: GREY, textDecoration: 'underline' }}>See details</Link>
            </Text>
          </Section>

          {/* DASHED RULE */}
          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: '#EDE4D8', borderStyle: 'dashed', margin: 0 }} />
          </Section>

          {/* P.S. — relationship-building, no countdown */}
          <Section style={{ padding: '24px 40px' }}>
            <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSerif, fontStyle: 'italic', margin: 0, lineHeight: '1.7' }}>
              P.S. This is just the beginning — as you use AstroVed, we&apos;ll keep helping you understand what&apos;s ahead. Your birth chart holds far more than one reading can cover. Start here, and we&apos;ll guide you through the rest.{' '}
              <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: TERRA, textDecoration: 'underline' }}>See your first reading.</Link>
            </Text>
          </Section>

          {/* FOOTER */}
          <Section style={{ padding: '20px 40px', textAlign: 'center', borderTop: `1px solid #EDE4D8` }}>
            <Text style={{ color: TERRA_DEEP, fontSize: '13px', fontWeight: 'bold', fontFamily: fontSans, margin: '0 0 4px 0' }}>AstroVed</Text>
            <Text style={{ color: GREY, fontSize: '11px', fontFamily: fontSans, margin: '0 0 10px 0' }}>AstroVed.com Pvt Ltd</Text>
            <Text style={{ color: GREY, fontSize: '11px', fontFamily: fontSans, margin: 0 }}>
              <Link href="https://www.astroved.com/unsubscribe" style={{ color: TERRA, textDecoration: 'underline' }}>Unsubscribe</Link>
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
