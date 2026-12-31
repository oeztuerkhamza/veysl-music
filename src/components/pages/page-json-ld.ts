import {
  breadcrumbSchema,
  faqPageSchema,
  localBusinessSchema,
  musicGroupSchema,
  organizationSchema,
  personSchema,
  serviceSchema,
  type FaqItem,
  type ServiceInput,
} from '@/lib/schema';
import { absoluteUrl, type StaticPathname } from '@/lib/seo';
import { defaultLocale, localeTags, type Locale } from '@/i18n/routing';

/**
 * JSON-LD for the four plain content pages that carried none.
 *
 * The city, blog and region clusters each already have a `*-json-ld.ts` of
 * this shape; the core pages never got one, so `/ablauf`, `/musik`, `/epk`
 * and `/pakete` shipped zero structured data. Two of the builders they need
 * had in fact been written and documented in `@/lib/schema` for exactly these
 * pages — `musicGroupSchema()` (now on /epk, see below) and `personSchema()`
 * ("Use on /epk") — and were never called from anywhere. This file is where
 * they finally get used.
 *
 * Every page's graph re-states the business/act/person entity rather than
 * assuming the crawler has seen the home page. An answer engine cites a
 * single URL and fetches only that URL, so an entity that only resolves from
 * `/` resolves nowhere useful. The `@id` fragments in `@/lib/schema`
 * (`#business` / `#act` / `#person`) are what stop the repetition from
 * reading as three different businesses.
 *
 * Nothing here invents copy: every name/description is either already
 * translated in `messages/*.json` (passed in by the page) or comes from the
 * shared builders, which are themselves fed by `src/content/site.ts`.
 */

/**
 * The `@/lib/schema` interfaces use literal `'@type'` unions and have no index
 * signature, so TS won't assign them to `Record<string, unknown>` without a
 * cast — the runtime shape is exactly what `<JsonLd>` expects. Same helper,
 * same reason, as `buildCityJsonLd()`.
 */
const asRecord = (value: object): Record<string, unknown> => value as Record<string, unknown>;

interface PageJsonLdBase {
  locale: Locale;
  /** Already-translated label for the home breadcrumb (`nav.home`). */
  homeLabel: string;
  /** Already-translated label for this page (its `nav.*` key). */
  pageLabel: string;
}

function trail(locale: Locale, homeLabel: string, pageLabel: string, pageUrl: string) {
  return breadcrumbSchema([
    { name: homeLabel, url: absoluteUrl('/', locale) },
    { name: pageLabel, url: pageUrl },
  ]);
}

/**
 * `/ablauf` — the 10 `process.faq` entries as `FAQPage`.
 *
 * This is the single highest-value addition of the four. `faqPageSchema()`'s
 * own doc comment names this page ("feed this the 10 `process.faq` entries
 * directly") because answer engines lift Q&A pairs from FAQPage markup close
 * to verbatim, and the page already renders all ten answers into the
 * server HTML for precisely that reason (see the comment above `rawFaq` in
 * the page). Only the machine-readable half was missing.
 *
 * The answers render inside an accordion, which is fine here and is NOT the
 * pattern `/fragen` deliberately avoids: the text is in the initial HTML
 * either way — `/fragen` drops the accordion because it is the citation
 * target, this page is the human walkthrough.
 */
export function buildProcessJsonLd({
  locale,
  homeLabel,
  pageLabel,
  faqItems,
}: PageJsonLdBase & { faqItems: FaqItem[] }): Record<string, unknown>[] {
  const pageUrl = absoluteUrl('/ablauf', locale);
  const graph: Record<string, unknown>[] = [
    asRecord(localBusinessSchema(locale)),
    asRecord(trail(locale, homeLabel, pageLabel, pageUrl)),
  ];
  if (faqItems.length > 0) graph.push(asRecord(faqPageSchema(faqItems)));
  return graph;
}

/**
 * `/epk` — Veysel Durmuş as a `Person`, plus the lean `Organization` so the
 * `worksFor: { '@id': '#business' }` reference on the person actually
 * resolves on this page instead of dangling at an `@id` defined only on `/`.
 *
 * `musicGroupSchema()` moved here when `/musik` was retired (August 2026).
 * It describes the performing act — DJ plus live orchestra — and had no other
 * page; dropping it with the route would have silently deleted the only
 * structured description of what Veysel actually performs as. The EPK is where
 * it belongs anyway: that page is about the act, while `/musik` was about its
 * setlist.
 *
 * It carries the Instagram follower count as an `InteractionCounter`: real,
 * verifiable social proof, and deliberately not an `aggregateRating` (a
 * follower count is not a rating). The unverified Google review count stays
 * gated inside `localBusinessSchema()` as before — nothing here opens that gate.
 *
 * Seit Dezember 2026 ist `/epk` die Seite über die Person, deshalb umschließt
 * ein `ProfilePage`-Knoten den `Person`-Eintrag. `bio` ist die Kurzbiografie,
 * die die Seite selbst zeigt.
 */
export function buildEpkJsonLd({
  locale,
  homeLabel,
  pageLabel,
  bio,
}: PageJsonLdBase & { bio: string }): Record<string, unknown>[] {
  const pageUrl = absoluteUrl('/epk', locale);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: pageLabel,
      inLanguage: localeTags[locale],
      isPartOf: { '@id': `${absoluteUrl('/', defaultLocale)}#website` },
      mainEntity: personSchema(locale, bio),
    },
    asRecord(musicGroupSchema(locale)),
    asRecord(organizationSchema()),
    asRecord(trail(locale, homeLabel, pageLabel, pageUrl)),
  ];
}

/**
 * `/hochzeit-events` — die Leistungsseite als `Service`-Graph.
 *
 * Die eine Seite, die das komplette Hochzeits-DJ-Angebot beschreibt (alle
 * Leistungen aus `src/content/services.ts`, bereits übersetzt in
 * `messages/*.json` → `services.items.*`), trug als einzige
 * Kernseite überhaupt kein JSON-LD (SEO-Audit August 2026). Gleiches Muster
 * wie `buildPackagesJsonLd()` darunter: Business-Entität + ein `Service` je
 * Leistung + Breadcrumb. Nichts hier erfindet Copy — Namen und Beschreibungen
 * sind exakt die Strings, die die Seite selbst rendert.
 */
export function buildServicesJsonLd({
  locale,
  homeLabel,
  pageLabel,
  services,
}: PageJsonLdBase & { services: ServiceInput[] }): Record<string, unknown>[] {
  const pageUrl = absoluteUrl('/hochzeit-events', locale);
  return [
    asRecord(localBusinessSchema(locale)),
    ...serviceSchema(services, locale).map(asRecord),
    asRecord(trail(locale, homeLabel, pageLabel, pageUrl)),
  ];
}

/**
 * `/pakete` — one `Service` per package.
 *
 * `offers` appears per package as soon as `src/content/packages.ts` carries a
 * real `priceFrom` for it (`serviceSchema()` builds it from the `priceFrom`
 * passed in); while it is `null` ("Preis auf Anfrage") the package is
 * described as a service and priced nowhere, matching what the page says. An
 * `Offer` without a price is invalid structured data, and an invented one is
 * worse.
 */
export function buildPackagesJsonLd({
  locale,
  homeLabel,
  pageLabel,
  services,
}: PageJsonLdBase & { services: ServiceInput[] }): Record<string, unknown>[] {
  const pageUrl = absoluteUrl('/pakete', locale);
  return [
    asRecord(localBusinessSchema(locale)),
    ...serviceSchema(services, locale).map(asRecord),
    asRecord(trail(locale, homeLabel, pageLabel, pageUrl)),
  ];
}

type SimplePageType = 'WebPage' | 'CollectionPage' | 'ImageGallery' | 'ContactPage';

/**
 * Pages that carried no structured data at all: `/echte-hochzeiten`,
 * `/galerie`, `/kontakt` and `/anfrage` (32 URLs across eight locales in the
 * October 2026 audit).
 *
 * They need little — what they were missing was not rich results but the
 * statement „this URL is a gallery / a contact page, and it belongs to *this*
 * business". The graph is the business entity, one typed `WebPage` node that
 * points at it with `about`, and the breadcrumb. Nothing is invented: the
 * name is the page's own navigation label.
 *
 * `ItemList` is not added for the wedding collection yet — the list is empty
 * until the client publishes real weddings, and an empty `ItemList` is
 * invalid. It belongs here once wedding detail pages exist.
 */
export function buildSimplePageJsonLd({
  locale,
  homeLabel,
  pageLabel,
  pathname,
  type,
}: PageJsonLdBase & { pathname: StaticPathname; type: SimplePageType }): Record<string, unknown>[] {
  const pageUrl = absoluteUrl(pathname, locale);
  const homeUrl = absoluteUrl('/', defaultLocale);
  const page = {
    '@context': 'https://schema.org' as const,
    '@type': type,
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: pageLabel,
    inLanguage: localeTags[locale],
    isPartOf: { '@id': `${homeUrl}#website` },
    about: { '@id': `${homeUrl}#business` },
  };
  return [asRecord(localBusinessSchema(locale)), page, asRecord(trail(locale, homeLabel, pageLabel, pageUrl))];
}
