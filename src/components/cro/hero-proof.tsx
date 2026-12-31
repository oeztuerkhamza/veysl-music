import { getTranslations } from 'next-intl/server';
import { Star } from 'lucide-react';
import { fetchGoogleReviews } from '@/lib/reviews/google-places';
import type { Locale } from '@/i18n/routing';
import { TrustRow } from './trust-row';

/**
 * Belege direkt unter der Überschrift einer Landingpage: die Bewertung auf
 * Google (live, mit Quelle und Link zum Profil) und die geprüften Eckdaten aus
 * `<TrustRow>`. Gedacht als `children` von `<PageHero>`.
 *
 * Die Bewertung wird hier nur angezeigt und verlinkt. Sie darf nie als
 * `aggregateRating` ins strukturierte Markup wandern, aus demselben Grund wie
 * in `src/components/home/google-reviews.tsx`. Ohne API-Schlüssel oder bei
 * einem Fehler liefert `fetchGoogleReviews` `null`, dann fehlt nur diese Zeile.
 */
export async function HeroProof({ locale }: { locale: Locale }) {
  const [summary, t] = await Promise.all([fetchGoogleReviews(locale), getTranslations('home.googleReviews')]);
  const rating = summary?.rating.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6">
      {summary && rating ? (
        <a
          href={summary.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-gold"
        >
          <Star className="size-4 shrink-0 fill-current text-gold" aria-hidden="true" />
          {t('subtitle', { rating, count: summary.totalCount })}
        </a>
      ) : null}
      <TrustRow />
    </div>
  );
}
