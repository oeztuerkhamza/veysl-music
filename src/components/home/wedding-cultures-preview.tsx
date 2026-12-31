import { getLocale, getTranslations } from 'next-intl/server';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { Reveal } from '@/components/motion/reveal';
import { isWeddingCultureLocale } from '@/content/wedding-cultures';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

const ITEMS = [
  { key: 'turkish', href: '/tuerkische-hochzeit' },
  { key: 'germanTurkish', href: '/deutsch-tuerkische-hochzeit' },
  { key: 'kurdish', href: '/kurdische-hochzeit' },
  { key: 'islamic', href: '/islamische-hochzeit' },
] as const;

/**
 * Wegweiser von der Startseite zu den vier Seiten nach Art der Feier. Diese
 * Seiten waren vorher nur über Fußzeile und Menü erreichbar, `/tuerkische-
 * hochzeit` hatte Google bis Dezember 2026 nie besucht.
 *
 * Rendert nur in den Sprachen, in denen es alle vier Seiten gibt.
 */
export async function WeddingCulturesPreview() {
  const locale = (await getLocale()) as Locale;
  if (!isWeddingCultureLocale(locale)) return null;

  const t = await getTranslations('home.cultures');

  return (
    <Section id="hochzeitskulturen" tone="raised">
      <Container>
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} lead={t('lead')} />

        <ul className="mt-12 grid gap-x-16 sm:grid-cols-2">
          {ITEMS.map(({ key, href }, index) => (
            <Reveal key={key} as="li" y={16} delay={index * 0.05} className="block border-t border-line py-7">
              <h3 className="font-display text-2xl text-ink">
                <Link
                  href={href}
                  className="underline decoration-gold/50 underline-offset-8 transition-colors hover:text-gold"
                >
                  {t(`items.${key}.title`)}
                </Link>
              </h3>
              <p className="mt-4 leading-relaxed text-ink-muted">{t(`items.${key}.text`)}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
