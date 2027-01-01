import type { Locale } from '@/i18n/routing';
import { site } from '@/content/site';
import snapshot from '@/content/google-reviews.json';
import type { GoogleReviewSummary } from './types';

/**
 * Google reviews as a fixed snapshot (1 January 2027), no longer fetched.
 *
 * Rating, count, texts and profile photos are what the live site showed on that
 * day; they live in `src/content/google-reviews.json` and
 * `public/images/google-reviews/`. Nothing here contacts Google. To update the
 * section, edit that file by hand and only with values that are on the profile.
 */

/** "vor 3 Monaten" in the page locale, so the label keeps ageing correctly. */
function relativeTimeIn(locale: Locale, iso: string): string {
  const days = Math.round((Date.parse(iso) - Date.now()) / 86_400_000);
  const format = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  if (Math.abs(days) < 7) return format.format(days, 'day');
  if (Math.abs(days) < 30) return format.format(Math.round(days / 7), 'week');
  if (Math.abs(days) < 365) return format.format(Math.round(days / 30), 'month');
  return format.format(Math.round(days / 365), 'year');
}

export function getGoogleReviews(locale: Locale): GoogleReviewSummary {
  return {
    ...snapshot,
    reviews: snapshot.reviews.map((review) => ({
      ...review,
      relativeTime: relativeTimeIn(locale, review.publishedAt),
    })),
    writeReviewUrl: site.reviews.writeReviewUrl,
  };
}
