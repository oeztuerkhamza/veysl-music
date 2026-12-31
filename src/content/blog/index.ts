/**
 * Blog content index — the single import surface for `src/content/blog/`.
 *
 * 22 posts total: 20 evergreen `type: 'guide'` articles (18 aus Part 1 plus vier aus der
 * Recherche-Welle vom 23.08.2026) plus 2
 * `type: 'recap'` / `status: 'template'` fill-in-the-blank posts (Part 1, "Additionally
 * provide 2 Real Wedding templates"). See `docs/BLOG-PLAN.md` for the editorial plan —
 * primary/secondary keywords, publishing cadence, internal-linking map, and the ku/fr/es
 * translation backlog.
 *
 * Every post is DE + TR + EN today (`BlogTranslations` in `./types.ts`) — no post falls
 * back to a machine-translated ku/fr/es. `resolveBlogLocale()` below returns `null`
 * rather than silently rendering German prose under a non-German locale, mirroring the
 * "a missing paragraph beats a wrong-language paragraph" rule already established for
 * city pages in `src/content/cities.ts`.
 */

import type { Locale } from '@/i18n/routing';
import type { BlogCategory, BlogLocale, BlogLocaleContent, BlogPost } from './types';
import { BLOG_LOCALES } from './types';

import { hochzeitsDjChecklistePost } from './hochzeits-dj-checkliste';
import { wasKostetEinHochzeitsDjPost } from './was-kostet-ein-hochzeits-dj';
import { tuerkischeHochzeitPost } from './tuerkische-hochzeit-ablauf-musik-timing';
import { kinaGecesiPost } from './kina-gecesi-henna-abend-planen';
import { eroeffnungstanzPost } from './eroeffnungstanz-songauswahl';
import { djLiveBandPost } from './dj-live-band-oder-beides';
import { musikwuenschePost } from './musikwuensche-no-go-liste';
import { dramaturgiePost } from './dramaturgie-hochzeitsabend';
import { laermschutzPost } from './laermschutz-sperrzeiten-baden-wuerttemberg';
import { freieTrauungPost } from './freie-trauung-beschallung-mikrofone-wetter';
import { deutschTuerkischePost } from './deutsch-tuerkische-hochzeit-zwei-familien';
import { islamischeHochzeitPost } from './islamische-hochzeit-planen';
import { timelinePost } from './hochzeits-timeline-musterablauf';
import { akustikPost } from './location-akustik-checkliste';
import { davulZurnaPost } from './davul-zurna-halay-roman-havasi';
import { destinationPost } from './destination-wedding-dj-buchen';
import { echteHochzeitGrosseFeierPost } from './echte-hochzeit-vorlage-grosse-feier';
import { echteHochzeitKinaAbendPost } from './echte-hochzeit-vorlage-kina-abend';
// Recherche-Welle 2026-08-23 (Live-Keyword-Recherche, fünf Suchwinkel): vier
// Beiträge zu Fragen, die Paare nachweislich stellen, für die dieser Korpus aber
// keine Seite hatte — Playlist-statt-DJ, Gast auf einer türkischen Hochzeit,
// Musikanteil am Budget und Locationwahl aus DJ-Sicht.
import { hochzeitOhneDjSpotifyPlaylistPost } from './hochzeit-ohne-dj-spotify-playlist';
import { tuerkischeHochzeitAlsGastPost } from './tuerkische-hochzeit-als-gast';
import { hochzeitsbudgetMusikAnteilPost } from './hochzeitsbudget-musik-anteil';
import { hochzeitslocationStuttgartPost } from './hochzeitslocation-stuttgart-dj-perspektive';
import { nisanPost } from './nisan-verlobung-planen';
import { gelinAlmaPost } from './gelin-alma-brautabholung-musik';
import { wannBuchenPost } from './wann-hochzeits-dj-buchen';
// Keyword-Planner-Daten 2026-10-27: „lieder bei hochzeit" / „musik für die
// hochzeit" war der einzige Cluster mit Volumen und ohne Seite.
import { musikHochzeitPost } from './musik-fuer-die-hochzeit-lieder';

export type {
  BlogPost,
  BlogLocaleContent,
  BlogTranslations,
  BlogTemplateField,
  BlogCategory,
  BlogPostType,
  BlogPostStatus,
  BlogSeo,
  BlogLocale,
} from './types';
export { BLOG_LOCALES } from './types';

/**
 * Editorial order — matches the publishing cadence in docs/BLOG-PLAN.md, oldest
 * `publishedAt` first. Re-export order intentionally mirrors reading order on a future
 * `/ratgeber` index, not import/alphabetical order.
 */
export const blogPosts: BlogPost[] = [
  hochzeitsDjChecklistePost,
  wasKostetEinHochzeitsDjPost,
  tuerkischeHochzeitPost,
  kinaGecesiPost,
  eroeffnungstanzPost,
  djLiveBandPost,
  musikwuenschePost,
  dramaturgiePost,
  laermschutzPost,
  freieTrauungPost,
  deutschTuerkischePost,
  islamischeHochzeitPost,
  timelinePost,
  akustikPost,
  davulZurnaPost,
  destinationPost,
  hochzeitOhneDjSpotifyPlaylistPost,
  tuerkischeHochzeitAlsGastPost,
  hochzeitsbudgetMusikAnteilPost,
  hochzeitslocationStuttgartPost,
  nisanPost,
  gelinAlmaPost,
  wannBuchenPost,
  musikHochzeitPost,
  // Recap templates — status: 'template', excluded from getPublishedGuides().
  echteHochzeitGrosseFeierPost,
  echteHochzeitKinaAbendPost,
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

/**
 * The URL slug for this post in this locale — the per-locale override if one
 * is written, otherwise the canonical slug.
 *
 * Every place that builds an article URL must go through this. Reading
 * `post.slug` directly is what produced `/tr/rehber/<german-slug>` before the
 * overrides existed, and it is the one mistake that silently still "works":
 * the page renders, it just renders on the wrong URL, in the wrong language,
 * competing with its own German original.
 */
export function getPostSlug(post: BlogPost, locale: Locale): string {
  return post.translations[locale as BlogLocale]?.slug ?? post.slug;
}

/**
 * Resolves a post from a URL slug **in the context of one locale**.
 *
 * Deliberately strict: a locale only matches its own slug. Accepting the
 * canonical German slug on `/tr/rehber/...` as well would make every Turkish
 * article reachable at two URLs with identical content — the duplicate-content
 * problem this whole change exists to remove, reintroduced through the back
 * door. Anything else 404s, which is correct: those URLs have never been
 * published (the site is pre-launch, see CHECKLIST.md), so nothing is being
 * broken and no redirect is owed.
 */
export function getPostBySlugForLocale(slug: string, locale: Locale): BlogPost | undefined {
  return blogPosts.find((post) => getPostSlug(post, locale) === slug);
}

export function getPostById(id: string): BlogPost | undefined {
  return blogPosts.find((post) => post.id === id);
}

export function getPostsByCategory(category: BlogCategory): BlogPost[] {
  return blogPosts.filter((post) => post.category === category);
}

export function getPostsByTag(tag: string): BlogPost[] {
  return blogPosts.filter((post) => post.tags.includes(tag));
}

/** The 15 finished, content-complete guide articles — excludes the 2 recap templates. */
export function getPublishedGuides(): BlogPost[] {
  return blogPosts.filter((post) => post.type === 'guide' && post.status === 'published');
}

/** The fill-in-the-blank real-wedding templates — never render these publicly as-is (`status: 'template'`). */
export function getRecapTemplates(): BlogPost[] {
  return blogPosts.filter((post) => post.type === 'recap');
}

/**
 * Resolves a post's localized content for `locale`. Unlike `resolveAnswerText()` in
 * `src/content/answers.ts` (which always falls back to German), this returns `null` for
 * a locale with no real translation — every post today has de/tr/en, so this only
 * matters once ku/fr/es entries start appearing per the docs/BLOG-PLAN.md backlog.
 */
export function resolveBlogLocale(post: BlogPost, locale: Locale): BlogLocaleContent | null {
  if (!isBlogLocale(locale)) return null;
  if (!isPostAllowedInLocale(post, locale)) return null;
  return post.translations[locale] ?? null;
}

export function isBlogLocale(locale: Locale): locale is BlogLocale {
  return (BLOG_LOCALES as readonly string[]).includes(locale);
}

/**
 * Whether this post may be shown in this locale at all — the `restrictToLocales`
 * ceiling, applied before any translation is looked at. A post without the
 * field is unrestricted, which is every post but one; see the field's comment
 * in `./types.ts`.
 */
export function isPostAllowedInLocale(post: BlogPost, locale: BlogLocale): boolean {
  return post.restrictToLocales === undefined || post.restrictToLocales.includes(locale);
}

/**
 * Locales this specific post actually has real content for **and** is allowed
 * to appear in. Everything downstream — the `/ratgeber` index, hreflang, the
 * sitemap and `generateStaticParams` for the article route — derives from
 * this one function, so a restricted post disappears from all of them at once
 * instead of being removed from the index and left reachable by URL.
 */
export function getReadyLocalesForPost(post: BlogPost): BlogLocale[] {
  return BLOG_LOCALES.filter(
    (locale) => post.translations[locale] !== undefined && isPostAllowedInLocale(post, locale),
  );
}

/**
 * The date a post was last changed **as far as a reader can tell** — never
 * earlier than its publication date.
 *
 * Every read of "when was this modified" must go through this, not
 * `post.updatedAt`. Most articles were written on one day and then released
 * on the staggered cadence of docs/BLOG-PLAN.md, so their `updatedAt` is the
 * writing date and lies *before* `publishedAt`. Read raw, that printed
 * "Veröffentlicht am 15.09.2026 · Aktualisiert am 25.07.2026" under the
 * headline and shipped `dateModified` < `datePublished` in the BlogPosting
 * schema and the sitemap — a contradiction Google answers by distrusting
 * both dates.
 *
 * Per locale, because the languages are edited separately: rewriting only the
 * Turkish body must not announce a change on the French page.
 */
export function postModifiedAt(
  post: Pick<BlogPost, 'publishedAt' | 'updatedAt' | 'translations'>,
  locale: Locale,
): string {
  const edited = post.translations[locale]?.updatedAt ?? post.updatedAt;
  return edited > post.publishedAt ? edited : post.publishedAt;
}

/** Most recent modification of any article in `locale` — ISO strings sort lexicographically. */
export function latestBlogUpdate(locale: Locale): string {
  return blogPosts.reduce((latest, post) => {
    const modified = postModifiedAt(post, locale);
    return modified > latest ? modified : latest;
  }, postModifiedAt(blogPosts[0], locale));
}
