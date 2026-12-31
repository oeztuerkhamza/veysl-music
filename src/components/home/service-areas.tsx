import { getLocale, getTranslations } from 'next-intl/server';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { Reveal } from '@/components/motion/reveal';
import { Link } from '@/i18n/navigation';
import { site } from '@/content/site';
import { getAllCities, hasCityProse } from '@/content/cities';
import { BW_SUPPORTED_LOCALES } from '@/content/region-bw';
import {
  destinationCountries,
  findDestinationCityByName,
  getDestinationCities,
  isDestinationLocale,
  localizedCityName,
  localizedCountryName,
} from '@/content/destination-cities';
import { getRegionBySlug } from '@/content/regions';
import { isTurkishDjLocale } from '@/content/turkish-dj';
import type { Locale } from '@/i18n/routing';

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink-muted">
      {children}
    </span>
  );
}

const textLinkClass = 'underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold';

const cityLinkClass =
  'inline-flex items-center rounded-full border border-gold/40 bg-surface px-4 py-2 text-sm text-ink transition-colors hover:border-gold hover:text-gold';

/**
 * Einzugsgebiet in drei Stufen — siehe site.ts.
 *
 * Die Staffelung ist eine SEO-Entscheidung: die Kernregion wird auf die
 * Städteseiten verlinkt und trägt die lokale Relevanz, Deutschland und Europa
 * zeigen die Reichweite — und führen seit 2026-10-16 ebenfalls auf eigene
 * Seiten (`/tuerkischer-dj/[stadt]`, Länderseiten). Auch für die Kernregion steht hier nur, dass er
 * dorthin kommt: „regelmäßig gebucht" ist für keine Stadt belegt.
 */
export async function ServiceAreas() {
  const t = await getTranslations('home.serviceAreas');
  const tNav = await getTranslations('nav');
  const locale = (await getLocale()) as Locale;

  // Nur Städte mit eigener Landingpage in dieser Sprache werden verlinkt.
  const destinationsOk = isDestinationLocale(locale);
  const linkable = new Map(
    getAllCities()
      .filter((city) => hasCityProse(city, locale))
      .map((city) => [city.name, city.slug])
  );

  return (
    <Section id="einzugsgebiet">
      <Container>
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} lead={t('subtitle')} />

        <Reveal>
          <div className="mt-8 space-y-8">
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-gold">{t('coreTitle')}</h3>
              <ul className="mt-3 flex flex-wrap gap-3">
                {site.serviceAreas.map((city) => {
                  const slug = linkable.get(city);
                  return (
                    <li key={city}>
                      {slug ? (
                        <Link
                          href={{ pathname: '/hochzeits-dj/[stadt]', params: { stadt: slug } }}
                          className={cityLinkClass}
                        >
                          {city}
                        </Link>
                      ) : (
                        <Chip>{city}</Chip>
                      )}
                    </li>
                  );
                })}
              </ul>
              {/* Cluster-Elternseite. Die BW-Landesseite hatte bis August 2026
                  sitewide null interne Links (SEO-Audit) — dieser Anker und der
                  Footer sind ihre Einstiege. Nur in Sprachen mit echter Seite. */}
              {BW_SUPPORTED_LOCALES.includes(locale) ? (
                <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
                  <Link href="/hochzeits-dj-baden-wuerttemberg" className={textLinkClass}>
                    {t('bwLink')}
                  </Link>
                  {isTurkishDjLocale(locale) ? (
                    <Link href="/tuerkischer-dj-baden-wuerttemberg" className={textLinkClass}>
                      {tNav('turkishDjBw')}
                    </Link>
                  ) : null}
                </p>
              ) : null}
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-gold">{t('germanyTitle')}</h3>
              <ul className="mt-3 flex flex-wrap gap-3">
                {/* Auch diese Stufe wird gegen die veröffentlichten Stadtseiten
                    aufgelöst. Mannheim hat eine — sie war von der Startseite
                    aus trotzdem nicht erreichbar, weil nur die Kernregion
                    verlinkt wurde. In die Kernregion gehört die Stadt nicht:
                    Sie liegt 95 km entfernt, außerhalb der Inklusivstrecke. */}
                {site.germanyCities.map((city) => {
                  const slug = linkable.get(city);
                  // Städte ohne Kernregion-Seite: die Zielstadt-Seite der
                  // Türkisch-Nische (nur de/tr/en, nur wenn veröffentlicht).
                  const destination = !slug && destinationsOk ? findDestinationCityByName(city) : undefined;
                  return (
                    <li key={city}>
                      {slug ? (
                        <Link
                          href={{ pathname: '/hochzeits-dj/[stadt]', params: { stadt: slug } }}
                          className={cityLinkClass}
                        >
                          {city}
                        </Link>
                      ) : destination ? (
                        <Link
                          href={{ pathname: '/tuerkischer-dj/[stadt]', params: { stadt: destination.slug } }}
                          className={cityLinkClass}
                        >
                          {localizedCityName(city, locale)}
                        </Link>
                      ) : (
                        <Chip>{city}</Chip>
                      )}
                    </li>
                  );
                })}
              </ul>
              {isTurkishDjLocale(locale) ? (
                <p className="mt-4 text-sm text-ink-muted">
                  <Link href="/tuerkischer-dj-deutschland" className={textLinkClass}>
                    {tNav('turkishDjDe')}
                  </Link>
                </p>
              ) : null}
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-gold">{t('europeTitle')}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{t('europeText')}</p>
              <ul className="mt-3 flex flex-wrap gap-3">
                {site.europeCountries.map((country) => {
                  // Länder mit eigener Seite (`/hochzeits-dj-europa/[land]`) werden verlinkt —
                  // nur in den Sprachen, in denen diese Seite ihren Text hat.
                  const entry = Object.values(destinationCountries).find((value) => value.name.de === country);
                  const region = entry?.regionSlug ? getRegionBySlug(entry.regionSlug) : undefined;
                  const regionPage = region?.locales.includes(locale) ? region : undefined;
                  return (
                    <li key={country}>
                      {regionPage ? (
                        <Link
                          href={{ pathname: '/hochzeits-dj-europa/[land]', params: { land: regionPage.slug } }}
                          className={cityLinkClass}
                        >
                          {localizedCountryName(country, locale)}
                        </Link>
                      ) : (
                        <Chip>{localizedCountryName(country, locale)}</Chip>
                      )}
                    </li>
                  );
                })}
              </ul>
              {/* Hauptstadt + eine Großstadt je Land: die Zielstadt-Seiten der
                  Türkisch-Nische. Nur in den Sprachen, die sie haben. */}
              {destinationsOk ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {getDestinationCities()
                    .filter((city) => city.country !== 'de')
                    .map((city) => (
                      <li key={city.slug}>
                        <Link
                          href={{ pathname: '/tuerkischer-dj/[stadt]', params: { stadt: city.slug } }}
                          className="inline-flex items-center rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-ink-muted transition-colors hover:border-gold hover:text-gold"
                        >
                          {city.name[locale]}
                        </Link>
                      </li>
                    ))}
                </ul>
              ) : null}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
