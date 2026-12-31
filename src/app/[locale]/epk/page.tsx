import Image from 'next/image';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/content/site';
import { epkDownloads, epkImages, partnerLogos, pressMentions } from '@/content/epk';
import { PageLanguages } from '@/components/layout/page-languages';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/motion/reveal';
import { FurtherReadingLinks } from '@/components/blog/internal-links';
import { HeroProof } from '@/components/cro/hero-proof';
import { PageHero } from '@/components/pages/page-hero';
import { EpkDownloads } from '@/components/pages/epk-downloads';
import { FinalCta } from '@/components/pages/final-cta';
import { buildEpkJsonLd } from '@/components/pages/page-json-ld';
import { JsonLd } from '@/lib/json-ld';

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ locale, pathname: '/epk' });
}

export default async function EpkPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('epk');
  const tCta = await getTranslations('cta');

  const tRoot = await getTranslations();

  const bioLong = t.raw('bio.long') as string[];
  const bioHeadings = t.raw('bio.headings') as string[];
  const roles = t.raw('roles.items') as { title: string; text: string }[];
  const hasDownloads = epkDownloads.some((item) => item.href);

  return (
    <>
      <JsonLd
        data={buildEpkJsonLd({ locale, homeLabel: tRoot('nav.home'), pageLabel: tRoot('nav.epk'), bio: t('bio.short') })}
      />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
        imageSlot="epk.portrait"
      >
        <HeroProof locale={locale} />
      </PageHero>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[2fr_1fr] lg:items-start">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.2em] text-gold">{t('bioShort')}</p>
                <p className="mt-3 font-display text-2xl leading-snug text-ink">{t('bio.short')}</p>

                {bioLong.map((paragraph, index) => (
                  <div key={index} className="mt-10">
                    <h2 className="font-display text-2xl text-ink">{bioHeadings[index]}</h2>
                    <p className="mt-3 leading-relaxed text-ink-muted">{paragraph}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            {epkImages.personalStory ? (
              <Reveal>
                <figure className="overflow-hidden rounded-lg border border-line">
                  <Image
                    src={epkImages.personalStory.src}
                    alt={t('personalStoryAlt')}
                    width={epkImages.personalStory.width}
                    height={epkImages.personalStory.height}
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="h-full w-full object-cover"
                  />
                </figure>
              </Reveal>
            ) : null}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal>
            <h2 className="font-display text-3xl text-ink sm:text-4xl">{t('roles.title')}</h2>
          </Reveal>
          <div className="mt-8 grid gap-10 lg:grid-cols-[2fr_1fr] lg:items-start">
            <div>
              <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {roles.map(({ title, text }) => (
                  <div key={title}>
                    <dt className="font-display text-xl text-ink">{title}</dt>
                    <dd className="mt-2 leading-relaxed text-ink-muted">{text}</dd>
                  </div>
                ))}
              </dl>
              <FurtherReadingLinks
                links={['/hochzeit-events', '/tuerkischer-dj-stuttgart', '/islamische-hochzeit', '/echte-hochzeiten']}
                locale={locale}
                title={tRoot('blog.post.furtherReadingTitle')}
              />
            </div>

            {epkImages.setupDetail ? (
              <Reveal>
                <figure className="overflow-hidden rounded-lg border border-line">
                  <Image
                    src={epkImages.setupDetail.src}
                    alt={t('setupDetailAlt')}
                    width={epkImages.setupDetail.width}
                    height={epkImages.setupDetail.height}
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="h-full w-full object-cover"
                  />
                </figure>
              </Reveal>
            ) : null}
          </div>
        </Container>
      </Section>

      {hasDownloads ? (
        <Section>
          <Container>
            <Reveal>
              <h2 className="font-display text-3xl text-ink sm:text-4xl">{t('downloads')}</h2>
            </Reveal>
            <div className="mt-8">
              <EpkDownloads downloads={epkDownloads} />
            </div>
          </Container>
        </Section>
      ) : null}

      {partnerLogos.length > 0 ? (
        <Section>
          <Container>
            <Reveal>
              <h2 className="font-display text-3xl text-ink sm:text-4xl">{t('partnersTitle')}</h2>
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {partnerLogos.map((partner) => (
                <div key={partner.id} className="flex items-center justify-center rounded-lg border border-line bg-surface p-6">
                  <p className="text-sm text-ink-muted">{partner.name}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {pressMentions.length > 0 ? (
        <Section>
          <Container>
            <Reveal>
              <h2 className="font-display text-3xl text-ink sm:text-4xl">{t('pressTitle')}</h2>
            </Reveal>
            <ul className="mt-8 flex flex-col gap-3">
              {pressMentions.map((mention) => (
                <li key={mention.id} className="text-ink-muted">
                  {mention.outlet}
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <Section>
        <Container>
          <Reveal>
            <div className="flex flex-col items-start gap-4 rounded-lg border border-line bg-surface p-8 sm:p-10">
              <h2 className="font-display text-3xl text-ink">{t('contactTitle')}</h2>
              <p className="max-w-xl leading-relaxed text-ink-muted">{t('contactText')}</p>
              <div className="flex flex-col gap-1 text-ink-muted">
                <a href={site.contact.phoneHref} className="transition-colors hover:text-gold">
                  {site.contact.phone}
                </a>
                <a href={`mailto:${site.contact.email}`} className="transition-colors hover:text-gold">
                  {site.contact.email}
                </a>
              </div>
              <Button href="/anfrage" variant="gold" size="md">
                {tCta('primary')}
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <FinalCta compact />
      <PageLanguages locale={locale} pathname="/epk" />
    </>
  );
}
