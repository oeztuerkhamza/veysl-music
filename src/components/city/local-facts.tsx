import { getTranslations } from 'next-intl/server';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { Reveal } from '@/components/motion/reveal';
import type { LocalFact } from '@/content/local-facts';
import type { Locale } from '@/i18n/routing';

interface LocalFactsProps {
  facts: LocalFact[] | undefined;
  /** Anzeigename der Stadt in der Seitensprache. */
  city: string;
  locale: Locale;
}

/**
 * „Vor Ort": geprüfte Angaben zu genau dieser Stadt, jede mit Quelle. Welche
 * Regeln für die Inhalte gelten, steht in `src/content/local-facts.ts`. Ohne
 * Angaben in dieser Sprache rendert die Komponente nichts.
 */
export async function LocalFacts({ facts, city, locale }: LocalFactsProps) {
  const items = (facts ?? []).flatMap((fact) => {
    const title = fact.title[locale];
    const text = fact.text[locale];
    return title && text ? [{ title, text, source: fact.source }] : [];
  });
  if (items.length === 0) return null;

  const t = await getTranslations({ locale, namespace: 'city.local' });

  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading eyebrow={t('eyebrow')} title={t('title', { city })} />
        </Reveal>
        <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {items.map(({ title, text, source }) => (
            <div key={title}>
              <dt className="font-display text-xl text-ink">{title}</dt>
              <dd className="mt-2 leading-relaxed text-ink-muted">
                {text}
                {source ? (
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener"
                    className="mt-2 block text-xs text-ink-faint underline underline-offset-4 transition-colors hover:text-gold"
                  >
                    {t('source', { label: source.label })}
                  </a>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-2xl text-sm text-ink-faint">{t('note')}</p>
      </Container>
    </Section>
  );
}
