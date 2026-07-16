import React from 'react';
import {
  Html, Head, Preview, Body, Container,
  Section, Row, Column, Img, Text, Button, Link, Hr,
} from '@react-email/components';

const CREAM       = '#FFFAF0';
const AMBER       = '#D97706';
const AMBER_LIGHT = '#FEF3C7';
const AMBER_DEEP  = '#92400E';
const CHARCOAL    = '#27272A';
const GREY        = '#71717A';
const WHITE       = '#FFFFFF';
const DIVIDER     = '#FDE68A';
const fontSans    = '"Helvetica Neue", Arial, sans-serif';

export default function LoveMarriageRecurring() {
  return (
    <Html lang="en">
      <Head />
      <Preview>
        Your monthly relationship outlook, based on your chart.
      </Preview>

      <Body style={{ backgroundColor: CREAM, margin: 0, padding: '32px 0', fontFamily: fontSans }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: WHITE, borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>

          {/* HEADER */}
          <Section style={{ padding: '24px 40px 16px', textAlign: 'center', backgroundColor: AMBER_LIGHT }}>
            
          </Section>

          {/* CONTEXT STRIP */}
          <Section style={{ padding: '0 40px 24px', textAlign: 'center', backgroundColor: AMBER_LIGHT, borderBottom: `1px solid ${DIVIDER}` }}>
            <Text style={{ color: AMBER_DEEP, fontSize: '12px', fontWeight: 'bold', fontFamily: fontSans, letterSpacing: '1.5px', textTransform: 'uppercase', margin: 0 }}>
              ◆ July 20 · ONLY 3 DAYS LEFT ◆
            </Text>
          </Section>

          {/* HEADLINE */}
          <Section style={{ padding: '32px 48px 8px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '14px', margin: '0 0 8px 0' }}>
              Dear Rahul, your
            </Text>
            <Text style={{ color: CHARCOAL, fontSize: '28px', fontWeight: 'bold', margin: '0 0 8px 0', lineHeight: '1.2' }}>
              Love &amp; Marriage Reading is ready
            </Text>
            <Text style={{ color: GREY, fontSize: '13px', margin: 0 }}>
              Based on your birth chart and current transits.
            </Text>
          </Section>

          {/* CTA #1 */}
          <Section style={{ padding: '16px 40px 32px', textAlign: 'center' }}>
            <Button href="https://www.astroved.com/astro-services/love-astrology-report"
              style={{ backgroundColor: AMBER, color: WHITE, fontWeight: 'bold', fontSize: '15px', padding: '14px 40px', textDecoration: 'none', display: 'inline-block', borderRadius: '999px' }}>
              See My Outlook
            </Button>
          </Section>

          {/* INTRO PARAGRAPH */}
          <Section style={{ padding: '0 48px 32px', textAlign: 'center' }}>
            <Text style={{ color: CHARCOAL, fontSize: '15px', margin: '0 0 16px 0', lineHeight: '1.6' }}>
              Relationships move with the sky as much as they do with us — Venus, the Moon, and your 7th house all shift month to month.
            </Text>
            <Text style={{ color: CHARCOAL, fontSize: '15px', margin: 0, lineHeight: '1.6' }}>
              Here&apos;s what this month means for your relationships, whether you&apos;re single, dating, or married.
            </Text>
          </Section>

          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: DIVIDER, margin: 0 }} />
          </Section>

          {/* REVEALS */}
          <Section style={{ padding: '32px 40px 8px' }}>
            <Text style={{ color: AMBER, fontSize: '10px', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase', margin: '0 0 8px 0' }}>◆ WHAT THIS REVEALS</Text>
            <Text style={{ color: CHARCOAL, fontSize: '17px', fontWeight: 'bold', margin: '0 0 24px 0' }}></Text>
          </Section>

          <Section style={{ padding: '0 40px' }}>
            <Section style={{ padding: '12px 0' }}>
              <Row>
                <Column style={{ width: '36px', verticalAlign: 'top' }}>
                  <Text style={{ color: AMBER, fontSize: '20px', margin: 0 }}>♡</Text>
                </Column>
                <Column style={{ verticalAlign: 'top' }}>
                  <Text style={{ color: CHARCOAL, fontSize: '15px', fontWeight: 'bold', margin: '0 0 4px 0' }}>Which months are best for commitment</Text>
                  <Text style={{ color: GREY, fontSize: '13px', margin: 0 }}>Engagement, marriage, moving in together</Text>
                </Column>
              </Row>
            </Section>
            
            <Section style={{ padding: '12px 0' }}>
              <Row>
                <Column style={{ width: '36px', verticalAlign: 'top' }}>
                  <Text style={{ color: AMBER, fontSize: '20px', margin: 0 }}>♡</Text>
                </Column>
                <Column style={{ verticalAlign: 'top' }}>
                  <Text style={{ color: CHARCOAL, fontSize: '15px', fontWeight: 'bold', margin: '0 0 4px 0' }}>Which periods need extra patience</Text>
                  <Text style={{ color: GREY, fontSize: '13px', margin: 0 }}>Relationship friction windows to plan around</Text>
                </Column>
              </Row>
            </Section>

            <Section style={{ padding: '12px 0 24px' }}>
              <Row>
                <Column style={{ width: '36px', verticalAlign: 'top' }}>
                  <Text style={{ color: AMBER, fontSize: '20px', margin: 0 }}>♡</Text>
                </Column>
                <Column style={{ verticalAlign: 'top' }}>
                  <Text style={{ color: CHARCOAL, fontSize: '15px', fontWeight: 'bold', margin: '0 0 4px 0' }}>Personal remedies for harmony</Text>
                  <Text style={{ color: GREY, fontSize: '13px', margin: 0 }}>Specific to your Venus and 7th house</Text>
                </Column>
              </Row>
            </Section>
          </Section>

          {/* CTA #2 */}
          <Section style={{ padding: '0 40px 32px', textAlign: 'center' }}>
            <Button href="https://www.astroved.com/astro-services/love-astrology-report"
              style={{ backgroundColor: WHITE, color: AMBER_DEEP, fontWeight: 'bold', fontSize: '15px', padding: '13px 36px', textDecoration: 'none', display: 'inline-block', border: `2px solid ${AMBER}`, borderRadius: '999px' }}>
              Check My Compatibility
            </Button>
          </Section>

          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: DIVIDER, margin: 0 }} />
          </Section>

          {/* UNLOCK BOX */}
          <Section style={{ padding: '32px 40px' }}>
            <Section style={{ backgroundColor: CREAM, borderRadius: '12px', padding: '32px 28px', border: `1px solid ${DIVIDER}`, textAlign: 'center' }}>
              <Text style={{ color: AMBER, fontSize: '11px', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase', margin: '0 0 12px 0' }}>
                ✦ THIS MONTH&apos;S SHIFT
              </Text>
              <Text style={{ color: CHARCOAL, fontSize: '16px', margin: '0 0 24px 0', lineHeight: '1.5', fontStyle: 'italic' }}>
                &quot;Venus is currently moving through your 7th house of partnerships — here&apos;s exactly how that&apos;s shaping your relationships right now.&quot;
              </Text>
              <Button href="https://www.astroved.com/astro-services/love-astrology-report"
                style={{ backgroundColor: AMBER, color: WHITE, fontWeight: 'bold', fontSize: '14px', padding: '12px 28px', textDecoration: 'none', display: 'inline-block', borderRadius: '999px' }}>
                Unlock My Reading
              </Button>
            </Section>
          </Section>

          {/* DISCOUNT BADGE */}
          <Section style={{ padding: '0 40px 20px', textAlign: 'center' }}>
            <Text style={{ color: AMBER_DEEP, fontSize: '12px', fontWeight: 'bold', letterSpacing: '0.5px', border: `1px solid ${AMBER}`, display: 'inline-block', padding: '6px 22px', borderRadius: '999px', margin: 0, backgroundColor: AMBER_LIGHT }}>
              ✦ This Month Only: 25% Off ✦
            </Text>
          </Section>

          {/* CTA #3 */}
          <Section style={{ padding: '0 40px 16px', textAlign: 'center' }}>
            <Button href="https://www.astroved.com/astro-services/love-astrology-report"
              style={{ backgroundColor: AMBER, color: WHITE, fontWeight: 'bold', fontSize: '16px', padding: '16px 48px', textDecoration: 'none', display: 'inline-block', borderRadius: '999px' }}>
              Get My Reading
            </Button>
          </Section>

          <Section style={{ padding: '8px 40px 24px', textAlign: 'center' }}>
            <Text style={{ color: GREY, fontSize: '12px', margin: 0 }}>
              Delivered in 72 hours · PDF on email · <Link href="https://www.astroved.com/astro-services/love-astrology-report" style={{ color: GREY, textDecoration: 'underline' }}>See details</Link>
            </Text>
          </Section>

          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: DIVIDER, margin: 0 }} />
          </Section>

          {/* P.S. */}
          <Section style={{ padding: '24px 40px' }}>
            <Text style={{ color: GREY, fontSize: '13px', margin: 0, lineHeight: '1.6', textAlign: 'center' }}>
              P.S. This outlook refreshes every month — <Link href="https://www.astroved.com/astro-services/love-astrology-report" style={{ color: AMBER_DEEP, textDecoration: 'underline' }}>see what&apos;s true for you right now.</Link>
            </Text>
          </Section>

          {/* REMEDY UPSELL */}
          <Section style={{ padding: '0 32px 32px' }}>
            <Section style={{ backgroundColor: AMBER_LIGHT, padding: '24px', borderRadius: '12px' }}>
              <Text style={{ color: AMBER_DEEP, fontSize: '14px', fontWeight: 'bold', margin: '0 0 8px 0' }}>
                Recommended Remedy: Kalathra Dosha / Venus Remedy Pooja
              </Text>
              <Text style={{ color: CHARCOAL, fontSize: '14px', margin: '0 0 16px 0', lineHeight: '1.5' }}>
                Ease relationship friction and strengthen harmony in your partnerships.
              </Text>
              <Button
                href="https://www.astroved.com/astro-services/love-astrology-report"
                style={{ backgroundColor: WHITE, color: AMBER_DEEP, fontWeight: 'bold', fontSize: '14px', padding: '10px 24px', textDecoration: 'none', display: 'inline-block', borderRadius: '999px', border: `1px solid ${AMBER}` }}
              >
                Book Venus Remedy Pooja
              </Button>
            </Section>
          </Section>

          {/* FOOTER */}
          <Section style={{ padding: '20px 40px', textAlign: 'center', backgroundColor: CREAM, borderTop: `1px solid ${DIVIDER}` }}>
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
