import { useLocale, useTranslations } from 'next-intl';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { Reveal } from '@/components/motion/reveal';
import { GUIDE_LINKS_BY_PAGE } from '@/components/blog/guide-links';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { getPostById, getPostSlug, resolveBlogLocale } from '@/content/blog';
import { getNearbyCities, type City } from '@/content/cities';

/**
 * "Auch gebucht in …" — links this page to its nearest neighbours plus back
 * to the core service pages, so the city cluster reads as a real regional
 * network rather than a set of orphaned pages (brief's explicit ask).
 *
 * The guides are listed by title only, not as `<GuideLinks>` cards: the same
 * three teaser texts on all 21 city pages would make them more alike.
 */
export function CityNearby({ city }: { city: City }) {
  const t = useTranslations('city');
  const tNav = useTranslations('nav');
  const tGuides = useTranslations('blog.guideLinks');
  const locale = useLocale() as Locale;
  const nearby = getNearbyCities(city, 4);
  const guides = GUIDE_LINKS_BY_PAGE.city.flatMap((id) => {
    const post = getPostById(id);
    const content = post && resolveBlogLocale(post, locale);
    return post && content ? [{ slug: getPostSlug(post, locale), title: content.title }] : [];
  });

  return (
    <Section>
      <Container>
        {nearby.length > 0 ? (
          <Reveal>
            <SectionHeading eyebrow={t('nearby.eyebrow')} title={t('nearby.title', { city: city.name })} />
            <div className="mt-8 flex flex-wrap gap-3">
              {nearby.map((n) => (
                <Link
                  key={n.slug}
                  href={{ pathname: '/hochzeits-dj/[stadt]', params: { stadt: n.slug } }}
                  className="rounded-full border border-line px-5 py-2 text-sm text-ink transition-colors hover:border-gold hover:text-gold"
                >
                  {t('hero.title', { city: n.name })}
                </Link>
              ))}
            </div>
          </Reveal>
        ) : null}

        <p className="mt-12 text-xs uppercase tracking-[0.2em] text-gold">{t('nearby.servicesTitle')}</p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {/* Cluster-Elternseite zuerst: jede Stadtseite verweist eine Ebene
              hoch auf die BW-Landesseite (Stadtseiten und BW-Seite teilen
              dieselben Sprachen de/tr/en, kein Locale-Guard nötig). */}
          <Link href="/hochzeits-dj-baden-wuerttemberg" className="text-ink-muted transition-colors hover:text-ink">
            {tNav('badenWuerttemberg')}
          </Link>
          <Link href="/hochzeit-events" className="text-ink-muted transition-colors hover:text-ink">
            {tNav('services')}
          </Link>
          <Link href="/pakete" className="text-ink-muted transition-colors hover:text-ink">
            {tNav('packages')}
          </Link>
          <Link href="/ablauf" className="text-ink-muted transition-colors hover:text-ink">
            {tNav('process')}
          </Link>
        </div>

        <p className="mt-10 text-xs uppercase tracking-[0.2em] text-gold">{tGuides('title')}</p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {guides.map(({ slug, title }) => (
            <Link
              key={slug}
              href={{ pathname: '/ratgeber/[slug]', params: { slug } }}
              className="text-ink-muted transition-colors hover:text-ink"
            >
              {title}
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
