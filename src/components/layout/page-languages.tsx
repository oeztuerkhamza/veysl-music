import { getTranslations } from 'next-intl/server';
import { hreflangTags, localeNames } from '@/i18n/routing';
import { localeAlternates, type PageLocales } from '@/lib/seo';
import { Container } from '@/components/ui/container';

/**
 * Gewöhnliche Links auf die anderen Sprachfassungen einer Seite, am Seitenende.
 *
 * Das Sprachmenü im Kopf ist ein Skript-Knopf und enthält keinen einzigen
 * Link. Eine Seite wie `/tr/turk-dj-almanya` war deshalb von ihrer deutschen
 * Fassung aus nur über das hreflang-Tag zu finden. Die Angaben sind dieselben,
 * die `buildMetadata()` auf der Seite bekommt.
 *
 * `<a>` statt `<Link>`: Ein Sprachwechsel lädt Layout, Schriften und Texte neu.
 */
export async function PageLanguages(page: PageLocales) {
  const others = localeAlternates(page).filter((entry) => entry.locale !== page.locale);
  if (others.length === 0) return null;

  const t = await getTranslations({ locale: page.locale, namespace: 'nav' });

  return (
    <Container className="py-8">
      <nav aria-label={t('alsoIn')} className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-sm text-ink-muted">
        <p>{t('alsoIn')}:</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {others.map(({ locale, url }) => (
            <li key={locale}>
              <a
                href={new URL(url).pathname}
                hrefLang={hreflangTags[locale]}
                lang={hreflangTags[locale]}
                className="inline-block py-1 underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold"
              >
                {localeNames[locale]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  );
}
