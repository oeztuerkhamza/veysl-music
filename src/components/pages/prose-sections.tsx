import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { Check } from 'lucide-react';
import { getPostById, getPostSlug, resolveBlogLocale } from '@/content/blog';
import { BLOG_ROUTE_LOCALES } from '@/components/blog/route-labels';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { StaticPathname } from '@/lib/seo';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Reveal } from '@/components/motion/reveal';
import { SiteImage, type SiteImageSlotKey } from '@/components/media';

interface ProseSection {
  title: string;
  paragraphs: string[];
  points?: string[];
}

/** Tags, die in den Texten einen Link auf eine feste Seite setzen: `<packages>die drei Pakete</packages>`. */
const PAGE_TAGS = {
  packages: '/pakete',
  process: '/ablauf',
  services: '/hochzeit-events',
  weddings: '/echte-hochzeiten',
  gallery: '/galerie',
  questions: '/fragen',
  about: '/epk',
  booking: '/anfrage',
  turkishDj: '/tuerkischer-dj-stuttgart',
  turkishDjBw: '/tuerkischer-dj-baden-wuerttemberg',
  turkishDjDe: '/tuerkischer-dj-deutschland',
  turkishWedding: '/tuerkische-hochzeit',
  germanTurkishWedding: '/deutsch-tuerkische-hochzeit',
  kurdishWedding: '/kurdische-hochzeit',
  islamicWedding: '/islamische-hochzeit',
  europe: '/hochzeits-dj-europa',
} as const satisfies Record<string, StaticPathname>;

/** Tags auf einen Ratgeber-Artikel, Wert ist dessen Id aus `src/content/blog`. */
const GUIDE_TAGS = {
  guideCost: 'was-kostet-ein-hochzeits-dj',
  guideSchedule: 'tuerkische-hochzeit-ablauf-musik-timing',
  guideKina: 'kina-gecesi-henna-abend-planen',
  guideNisan: 'nisan-verlobung-planen',
  guideGelinAlma: 'gelin-alma-brautabholung-musik',
  guideDavulZurna: 'davul-zurna-halay-roman-havasi',
  guideSongs: 'musik-fuer-die-hochzeit-lieder',
  guideTimeline: 'hochzeits-timeline-musterablauf',
  guideNoise: 'laermschutz-sperrzeiten-baden-wuerttemberg',
  guideGuest: 'tuerkische-hochzeit-als-gast',
  guideTwoFamilies: 'deutsch-tuerkische-hochzeit-zwei-familien',
  guideTravel: 'destination-wedding-dj-buchen',
  guideBand: 'dj-live-band-oder-beides',
  guideVenues: 'hochzeitslocation-stuttgart-dj-perspektive',
  guideIslamic: 'islamische-hochzeit-planen',
  guideCeremony: 'freie-trauung-beschallung-mikrofone-wetter',
  guideAcoustics: 'location-akustik-checkliste',
} as const;

const linkClass = 'text-ink underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold';

/**
 * Baut die Link-Tags für `t.rich`. Gibt es die Zielseite in dieser Sprache
 * nicht, bleibt der Text ohne Link stehen, statt in einen 404 zu führen.
 */
export function proseLinkTags(locale: Locale): Record<string, (chunks: ReactNode) => ReactNode> {
  const pages = Object.entries(PAGE_TAGS).map(([tag, href]) => {
    const exists = BLOG_ROUTE_LOCALES[href]?.includes(locale) ?? true;
    const render = (chunks: ReactNode) =>
      exists ? (
        <Link href={href} className={linkClass}>
          {chunks}
        </Link>
      ) : (
        chunks
      );
    return [tag, render] as const;
  });
  const guides = Object.entries(GUIDE_TAGS).map(([tag, id]) => {
    const post = getPostById(id);
    const slug = post && resolveBlogLocale(post, locale) ? getPostSlug(post, locale) : undefined;
    const render = (chunks: ReactNode) =>
      slug ? (
        <Link href={{ pathname: '/ratgeber/[slug]', params: { slug } }} className={linkClass}>
          {chunks}
        </Link>
      ) : (
        chunks
      );
    return [tag, render] as const;
  });
  return Object.fromEntries([...pages, ...guides]);
}

interface ProseSectionsProps {
  /** Namespace mit einem Array `sections`: `{ title, paragraphs[], points?[] }`. */
  namespace: string;
  locale: Locale;
  /** ICU-Werte wie `{ years, events }`. */
  values?: Record<string, string | number>;
  /** Foto unter einer Überschrift, je Position im Array. */
  images?: Record<number, SiteImageSlotKey>;
}

/**
 * Ausführlicher Textteil einer Landingpage: Überschrift links, Text rechts.
 * Alle Texte stehen in `messages/*.json`; die Tags oben setzen interne Links
 * mitten im Satz. Fehlt `sections` in einer Sprache, rendert die Komponente
 * nichts.
 */
export async function ProseSections({ namespace, locale, values, images }: ProseSectionsProps) {
  const t = await getTranslations({ locale, namespace });
  if (!t.has('sections')) return null;
  const sections = t.raw('sections') as ProseSection[];
  const rich = { ...values, ...proseLinkTags(locale) };

  return (
    <Section>
      <Container>
        <div className="divide-y divide-line border-y border-line">
          {sections.map((section, index) => (
            <Reveal key={section.title} className="grid gap-6 py-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:py-16">
              <div>
                <h2 className="text-display-3 font-medium text-ink">{t(`sections.${index}.title`, values)}</h2>
                {images?.[index] ? (
                  <SiteImage slot={images[index]} sizes="(min-width: 1024px) 26rem, 100vw" className="mt-6" />
                ) : null}
              </div>
              <div className="space-y-4 leading-relaxed text-ink-muted">
                {section.paragraphs.map((_, paragraph) => (
                  <p key={paragraph}>{t.rich(`sections.${index}.paragraphs.${paragraph}`, rich)}</p>
                ))}
                {section.points ? (
                  <ul className="space-y-2 pt-2">
                    {section.points.map((_, point) => (
                      <li key={point} className="flex gap-3">
                        <Check className="mt-1 size-4 shrink-0 text-gold" aria-hidden />
                        <span>{t.rich(`sections.${index}.points.${point}`, rich)}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
