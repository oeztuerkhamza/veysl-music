import { getTranslations } from 'next-intl/server';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { Reveal } from '@/components/motion/reveal';
import { WeddingCards } from '@/components/pages/wedding-cards';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { getPublishedWeddings } from '@/lib/weddings';

/**
 * Die drei zuletzt gefeierten Hochzeiten aus dem CMS, für Seiten ohne eigene
 * Stadt (Stadtseiten nutzen `<CityProof>`). Die Überschrift behauptet nur, was
 * die Karten zeigen: echte Hochzeiten mit DJ Veys. Deshalb gehört der Block
 * nicht auf `/kurdische-hochzeit`, solange dort keine kurdische Hochzeit
 * gezeigt werden kann. Ohne veröffentlichte Hochzeit rendert er nichts.
 */
export async function RecentWeddings({ locale }: { locale: Locale }) {
  const weddings = await getPublishedWeddings(locale, 3);
  if (weddings.length === 0) return null;

  const t = await getTranslations({ locale, namespace: 'city.proof' });

  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading eyebrow={t('eyebrow')} title={t('recentTitle')} />
        </Reveal>
        <WeddingCards weddings={weddings} locale={locale} />
        <p className="mt-8">
          <Link href="/echte-hochzeiten" className="text-sm text-gold underline-offset-4 hover:underline">
            {t('allWeddings')} →
          </Link>
        </p>
      </Container>
    </Section>
  );
}
