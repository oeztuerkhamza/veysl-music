import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { localeTags, type Locale } from '@/i18n/routing';
import { formatDate } from '@/lib/utils';
import type { WeddingReference } from '@/lib/weddings';

/**
 * Veröffentlichte Hochzeiten als Karten, jede verlinkt auf ihren Beitrag unter
 * `/echte-hochzeiten`. Gemeinsame Darstellung für `<CityProof>` und
 * `<RecentWeddings>`.
 */
export async function WeddingCards({ weddings, locale }: { weddings: WeddingReference[]; locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'city.proof' });

  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {weddings.map((wedding) => (
        <li key={wedding.id}>
          <Link
            href={{ pathname: '/echte-hochzeiten', hash: `hochzeit-${wedding.id}` }}
            className="group flex h-full flex-col gap-2 rounded-lg border border-line bg-surface p-5 transition-colors hover:border-gold"
          >
            <span className="font-display text-lg text-ink transition-colors group-hover:text-gold">{wedding.coupleLabel}</span>
            <span className="text-sm text-ink-muted">
              {[wedding.city, wedding.venue, wedding.date ? formatDate(wedding.date, localeTags[locale]) : undefined]
                .filter(Boolean)
                .join(' · ')}
            </span>
            <span className="mt-auto pt-2 text-sm text-gold">{t('viewWedding')} →</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
