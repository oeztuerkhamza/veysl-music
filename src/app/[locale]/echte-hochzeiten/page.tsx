import { HeartHandshake } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { localeTags, type Locale } from '@/i18n/routing';
import { buildMetadata } from '@/lib/seo';
import { getPublishedWeddings } from '@/lib/weddings';
import { Link } from '@/i18n/navigation';
import { getPublishedVenues, venueForWedding } from '@/lib/venues';
import { isVenueLocale } from '@/content/venues';
import { PageLanguages } from '@/components/layout/page-languages';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { Reveal } from '@/components/motion/reveal';
import { PageHero } from '@/components/pages/page-hero';
import { EmptyState } from '@/components/pages/empty-state';
import { WeddingEntry } from '@/components/pages/wedding-entry';
import { ProseSections } from '@/components/pages/prose-sections';
import { FinalCta } from '@/components/pages/final-cta';
import { WeddingEditorLayer } from '@/components/cms/wedding-editor-layer';
import { buildSimplePageJsonLd } from '@/components/pages/page-json-ld';
import { JsonLd } from '@/lib/json-ld';

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ locale, pathname: '/echte-hochzeiten' });
}

export default async function EchteHochzeitenPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tRootNav = await getTranslations();

  const t = await getTranslations('weddings');
  const tCta = await getTranslations('cta');
  const tMusicPlayer = await getTranslations('music.player');

  // Aus der Payload-Collection `weddings` (siehe src/lib/weddings.ts) — bis
  // hierher stand an dieser Stelle eine leere Konstante aus
  // `src/content/weddings.ts`, die nur ein Deploy hätte füllen können.
  const weddings = await getPublishedWeddings(locale);
  // Locations aus dem CMS (Collection `venues`, nur mit Einverständnis).
  const venues = await getPublishedVenues(locale);
  const venuePagesExist = isVenueLocale(locale);

  // Der Textteil nennt die kleinste und die größte gezeigte Hochzeit. Beide
  // Werte kommen aus dem CMS und wachsen mit; ohne zwei Hochzeiten mit
  // unterschiedlicher Gästezahl gäbe es nichts zu vergleichen.
  const sized = weddings
    .filter((wedding) => wedding.guestCount !== undefined && wedding.city)
    .sort((a, b) => (a.guestCount ?? 0) - (b.guestCount ?? 0));
  const smallest = sized.at(0);
  const largest = sized.at(-1);

  const entryLabels = {
    guests: t('guests'),
    story: t('story'),
    photos: t('photos'),
    videos: t('videos'),
    play: tMusicPlayer('play'),
  };

  return (
    <>
      <JsonLd
        data={buildSimplePageJsonLd({
          locale,
          homeLabel: tRootNav('nav.home'),
          pageLabel: tRootNav('nav.weddings'),
          pathname: '/echte-hochzeiten',
          type: 'CollectionPage',
        })}
      />
      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
        imageSlot="weddings.hero.atmosphere"
      />

      <Section>
        <Container>
          {weddings.length === 0 ? (
            <EmptyState message={t('empty')} icon={HeartHandshake} ctaLabel={tCta('short')} ctaHref="/anfrage" />
          ) : (
            <div className="space-y-16">
              {weddings.length > 1 ? (
                // Sprungleiste: alle Paare auf einen Blick, ohne zu scrollen.
                <ul className="flex flex-wrap gap-2">
                  {weddings.map((wedding) => (
                    <li key={wedding.id}>
                      <a
                        href={`#hochzeit-${wedding.id}`}
                        className="inline-flex items-baseline gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink transition-colors hover:border-gold"
                      >
                        {wedding.coupleLabel}
                        {wedding.city ? <span className="text-ink-muted">{wedding.city}</span> : null}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
              {weddings.map((wedding) => (
                <WeddingEntry
                  key={wedding.id}
                  wedding={wedding}
                  venueSlug={venuePagesExist ? venueForWedding(venues, wedding)?.slug : undefined}
                  localeTag={localeTags[locale]}
                  labels={entryLabels}
                />
              ))}
            </div>
          )}
        </Container>
      </Section>

      {venues.length > 0 ? (
        <Section>
          <Container>
            <Reveal>
              <SectionHeading eyebrow={t('hero.eyebrow')} title={t('venuesTitle')} lead={t('venuesSubtitle')} />
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {venues.map((venue) => (
                <Reveal key={venue.id}>
                  {/* Eigene Seite nur in den Sprachen, in denen es sie gibt;
                      sonst bleibt es bei der Namenskachel wie bisher. */}
                  {venuePagesExist ? (
                    <Link
                      href={{ pathname: '/hochzeitslocation/[slug]', params: { slug: venue.slug } }}
                      className="group flex h-full flex-col items-center justify-center gap-2 rounded-lg border border-line bg-surface p-6 text-center transition-colors hover:border-gold"
                    >
                      <span className="font-display text-lg text-ink transition-colors group-hover:text-gold">{venue.name}</span>
                      <span className="text-sm text-ink-muted">{venue.city}</span>
                    </Link>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 rounded-lg border border-line bg-surface p-6 text-center">
                      <p className="font-display text-lg text-ink">{venue.name}</p>
                      <p className="text-sm text-ink-muted">{venue.city}</p>
                    </div>
                  )}
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {smallest?.guestCount && largest?.guestCount && smallest.guestCount < largest.guestCount ? (
        <ProseSections
          namespace="weddings"
          locale={locale}
          values={{
            minGuests: smallest.guestCount,
            minCity: smallest.city ?? '',
            maxGuests: largest.guestCount,
            maxCity: largest.city ?? '',
          }}
        />
      ) : null}

      <FinalCta />

      {/*
        Anlegen/Bearbeiten/Löschen direkt auf dieser Seite — lädt nur, wenn ein
        Payload-Hinweis-Cookie da ist, und prüft dann die Sitzung serverseitig.
        Für alle anderen rendert die Komponente `null` und ihr Chunk wird nie
        angefordert (siehe wedding-editor-layer.tsx).
      */}
      <WeddingEditorLayer locale={locale} />
      <PageLanguages locale={locale} pathname="/echte-hochzeiten" />
    </>
  );
}
