import React from 'react';
import {
  Html, Head, Preview, Body, Container,
  Section, Row, Column, Img, Text, Button, Link, Hr,
} from '@react-email/components';

// Editorial Classic palette — white bg, muted plum serif
const WHITE    = '#FFFFFF';
const PLUM     = '#6B4E86';
const HAIRLINE = '#D4C4E0';
const DARK     = '#2D2D2D';
const GREY     = '#6B7280';
const MIDGREY  = '#5C4E6A';
const fontSerif = 'Georgia, "Times New Roman", serif';
const fontSans  = '"Helvetica Neue", Arial, sans-serif';

export default function GeneralConsultation() {
  return (
    <Html lang="en">
      <Head />
      <Preview>
        Your complete Vedic consultation is ready — all life areas in one personalized reading.
      </Preview>

      <Body style={{ backgroundColor: WHITE, margin: 0, padding: '40px 0', fontFamily: fontSerif }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: WHITE }}>

          



        
          {/* URGENCY — italic serif, no border, no glyphs */}
          <Section style={{ padding: '20px 40px', textAlign: 'center' }}>
            <Text style={{ color: MIDGREY, fontSize: '12px', fontStyle: 'italic', fontFamily: fontSerif, letterSpacing: '0.3px', margin: 0 }}>
              Only 3 days remain — Nov 12
            </Text>
          </Section>

          {/* HEADLINE — large serif centered, size contrast */}
          <Section style={{ padding: '0 48px 8px', textAlign: 'center' }}>
            <Text style={{ color: PLUM, fontSize: '28px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 10px 0', lineHeight: '1.3' }}>
              Dear Rahul, your General Consultation Reading is ready
            </Text>
            <Text style={{ color: MIDGREY, fontSize: '14px', fontFamily: fontSerif, fontStyle: 'italic', margin: 0, lineHeight: '1.55' }}>
              Prepared from your birth chart on file.
            </Text>
          </Section>

          <Section style={{ padding: '24px 40px 0' }}>
            <Hr style={{ borderColor: HAIRLINE, margin: 0 }} />
          </Section>

          {/* CTA #1 — outline button */}
          <Section style={{ padding: '24px 40px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: 'transparent', color: PLUM, fontWeight: 'bold', fontSize: '14px', fontFamily: fontSerif, padding: '12px 32px', textDecoration: 'none', display: 'inline-block', borderTop: `1.5px solid ${PLUM}`, borderRight: `1.5px solid ${PLUM}`, borderBottom: `1.5px solid ${PLUM}`, borderLeft: `1.5px solid ${PLUM}` }}
            >
              Open My Reading
            </Button>
          </Section>

          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: HAIRLINE, margin: 0 }} />
          </Section>

          {/* REVEALS HEADER */}
          <Section style={{ padding: '28px 40px 8px' }}>
            <Text style={{ color: PLUM, fontSize: '10px', letterSpacing: '2.5px', textTransform: 'uppercase', fontFamily: fontSans, margin: '0 0 8px 0' }}>
              What This Reveals
            </Text>
            <Text style={{ color: DARK, fontSize: '17px', fontWeight: 'bold', fontFamily: fontSerif, margin: 0, lineHeight: '1.4' }}>
             
            </Text>
          </Section>

          {/* REVEAL 1 */}
          <Section style={{ padding: '20px 40px 0' }}>
            <Row>
              <Column style={{ width: '44px', verticalAlign: 'top' }}>
                <Text style={{ color: PLUM, fontSize: '18px', fontWeight: 'bold', fontFamily: fontSerif, margin: 0, lineHeight: '1.3' }}>01</Text>
              </Column>
              <Column style={{ verticalAlign: 'top', paddingLeft: '8px' }}>
                <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 4px 0' }}>Which areas of life need attention now</Text>
                <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSerif, fontStyle: 'italic', margin: 0 }}>Career, finance, health, and relationships in one view</Text>
              </Column>
            </Row>
          </Section>
          <Section style={{ padding: '16px 40px 0' }}>
            <Hr style={{ borderColor: HAIRLINE, margin: 0 }} />
          </Section>

          {/* REVEAL 2 */}
          <Section style={{ padding: '20px 40px 0' }}>
            <Row>
              <Column style={{ width: '44px', verticalAlign: 'top' }}>
                <Text style={{ color: PLUM, fontSize: '18px', fontWeight: 'bold', fontFamily: fontSerif, margin: 0, lineHeight: '1.3' }}>02</Text>
              </Column>
              <Column style={{ verticalAlign: 'top', paddingLeft: '8px' }}>
                <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 4px 0' }}>Which planetary period you are in</Text>
                <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSerif, fontStyle: 'italic', margin: 0 }}>Your current dasha and what it means for the months ahead</Text>
              </Column>
            </Row>
          </Section>
          <Section style={{ padding: '16px 40px 0' }}>
            <Hr style={{ borderColor: HAIRLINE, margin: 0 }} />
          </Section>

          {/* REVEAL 3 */}
          <Section style={{ padding: '20px 40px 0' }}>
            <Row>
              <Column style={{ width: '44px', verticalAlign: 'top' }}>
                <Text style={{ color: PLUM, fontSize: '18px', fontWeight: 'bold', fontFamily: fontSerif, margin: 0, lineHeight: '1.3' }}>03</Text>
              </Column>
              <Column style={{ verticalAlign: 'top', paddingLeft: '8px' }}>
                <Text style={{ color: DARK, fontSize: '15px', fontWeight: 'bold', fontFamily: fontSerif, margin: '0 0 4px 0' }}>Personalized guidance for your chart</Text>
                <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSerif, fontStyle: 'italic', margin: 0 }}>Clear next steps, not vague predictions</Text>
              </Column>
            </Row>
          </Section>

          {/* CTA #2 — outline */}
          <Section style={{ padding: '28px 40px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: 'transparent', color: PLUM, fontWeight: 'bold', fontSize: '14px', fontFamily: fontSerif, padding: '12px 32px', textDecoration: 'none', display: 'inline-block', borderTop: `1.5px solid ${PLUM}`, borderRight: `1.5px solid ${PLUM}`, borderBottom: `1.5px solid ${PLUM}`, borderLeft: `1.5px solid ${PLUM}` }}
            >
              Show Me My Reading
            </Button>
          </Section>

          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: HAIRLINE, margin: 0 }} />
          </Section>

          {/* UNLOCK — PULL QUOTE, no dark fill */}
          <Section style={{ padding: '32px 48px' }}>
            <Text style={{ color: PLUM, fontSize: '10px', letterSpacing: '2.5px', textTransform: 'uppercase', fontFamily: fontSans, textAlign: 'center', margin: '0 0 16px 0' }}>
              🔒 A Note on Your Reading
            </Text>
            <Hr style={{ borderColor: HAIRLINE, margin: '0 0 20px 0' }} />
            <Text style={{ color: PLUM, fontSize: '19px', fontWeight: 'bold', fontFamily: fontSerif, fontStyle: 'italic', textAlign: 'center', lineHeight: '1.7', margin: '0 0 20px 0' }}>
              "Your current planetary period shifts on Nov 15. What changes in the months following will be felt across every major area of your life."
            </Text>
            <Hr style={{ borderColor: HAIRLINE, margin: '0 0 24px 0' }} />
            <Section style={{ textAlign: 'center' }}>
              <Button
                href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
                style={{ backgroundColor: PLUM, color: WHITE, fontWeight: 'bold', fontSize: '14px', fontFamily: fontSerif, padding: '12px 32px', textDecoration: 'none', display: 'inline-block', borderTop: `1.5px solid ${PLUM}`, borderRight: `1.5px solid ${PLUM}`, borderBottom: `1.5px solid ${PLUM}`, borderLeft: `1.5px solid ${PLUM}` }}
              >
                Unlock Reading
              </Button>
            </Section>
          </Section>

          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: HAIRLINE, margin: 0 }} />
          </Section>

          {/* DISCOUNT BADGE — small serif, thin plum rectangle */}
          <Section style={{ padding: '24px 40px', textAlign: 'center' }}>
            <Text style={{ color: PLUM, fontSize: '12px', fontFamily: fontSerif, fontStyle: 'italic', letterSpacing: '0.3px', borderTop: `1px solid ${HAIRLINE}`, borderRight: `1px solid ${HAIRLINE}`, borderBottom: `1px solid ${HAIRLINE}`, borderLeft: `1px solid ${HAIRLINE}`, display: 'inline-block', padding: '6px 20px', margin: 0 }}>
              Flat 25% off — today only
            </Text>
          </Section>

          {/* CTA #3 — filled plum */}
          <Section style={{ padding: '0 40px 16px', textAlign: 'center' }}>
            <Button
              href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions"
              style={{ backgroundColor: PLUM, color: WHITE, fontWeight: 'bold', fontSize: '15px', fontFamily: fontSerif, padding: '14px 40px', textDecoration: 'none', display: 'inline-block', borderTop: `1.5px solid ${PLUM}`, borderRight: `1.5px solid ${PLUM}`, borderBottom: `1.5px solid ${PLUM}`, borderLeft: `1.5px solid ${PLUM}` }}
            >
              Get My Reading Now
            </Button>
          </Section>

          {/* REASSURANCE */}
          <Section style={{ padding: '12px 40px 28px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '12px', fontFamily: fontSerif, fontStyle: 'italic', margin: 0 }}>
              Delivered in 72 hours · PDF on email ·{' '}
              <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: GREY, textDecoration: 'underline' }}>See details</Link>
            </Text>
          </Section>

          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: HAIRLINE, margin: 0 }} />
          </Section>

          {/* P.S. */}
          <Section style={{ padding: '24px 40px' }}>
            <Text style={{ color: GREY, fontSize: '13px', fontFamily: fontSerif, fontStyle: 'italic', margin: 0, lineHeight: '1.7' }}>
              P.S. Only 3 days remain before your planetary period shifts on Nov 15.{' '}
              <Link href="https://www.astroved.com/reports/yearly-horoscope-predictions?promo=SL_horoscope_predictions" style={{ color: PLUM, textDecoration: 'underline' }}>Open your reading here.</Link>
            </Text>
          </Section>

          {/* FOOTER — hairline above, small-caps serif */}
          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: HAIRLINE, margin: 0 }} />
          </Section>
          <Section style={{ padding: '24px 40px', textAlign: 'center' }}>
            <Text style={{ color: PLUM, fontSize: '12px', fontFamily: fontSerif, fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase', margin: '0 0 6px 0' }}>AstroVed</Text>
            <Text style={{ color: GREY, fontSize: '11px', fontFamily: fontSerif, margin: '0 0 12px 0' }}>AstroVed.com Pvt Ltd</Text>
            <Text style={{ color: GREY, fontSize: '11px', fontFamily: fontSerif, margin: 0 }}>
              <Link href="https://www.astroved.com/unsubscribe" style={{ color: PLUM, textDecoration: 'underline' }}>Unsubscribe</Link>
              {'  ·  '}
              <Link href="https://www.astroved.com/privacy-policy" style={{ color: GREY, textDecoration: 'underline' }}>Privacy Policy</Link>
              {'  ·  '}
              <Link href="https://www.astroved.com/" style={{ color: GREY, textDecoration: 'underline' }}>View in Browser</Link>
            </Text>
          </Section>

          {/* DOUBLE HAIRLINE BOTTOM */}
          <Section style={{ padding: '0 32px' }}>
            <Hr style={{ borderColor: HAIRLINE, margin: '0 0 3px 0' }} />
            <Hr style={{ borderColor: HAIRLINE, margin: 0 }} />
          </Section>

        </Container>
      </Body>
    </Html>
  );
}
