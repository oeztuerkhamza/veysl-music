import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { absoluteUrl, buildMetadata } from '@/lib/seo';
import { JsonLd } from '@/lib/json-ld';
import { cities, getCityBySlug, resolveLocalized } from '@/content/cities';
import type { Locale } from '@/i18n/routing';
import { PageLanguages } from '@/components/layout/page-languages';
import { CityHero } from '@/components/city/city-hero';
import { CityOffer } from '@/components/city/city-offer';
import { CityAngle } from '@/components/city/city-angle';
import { CityVenues } from '@/components/city/city-venues';
import { LocalFacts } from '@/components/city/local-facts';
import { CityProof } from '@/components/city/city-proof';
import { CityTravel } from '@/components/city/city-travel';
import { CityTrust } from '@/components/city/city-trust';
import { CityFaq } from '@/components/city/city-faq';
import { CityNearby } from '@/components/city/city-nearby';
import { CityCta } from '@/components/city/city-cta';
import { buildCityJsonLd } from '@/components/city/city-json-ld';

interface PageProps {
  params: Promise<{ locale: Locale; stadt: string }>;
}

/**
 * `cities` is already the published, locale-enriched list (see
 * `src/content/cities.ts`) — this is the exact same set `src/app/sitemap.ts`
 * reads, so static generation, hreflang and the sitemap can never disagree.
 */
export function generateStaticParams() {
  return cities.flatMap((city) => city.locales.map((locale) => ({ locale, stadt: city.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, stadt } = await params;
  const city = getCityBySlug(stadt);
  if (!city || !city.locales.includes(locale)) return {};

  return buildMetadata({
    locale,
    pathname: '/hochzeits-dj/[stadt]',
    params: { stadt: city.slug },
    values: { city: city.name },
    // Titel-Ersatz für Städte mit langem Namen (`City.metaTitle`); die H1
    // behält den vollen Namen.
    title: resolveLocalized(city.metaTitle, locale),
    description: resolveLocalized(city.metaDescription, locale),
    availableLocales: city.locales,
  });
}

export default async function CityPage({ params }: PageProps) {
  const { locale, stadt } = await params;
  const city = getCityBySlug(stadt);
  if (!city) notFound();
  if (!city.locales.includes(locale)) notFound();

  setRequestLocale(locale);

  const pageUrl = absoluteUrl('/hochzeits-dj/[stadt]', locale, { stadt: city.slug });
  const homeUrl = absoluteUrl('/', locale);
  const tNav = await getTranslations('nav');
  const region = { name: tNav('badenWuerttemberg'), url: absoluteUrl('/hochzeits-dj-baden-wuerttemberg', locale) };
  const jsonLd = buildCityJsonLd({ city, locale, pageUrl, homeUrl, region });

  return (
    <>
      <JsonLd data={jsonLd} />

      <CityHero city={city} locale={locale} />
      <CityOffer city={city} />
      <CityAngle city={city} locale={locale} />
      <CityVenues city={city} locale={locale} />
      <LocalFacts facts={city.local} city={city.name} locale={locale} />
      <CityProof city={city} locale={locale} />
      <CityTravel city={city} locale={locale} />
      <CityTrust city={city} />
      <CityFaq city={city} locale={locale} />
      <CityNearby city={city} />
      <CityCta city={city} />
      <PageLanguages
        locale={locale}
        pathname="/hochzeits-dj/[stadt]"
        params={{ stadt: city.slug }}
        availableLocales={city.locales}
      />
    </>
  );
}
