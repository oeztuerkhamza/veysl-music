import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';

/**
 * Kompakte Variante von `<BlogCta>` für die Artikelmitte. Search Console zeigt
 * Ratgeber-Artikel auf Seite 1 (z. B. Position 10 bei „türkische hochzeit"),
 * aber wer bis zum Ende scrollen muss, um den Termin zu prüfen, springt
 * vorher ab. Gleiche Texte wie der Schluss-Block, damit keine neuen
 * Übersetzungen nötig sind.
 */
export async function BlogCtaInline() {
  const t = await getTranslations('blog.post.cta');
  const tCta = await getTranslations('cta');

  return (
    <aside className="mt-12 flex flex-col items-start gap-3 rounded-lg border border-line bg-surface p-6">
      <p className="font-display text-xl text-ink">{t('title')}</p>
      <p className="text-ink-muted">{t('subtitle')}</p>
      <Button href="/anfrage" variant="gold" size="md">
        {tCta('primary')}
      </Button>
    </aside>
  );
}
