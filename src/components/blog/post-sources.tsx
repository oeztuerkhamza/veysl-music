import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { formatDate } from '@/lib/utils';
import type { BlogSource } from '@/content/blog/types';

interface PostSourcesProps {
  sources: BlogSource[] | undefined;
  locale: Locale;
}

/** Quellen der Zahlen und Regeln eines Artikels, je mit Prüfdatum. Ohne Quellen rendert die Komponente nichts. */
export async function PostSources({ sources, locale }: PostSourcesProps) {
  if (!sources || sources.length === 0) return null;
  const t = await getTranslations({ locale, namespace: 'blog.post' });

  return (
    <div className="mt-10 border-t border-line pt-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{t('sourcesTitle')}</p>
      <ul className="mt-4 space-y-2 text-sm text-ink-muted">
        {sources.map(({ label, url, checkedAt }) => (
          <li key={url}>
            <a
              href={url}
              target="_blank"
              rel="noopener"
              className="underline underline-offset-4 transition-colors hover:text-gold"
            >
              {label}
            </a>{' '}
            <span className="text-ink-faint">({t('sourceChecked', { date: formatDate(checkedAt, locale) })})</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
