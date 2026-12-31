import { defineRouting } from 'next-intl/routing';

/**
 * Acht Sprachen. Die Reihenfolge steuert auch den Sprachumschalter.
 *
 * de — Hauptmarkt (.de-Domain, Region Stuttgart)
 * tr — türkischsprachige Paare in Deutschland (Kernzielgruppe)
 * ku — kurdischsprachige Paare (Kurmancî, lateinische Schrift)
 * ar — arabischsprachige Paare in Deutschland und Europa
 * en — internationale und Destination Weddings
 * nl — Niederlande und Flandern (Belgien); große türkische Community
 * fr — Grenzregion Elsass/Frankreich, außerdem Wallonien (Belgien)
 * es — spanischsprachige Paare
 *
 * Hinweis Belgien: kein eigenes Locale nötig — Flandern wird über nl,
 * Wallonien über fr und die Ostkantone über de abgedeckt.
 *
 * `ar` steht direkt hinter `tr`/`ku`, weil diese drei zusammen die religiös
 * geprägte Zielgruppe tragen. `/islamische-hochzeit` erscheint seit dem
 * 2026-08-27 wieder in allen acht Sprachen (ISLAMIC_SUPPORTED_LOCALES in
 * src/content/islamic.ts) — für diese drei ist die Seite der Kern, für die
 * übrigen eine Ebene neben dem Hochzeits-Angebot.
 */
export const locales = ['de', 'tr', 'ku', 'ar', 'en', 'nl', 'fr', 'es'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'de';

/** Anzeigename im Sprachumschalter — immer in der jeweiligen Sprache selbst. */
export const localeNames: Record<Locale, string> = {
  de: 'Deutsch',
  tr: 'Türkçe',
  ku: 'Kurdî',
  ar: 'العربية',
  en: 'English',
  nl: 'Nederlands',
  fr: 'Français',
  es: 'Español',
};

/** BCP-47 für <html lang>, Intl-Formatierung und og:locale. */
export const localeTags: Record<Locale, string> = {
  de: 'de-DE',
  tr: 'tr-TR',
  ku: 'ku',
  ar: 'ar',
  en: 'en-GB',
  nl: 'nl-NL',
  fr: 'fr-FR',
  es: 'es-ES',
};

/**
 * hreflang-Codes — bewusst OHNE Regionsanteil, anders als `localeTags`.
 *
 * `hreflang="tr-TR"` matcht Nutzer mit türkischer Sprache **in der Türkei**.
 * Die Kernzielgruppe dieser Website sind aber türkischsprachige Paare **in
 * Deutschland** (BRAND-FACTS.md) — mit `tr-TR` fielen genau sie auf das
 * deutsche x-default zurück, statt die türkische Fassung zu sehen. Das bloße
 * `tr` matcht Türkischsprachige in jedem Land; dasselbe Argument gilt für
 * `en-GB` (internationale Gäste sitzen nicht nur in Großbritannien), `nl-NL`
 * (Flandern!) und `fr-FR` (Wallonien, Elsass-Grenzgänger mit fr-CH/fr-BE).
 *
 * `localeTags` bleibt regional für `<html lang>`, Intl-Formatierung und
 * og:locale — dort ist die Regionsangabe korrekt bzw. harmlos. Nur hreflang
 * (buildMetadata in src/lib/seo.ts und die Sitemap) nutzt diese Map.
 */
export const hreflangTags: Record<Locale, string> = {
  de: 'de',
  tr: 'tr',
  ku: 'ku',
  ar: 'ar',
  en: 'en',
  nl: 'nl',
  fr: 'fr',
  es: 'es',
};

export const ogLocales: Record<Locale, string> = {
  de: 'de_DE',
  tr: 'tr_TR',
  ku: 'ku',
  ar: 'ar_AR',
  en: 'en_GB',
  nl: 'nl_NL',
  fr: 'fr_FR',
  es: 'es_ES',
};

/**
 * Schreibrichtung für das `dir`-Attribut am `<html>`-Element.
 *
 * Arabisch ist die erste und bislang einzige Sprache dieses Projekts, die von
 * rechts nach links läuft. Das Attribut ist dabei kein Detail, sondern die
 * einzige Stelle, an der die Richtung überhaupt gesetzt wird: Das Layout
 * arbeitet durchgehend mit logischen CSS-Eigenschaften (`ms-*`/`me-*`,
 * `text-start`/`text-end`, `ps-*`/`pe-*`), die ihre Seite aus genau diesem
 * Attribut ableiten. Fehlt es, rendert die arabische Seite in korrektem
 * Arabisch, aber mit spiegelverkehrtem Layout.
 */
export const localeDirs: Record<Locale, 'ltr' | 'rtl'> = {
  de: 'ltr',
  tr: 'ltr',
  ku: 'ltr',
  ar: 'rtl',
  en: 'ltr',
  nl: 'ltr',
  fr: 'ltr',
  es: 'ltr',
};

/**
 * Lokalisierte Slugs — jede Sprache bekommt eigene, keyword-optimierte URLs.
 * Siehe Projektplan A.8 (Mehrsprachigkeit) und A.5 (On-Page SEO).
 *
 * ⚠️ Die kurdischen Slugs sind zur Prüfung durch den Übersetzer markiert.
 *
 * ⚠️ Die arabischen Slugs stehen bewusst in **lateinischer Umschrift**, nicht
 * in arabischer Schrift. Eine URL in arabischer Schrift wird beim Teilen und
 * in der Suchergebnisliste prozentkodiert und ist dann unlesbar — dieselbe
 * Regel, aus der die türkischen Slugs ihre Diakritika verlieren
 * (`gürültü` → `gurultu`). Sie tragen das arabische Suchwort, sind aber
 * ebenfalls zur Prüfung durch einen Muttersprachler markiert.
 */
export const pathnames = {
  '/': '/',
  '/hochzeit-events': {
    de: '/hochzeit-events',
    tr: '/dugun-etkinlik',
    ku: '/dawet-u-sahi',
    ar: '/afrah-wa-munasabat',
    en: '/weddings-events',
    nl: '/bruiloften-events',
    fr: '/mariages-evenements',
    es: '/bodas-eventos',
  },
  '/pakete': {
    de: '/pakete',
    tr: '/paketler',
    ku: '/paket',
    ar: '/bakat',
    en: '/packages',
    nl: '/pakketten',
    fr: '/formules',
    es: '/paquetes',
  },
  '/echte-hochzeiten': {
    de: '/echte-hochzeiten',
    tr: '/gercek-dugunler',
    ku: '/daweten-rastin',
    ar: '/afrah-haqiqiyya',
    en: '/real-weddings',
    nl: '/echte-bruiloften',
    fr: '/vrais-mariages',
    es: '/bodas-reales',
  },
  '/ablauf': {
    de: '/ablauf',
    tr: '/nasil-calisiyoruz',
    ku: '/pevajo',
    ar: '/kayfa-naamal',
    en: '/how-it-works',
    nl: '/werkwijze',
    fr: '/deroulement',
    es: '/proceso',
  },
  '/anfrage': {
    de: '/anfrage',
    tr: '/teklif-al',
    ku: '/daxwaz',
    ar: '/talab-ard',
    en: '/booking',
    nl: '/aanvraag',
    fr: '/demande',
    es: '/solicitud',
  },
  /**
   * Programmatische Local-SEO-Landingpages: eine Seite pro Stadt im
   * Einzugsgebiet (~200 km um Stuttgart). Stärkster Hebel für
   * "Hochzeits-DJ <Stadt>"-Suchanfragen. Siehe src/content/cities.ts.
   */
  '/hochzeits-dj/[stadt]': {
    de: '/hochzeits-dj/[stadt]',
    tr: '/dugun-dj/[stadt]',
    ku: '/dj-dawete/[stadt]',
    ar: '/dj-afrah/[stadt]',
    en: '/wedding-dj/[stadt]',
    nl: '/bruiloft-dj/[stadt]',
    fr: '/dj-mariage/[stadt]',
    es: '/dj-boda/[stadt]',
  },
  /**
   * Landes-Ebene: „Hochzeits-DJ Baden-Württemberg".
   *
   * Diese Suchanfrage gehört laut docs/SEO-COMPETITIVE-ANALYSIS.md §1 zu den
   * drei Kernabfragen dieses Markts — und hatte bis hierher **keine Seite**.
   * Die Startseite zielt auf Stuttgart, die Stadtseiten je auf ihre Stadt,
   * `/hochzeits-dj-europa` auf Länder außerhalb Deutschlands. Die Ebene
   * dazwischen, das eigene Bundesland, war unbesetzt; „Baden-Württemberg" kam
   * nur in Fließtext vor, in keinem Titel und keiner Überschrift.
   *
   * Sie ist zugleich der fehlende Knoten im Städte-Cluster: Die acht
   * Stadtseiten hatten keine gemeinsame Elternseite (`/hochzeits-dj` lief in
   * einen 404), verlinkten sich also nur seitwärts über `nearby`.
   */
  '/hochzeits-dj-baden-wuerttemberg': {
    de: '/hochzeits-dj-baden-wuerttemberg',
    tr: '/dugun-dj-baden-wuerttemberg',
    ku: '/dj-dawete-baden-wuerttemberg',
    ar: '/dj-afrah-baden-wuerttemberg',
    en: '/wedding-dj-baden-wuerttemberg',
    nl: '/bruiloft-dj-baden-wuerttemberg',
    fr: '/dj-mariage-baden-wuerttemberg',
    es: '/dj-boda-baden-wuerttemberg',
  },
  /**
   * Nischen-Landingpage „Türkischer DJ Stuttgart".
   *
   * Die Abfragegruppe (türkischer dj, türkischer dj stuttgart, dj türkische
   * hochzeit) ist im eigenen Keyword-Map als Sekundärziel der Start- und
   * Stadtseiten geführt — aber kein Titel, keine H1 und keine Seite trug die
   * Wortgruppe selbst (Audit August 2026). Der stärkste Wettbewerber des
   * Markts (tuerkischerdj.com, seit 2000) besetzt genau sie. Gleichzeitig ist
   * das bikulturelle Angebot laut BRAND-FACTS.md der Kern des Geschäfts —
   * eine eigene Seite dafür ist also keine Doorway-Page, sondern die Seite
   * zum tatsächlichen Produkt.
   *
   * **Nur de/tr/en** — siehe TURKISH_DJ_SUPPORTED_LOCALES in
   * src/content/turkish-dj.ts; die übrigen Sprachen liefern `notFound()`
   * (gleiche Mechanik wie /islamische-hochzeit und die BW-Seite).
   */
  '/tuerkischer-dj-stuttgart': {
    de: '/tuerkischer-dj-stuttgart',
    tr: '/turk-dj-stuttgart',
    ku: '/dj-tirki-stuttgart',
    ar: '/dj-turki-stuttgart',
    en: '/turkish-dj-stuttgart',
    nl: '/turkse-dj-stuttgart',
    fr: '/dj-turc-stuttgart',
    es: '/dj-turco-stuttgart',
  },
  /**
   * Landes-Ebene der Türkisch-Nische: „Türkischer DJ Baden-Württemberg".
   *
   * Dieselbe Lücke, die `/hochzeits-dj-baden-wuerttemberg` für die
   * Hochzeits-Abfrage geschlossen hat, bestand für die Türkisch-Abfrage
   * weiter: `/tuerkischer-dj-stuttgart` trägt „türkischer dj (stuttgart)",
   * aber „türkischer dj baden-württemberg" bzw. „baden-württemberg türk dj"
   * hatte keine Seite — obwohl die Stuttgart-Seite selbst in ihrer FAQ
   * landesweite Buchbarkeit zusagt. Der stärkste Wettbewerber
   * (tuerkischerdj.com) nennt ~35 Städte auf einer einzigen Seite; eine
   * echte Landesseite mit Städte-Cluster dahinter ist der strukturelle
   * Vorteil, den docs/SEO-COMPETITIVE-ANALYSIS.md §2 beschreibt.
   *
   * Abgrenzung gegen Kannibalisierung, gleiche Logik wie beim Geschwister:
   * - /tuerkischer-dj-stuttgart → Stadt-Abfrage („türkischer dj stuttgart")
   * - diese Seite → Landes-Abfrage („türkischer dj baden-württemberg",
   *   tr „baden-württemberg türk dj") und die städteoffene Kurzform
   *   („türkischer dj" aus Karlsruhe, Heilbronn, Ulm …)
   * - die Stadtseiten `/hochzeits-dj/[stadt]` behalten „türkischer dj
   *   {stadt}" als dokumentiertes Sekundärziel (SEO-KEYWORD-MAP.md §2) —
   *   bewusst KEIN eigenes `/tuerkischer-dj/[stadt]`-Cluster: 19 weitere
   *   Seiten ohne eigenständig belegbaren Inhalt wären genau die
   *   Doorway-Falle aus docs/SEO-CITY-STRATEGY.md §5.
   *
   * **Nur de/tr/en** — TURKISH_DJ_SUPPORTED_LOCALES gilt für beide Seiten
   * der Nische (src/content/turkish-dj.ts), die übrigen Sprachen liefern
   * `notFound()`.
   */
  '/tuerkischer-dj-baden-wuerttemberg': {
    de: '/tuerkischer-dj-baden-wuerttemberg',
    tr: '/turk-dj-baden-wuerttemberg',
    ku: '/dj-tirki-baden-wuerttemberg',
    ar: '/dj-turki-baden-wuerttemberg',
    en: '/turkish-dj-baden-wuerttemberg',
    nl: '/turkse-dj-baden-wuerttemberg',
    fr: '/dj-turc-baden-wuerttemberg',
    es: '/dj-turco-baden-wuerttemberg',
  },
  /**
   * Bundes-Ebene der Türkisch-Nische: „Türkischer DJ" ohne Ortszusatz und
   * „türk dj almanya".
   *
   * Die nackte Kopfabfrage „türkischer dj" hatte keine eigene Seite — die
   * Stuttgart-Seite trägt die Stadt-, die BW-Seite die Landes-Variante; wer
   * aus München oder Köln sucht, fand keine passende Ebene. Der türkische
   * Slug `turk-dj-almanya` ist aus den beiden Varianten extrapoliert, die
   * SEO-KEYWORD-MAP.md §3 tatsächlich führt (`türk düğün dj almanya`,
   * `almanya düğün dj` — beide bis dahin nur auf Startseiten-Fließtext
   * geroutet); die kürzeste Form beider ist genau diese Wortgruppe.
   *
   * Faktenrahmen wie beim Europa-Cluster: `site.germanyCities` ist eine
   * „deutschlandweit **buchbar**"-Aussage („Schwerpunkt Ballungsräume",
   * site.ts) — KEINE Auftritts-Referenz. Die Seite formuliert durchgehend
   * Buchbarkeit + Anfahrtsmodell und behauptet keinen Auftritt, den
   * `verifiedInternational`/BRAND-FACTS nicht deckt. Und bewusst KEINE
   * `/tuerkischer-dj/muenchen`-Stadtseiten: ohne belegbare lokale Substanz
   * wären das Doorway-Pages (dieselbe Entscheidung, mit derselben
   * Begründung, wie beim Europa-Cluster eine Ebene tiefer zu bleiben).
   * ⚠️ Diese Entscheidung hat der Betreiber am 2026-10-16 ausdrücklich
   * anders getroffen — siehe `/tuerkischer-dj/[stadt]` direkt darunter.
   *
   * **Nur de/tr/en** — TURKISH_DJ_SUPPORTED_LOCALES, wie die beiden
   * Geschwister der Nische.
   */
  '/tuerkischer-dj-deutschland': {
    de: '/tuerkischer-dj-deutschland',
    tr: '/turk-dj-almanya',
    ku: '/dj-tirki-almanya',
    ar: '/dj-turki-almanya',
    en: '/turkish-dj-germany',
    nl: '/turkse-dj-duitsland',
    fr: '/dj-turc-allemagne',
    es: '/dj-turco-alemania',
  },
  /**
   * Zielstädte der Türkisch-Nische: „Türkischer DJ München", „Viyana Türk DJ",
   * „Turkish DJ Amsterdam" — die großen Städte außerhalb der Kernregion, in
   * Deutschland und (Hauptstadt + eine weitere Großstadt je Land) im Ausland.
   * Die Liste und ihre Texte stehen in `src/content/destination-cities.ts`.
   *
   * ⚠️ Das ist eine bewusste Abkehr von der früheren Linie (siehe die beiden
   * Kommentare darüber und docs/SEO-EUROPE-STRATEGY.md §1): Städte ohne
   * belegbare lokale Substanz galten als Doorway-Risiko. Der Betreiber hat am
   * 2026-10-16 entschieden, dass türkisch Suchende in diesen Städten ihn
   * finden sollen. Die Risiken werden deshalb im Inhalt abgefangen — eigener
   * Text je Stadt, „buchbar" statt „regelmäßig gebucht", ehrliche Aussage
   * dort, wo es keine nennenswerte Community gibt — und per Schalter
   * (`published`, `hasDestinationProse()`) begrenzbar. Das Markup trägt `areaServed` und
   * keine Geschäftsadresse: Es sagt selbst, dass dies keine Local-Pack-Seiten
   * sind.
   *
   * Der Slug ist für alle Sprachen derselbe (ASCII, `muenchen`, `zuerich`).
   * **Nur de/tr/en** — TURKISH_DJ_SUPPORTED_LOCALES, wie die Geschwister.
   */
  '/tuerkischer-dj/[stadt]': {
    de: '/tuerkischer-dj/[stadt]',
    tr: '/turk-dj/[stadt]',
    ku: '/dj-tirki/[stadt]',
    ar: '/dj-turki/[stadt]',
    en: '/turkish-dj/[stadt]',
    nl: '/turkse-dj/[stadt]',
    fr: '/dj-turc/[stadt]',
    es: '/dj-turco/[stadt]',
  },
  /**
   * Kultur-Landingpages: „Deutsch-türkische Hochzeit", „Türkische Hochzeit"
   * und „Kurdische Hochzeit" — je eine eigene Seite für die Suchabsicht
   * „DJ für diese Art von Feier". Abgrenzung zur Türkisch-Nische oben: Dort
   * geht es um den Ort/die Reichweite („türkischer DJ Stuttgart/Deutschland"),
   * hier um die Art der Feier und ihre Dramaturgie.
   *
   * **Nur de/tr/en** — siehe WEDDING_CULTURE_SUPPORTED_LOCALES in
   * src/content/wedding-cultures.ts; die übrigen Sprachen liefern
   * `notFound()` (gleiche Mechanik wie /tuerkischer-dj-stuttgart). Die Slugs
   * für ku/ar/nl/fr/es stehen trotzdem hier, weil `pathnames` jede Sprache
   * verlangt.
   *
   * ⚠️ Die kurdischen und arabischen Slugs sind — wie alle in dieser Datei —
   * zur Prüfung durch einen Muttersprachler markiert.
   */
  '/deutsch-tuerkische-hochzeit': {
    de: '/deutsch-tuerkische-hochzeit',
    tr: '/alman-turk-dugunu',
    ku: '/daweta-alman-tirki',
    ar: '/zafaf-almani-turki',
    en: '/german-turkish-wedding',
    nl: '/duits-turkse-bruiloft',
    fr: '/mariage-germano-turc',
    es: '/boda-germano-turca',
  },
  '/tuerkische-hochzeit': {
    de: '/tuerkische-hochzeit',
    tr: '/turk-dugunu',
    ku: '/daweta-tirki',
    ar: '/zafaf-turki',
    en: '/turkish-wedding',
    nl: '/turkse-bruiloft',
    fr: '/mariage-turc',
    es: '/boda-turca',
  },
  '/kurdische-hochzeit': {
    de: '/kurdische-hochzeit',
    tr: '/kurt-dugunu',
    ku: '/daweta-kurdi',
    ar: '/zafaf-kurdi',
    en: '/kurdish-wedding',
    nl: '/koerdische-bruiloft',
    fr: '/mariage-kurde',
    es: '/boda-kurda',
  },
  /**
   * Reichweiten-Ebene: europaweite Buchbarkeit auf **Länder**-Ebene, bewusst
   * nicht auf Städte-Ebene. Städteseiten außerhalb der Kernregion wären
   * Doorway Pages und würden das lokale Cluster gefährden, das tatsächlich
   * rankt. Siehe src/content/regions.ts und docs/SEO-EUROPE-STRATEGY.md.
   */
  '/hochzeits-dj-europa': {
    de: '/hochzeits-dj-europa',
    tr: '/dugun-dj-avrupa',
    ku: '/dj-dawete-ewropa',
    ar: '/dj-afrah-oroba',
    en: '/wedding-dj-europe',
    nl: '/bruiloft-dj-europa',
    fr: '/dj-mariage-europe',
    es: '/dj-boda-europa',
  },
  '/hochzeits-dj-europa/[land]': {
    de: '/hochzeits-dj-europa/[land]',
    tr: '/dugun-dj-avrupa/[land]',
    ku: '/dj-dawete-ewropa/[land]',
    ar: '/dj-afrah-oroba/[land]',
    en: '/wedding-dj-europe/[land]',
    nl: '/bruiloft-dj-europa/[land]',
    fr: '/dj-mariage-europe/[land]',
    es: '/dj-boda-europa/[land]',
  },
  '/galerie': {
    de: '/galerie',
    tr: '/galeri',
    ku: '/wene-u-video',
    ar: '/suwar-wa-fidyo',
    en: '/gallery',
    nl: '/fotos-videos',
    fr: '/galerie-photos',
    es: '/galeria',
  },
  /**
   * Islamische/religiös geprägte Hochzeiten — eigene Landingpage, weil das
   * die einzige Suchintention im ganzen Keyword-Map ist, für die es im
   * deutschsprachigen Markt praktisch kein Angebot gibt: Anbieter positionieren
   * sich entweder religiös ODER als Party-DJ, nie als beides. Genau diese
   * Kombination ist hier aber das Produkt. Inhalt: messages/*.json →
   * "islamic", Fragen aus src/content/answers.ts (Kategorie `islamisch`),
   * Begründung in docs/SEO-KEYWORD-MAP.md §5.
   *
   * **Alle acht Sprachen** — der Kunde hat die religiös geprägte Ebene am
   * 2026-08-27 wieder für jede Sprache freigegeben (siehe
   * ISLAMIC_SUPPORTED_LOCALES in src/content/islamic.ts). Zwischen dem
   * 2026-08-05 und diesem Datum war sie auf tr/ku/ar begrenzt; dass die Slugs
   * aller acht Sprachen in dieser Zeit stehen blieben, ist der Grund, warum
   * die Öffnung eine Zeile Code war und keine Routing-Änderung.
   */
  '/islamische-hochzeit': {
    de: '/islamische-hochzeit',
    tr: '/islami-dugun',
    ku: '/daweta-islami',
    ar: '/zafaf-islami',
    en: '/islamic-wedding',
    nl: '/islamitische-bruiloft',
    fr: '/mariage-musulman',
    es: '/boda-islamica',
  },
  /**
   * Antwort-Hub für GEO (Generative Engine Optimization): ~40 ausführlich
   * beantwortete Fragen, server-gerendert und FAQPage-ausgezeichnet, damit
   * KI-Assistenten die Seite als Quelle zitieren können. Siehe
   * src/content/answers.ts und docs/GEO-STRATEGY.md.
   */
  '/fragen': {
    de: '/fragen',
    tr: '/sorular',
    ku: '/pirs',
    ar: '/asila-shaia',
    en: '/questions',
    nl: '/veelgestelde-vragen',
    fr: '/questions-frequentes',
    es: '/preguntas-frecuentes',
  },
  /**
   * Ratgeber/Blog — 15 Guide-Artikel plus Vorlagen für echte Hochzeiten.
   * Trägt die Long-Tail-Suchanfragen, die zur Buchung führen
   * („was kostet ein Hochzeits-DJ", „kına gecesi planen" …).
   * Inhalte: src/content/blog/, Redaktionsplan: docs/BLOG-PLAN.md
   */
  '/ratgeber': {
    de: '/ratgeber',
    tr: '/rehber',
    ku: '/reber',
    ar: '/dalil',
    en: '/guide',
    nl: '/gids',
    fr: '/conseils',
    es: '/consejos',
  },
  '/ratgeber/[slug]': {
    de: '/ratgeber/[slug]',
    tr: '/rehber/[slug]',
    ku: '/reber/[slug]',
    ar: '/dalil/[slug]',
    en: '/guide/[slug]',
    nl: '/gids/[slug]',
    fr: '/conseils/[slug]',
    es: '/consejos/[slug]',
  },
  /**
   * Eine Seite je Location, in der DJ Veys gespielt hat (CMS-Collection
   * `venues`, nur mit Einverständnis der Location veröffentlichbar). Sie trägt
   * die Suche „DJ <Location-Name>" — die konkreteste Anfrage, die ein Paar
   * stellt, sobald der Saal feststeht. de/tr/en (VENUE_SUPPORTED_LOCALES in
   * src/content/venues.ts); die übrigen fünf liefern `notFound()`.
   */
  '/hochzeitslocation/[slug]': {
    de: '/hochzeitslocation/[slug]',
    tr: '/dugun-salonu/[slug]',
    ku: '/cihe-dawete/[slug]',
    ar: '/qaat-afrah/[slug]',
    en: '/wedding-venue/[slug]',
    nl: '/trouwlocatie/[slug]',
    fr: '/salle-mariage/[slug]',
    es: '/salon-boda/[slug]',
  },
  '/epk': '/epk',
  '/kontakt': {
    de: '/kontakt',
    tr: '/iletisim',
    ku: '/tekili',
    ar: '/tawasul',
    en: '/contact',
    nl: '/contact',
    fr: '/contact',
    es: '/contacto',
  },
  '/impressum': {
    de: '/impressum',
    tr: '/kunye',
    ku: '/impressum',
    ar: '/bayan-qanuni',
    en: '/imprint',
    nl: '/colofon',
    fr: '/mentions-legales',
    es: '/aviso-legal',
  },
  '/datenschutz': {
    de: '/datenschutz',
    tr: '/gizlilik',
    ku: '/parastina-daneyan',
    ar: '/siyasat-alkhususiya',
    en: '/privacy',
    nl: '/privacybeleid',
    fr: '/confidentialite',
    es: '/privacidad',
  },
} satisfies Record<string, string | Record<Locale, string>>;

export type AppPathname = keyof typeof pathnames;

export const routing = defineRouting({
  locales,
  defaultLocale,
  // Deutsch liegt auf der Root (.de-Domain), alle anderen unter /<locale>
  localePrefix: 'as-needed',
  /**
   * Keine automatische Weiterleitung anhand des Accept-Language-Headers.
   *
   * Grund ist SEO: Googlebot crawlt überwiegend aus den USA mit englischem
   * Accept-Language. Mit aktivierter Erkennung würde die Startseite "/" für
   * den Crawler auf "/en" umleiten — die deutsche Hauptseite, auf die der
   * gesamte Local-SEO-Plan zielt, wäre unter ihrer kanonischen URL nicht
   * erreichbar. "/" liefert deshalb immer Deutsch; die Sprachwahl trifft
   * der Nutzer über den Umschalter, und hreflang sagt Google, welche
   * Sprachversion für wen gilt.
   */
  localeDetection: false,
  /**
   * Kein hreflang im HTTP-Header `Link`.
   *
   * next-intl schickt diesen Header standardmäßig mit und baut ihn aus dem
   * Routen-Template: alle acht Sprachen, der Slug der aktuellen Seite
   * unverändert übernommen. Beides stimmt hier nicht. Stadt-, Landes- und
   * Kulturseiten gibt es nur auf de/tr/en, und Ratgeber-Slugs sind je Sprache
   * verschieden. `/tuerkischer-dj/aarhus` meldete damit `/fr/dj-turc/aarhus`
   * (404), `/nl/gids/nisan-turkse-verloving-gids` meldete
   * `/ratgeber/nisan-turkse-verloving-gids` (308 oder 404).
   *
   * Google ist dem gefolgt: Im Dezember 2026 standen 520 Adressen als 404 in
   * der Search Console, fast alle in Sprachen, in denen es die Seite nie gab,
   * während `/tuerkische-hochzeit` noch nie gecrawlt worden war.
   *
   * hreflang kommt ausschließlich aus `buildMetadata()` und der Sitemap; beide
   * kennen die vorhandenen Sprachfassungen. `scripts/seo-check.mjs` schlägt
   * an, falls der Header zurückkehrt.
   */
  alternateLinks: false,
  pathnames,
});
