import { getTranslations } from 'next-intl/server';

/** First moment the greeting is gone: the end of New Year's Day in Germany. */
const GREETING_ENDS = new Date('2027-01-02T00:00:00+01:00');

/**
 * New Year greeting above the opener. Evaluated on the server; the homepage
 * re-renders every five minutes (`revalidate` in the locale layout), so the
 * strip disappears by itself.
 */
export async function NewYearGreeting() {
  if (new Date() >= GREETING_ENDS) return null;

  const t = await getTranslations('home');

  return (
    <p className="band-night shrink-0 px-6 py-3 text-center text-sm font-medium text-gold sm:text-base">
      {t('newYearGreeting')}
    </p>
  );
}
