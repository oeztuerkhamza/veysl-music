/**
 * Country-level "reach" landing pages — Europe-wide availability, deliberately
 * NOT city-level. Route: `/hochzeits-dj-europa` (hub) and
 * `/hochzeits-dj-europa/[land]` (country pages) — see src/i18n/routing.ts.
 *
 * WHY COUNTRY-LEVEL, NOT CITY-LEVEL (see docs/SEO-EUROPE-STRATEGY.md for the
 * full argument): a Stuttgart-based business cannot rank in a foreign city's
 * Google local pack — that requires proximity and a Google Business Profile
 * there, neither of which exists. Mass-producing "Hochzeits-DJ <Oslo/
 * Amsterdam/…>" pages would be a textbook doorway-page pattern under Google's
 * spam policies, and the penalty is domain-wide — it would drag down the
 * genuinely winnable `/hochzeits-dj/[stadt]` cluster with it. Five countries,
 * each with real, differentiated substance, beats twenty templated ones.
 *
 * HARD RULES (mirrors src/content/cities.ts's discipline exactly):
 *
 *  - `verified` is `true` for EXACTLY ONE entry: Österreich/Wien — the one
 *    booking in these five countries confirmed in `.claude/BRAND-FACTS.md`
 *    (`site.verifiedInternational`). It is not the only one abroad: the client
 *    published a wedding in Hostivice near Prague in the CMS, so never write
 *    "the only place outside Germany". Every other country is phrased as
 *    AVAILABILITY ("buchbar in …", "wir reisen an"), never as track record
 *    ("regelmäßig gebucht in …"). Do not flip a second country to `verified`
 *    without the client confirming a real, nameable event.
 *  - No invented venues, past events, partners or diaspora statistics. Where
 *    this file makes a diaspora claim, it is deliberately qualitative
 *    ("one of the larger Turkish communities in Western Europe") and never a
 *    fabricated number — there is no per-country research doc analogous to
 *    docs/SEO-CITY-STRATEGY.md's cited Statistisches-Landesamt figures for
 *    these five countries, so inventing a percentage here would violate
 *    CONTRACT.md §3 "No fabricated data" the same way a fake review count
 *    would.
 *  - `languagesNote` must say, on every single country page, that live
 *    hosting is German/Turkish/English ONLY (`site.stats.hostingLanguages`).
 *    Never claim French, Dutch or any other live-hosting language — see
 *    HANDOVER.md §8: the French page exists so Alsace/Wallonia readers can
 *    read and enquire, NOT because moderation happens in French. Follow that
 *    exact distinction for Niederlande (Dutch) too.
 *
 * LOCALES: `de` is mandatory for every field. `en` and `tr` are written for
 * all five countries (destination-wedding search + the bicultural core
 * audience). `fr` is written ONLY for Frankreich and Belgien, matching
 * routing.ts's own stated intent ("fr — Grenzregion Elsass/Frankreich,
 * außerdem Wallonien (Belgien)") — writing thin machine-filler French for
 * Österreich/Schweiz/Niederlande would be worse than not shipping it, per
 * the same instruction cities.ts already follows for ku/fr/es. `ku` is
 * deliberately NOT written yet for any country, despite the genuine
 * Kurdish-diaspora relevance of Niederlande/Belgien (see `kurdishDiaspora`)
 * — flagged in docs/SEO-EUROPE-STRATEGY.md as the most promising follow-up,
 * pending a qualified Kurmancî writer rather than a rushed draft. `es` is
 * skipped entirely: no established relevance to any of these five countries.
 */

import type { Locale } from '@/i18n/routing';

/**
 * Localized freeform text: German is mandatory, every other locale is
 * optional. A locale with nothing written here simply doesn't render that
 * block — never a German paragraph on an English/Turkish/French page. Same
 * type as `src/content/cities.ts`'s `LocalizedProse`, intentionally
 * duplicated (not imported) so this module has no dependency on a file
 * another agent owns.
 */
export type LocalizedProse = { de: string } & Partial<Record<Locale, string>>;

export interface RegionFaqEntry {
  question: LocalizedProse;
  answer: LocalizedProse;
}

export interface Region {
  /** URL-safe, lowercase, no umlauts — e.g. 'oesterreich'. */
  slug: string;
  /** Localized country name — country names are NOT the same string across locales (unlike city names). */
  name: LocalizedProse;
  /** The name as a sentence needs it: "in der Schweiz", "in die Schweiz", "für die Schweiz". German articles and Turkish suffixes cannot be built from `name`. */
  phrases: { in: LocalizedProse; to: LocalizedProse; for: LocalizedProse };
  /** The city used as the headline distance anchor (e.g. 'Wien', 'Zürich'), in every locale the country page exists in. */
  referenceCity: LocalizedProse;
  /**
   * Straight-line Stuttgart → `referenceCity`, km. General-knowledge
   * approximation, same discipline as the smaller/less-precisely-sourced
   * entries in `docs/SEO-CITY-STRATEGY.md` — verify via luftlinie.org before
   * publishing an exact number on the live site.
   */
  distanceKm: number;
  /**
   * `true` for exactly one entry (Österreich). Drives "bereits gespielt in"
   * vs. "buchbar in" wording — see the file-level doc comment.
   */
  verified: boolean;
  verifiedCity?: LocalizedProse;
  /** Gates the diaspora section's emphasis — kept explicit per country rather than assumed. */
  turkishDiaspora: boolean;
  kurdishDiaspora: boolean;
  /** Why this country, in this couple's own words — never a template with the name swapped. */
  intro: LocalizedProse;
  /** Travel logistics from Stuttgart and how it's quoted (see `messages.packages.note`: itemised, not padded). */
  logistics: LocalizedProse;
  /** What changes abroad: equipment shipped vs. rented locally, power standard, venue noise rules. */
  whatChanges: LocalizedProse;
  /** The Turkish/Kurdish diaspora angle — the genuine, honest advantage abroad. */
  diaspora: LocalizedProse;
  /** Explicit hosting-language honesty note — DE/TR/EN only, every time, no exceptions. */
  languagesNote: LocalizedProse;
  /** 2–3 country-specific FAQ pairs. Does not duplicate the shared FAQ on /ablauf or the hub's own FAQ. */
  faq: RegionFaqEntry[];
}

/** Resolves a `LocalizedProse` field for one locale — WITHOUT falling back to German. */
export function resolveLocalized(text: LocalizedProse | undefined, locale: Locale): string | undefined {
  return text?.[locale];
}

/** Placeholders for the texts under `regions.country` in messages/*.json. */
export function countryValues(region: Region, locale: Locale) {
  const pick = (text: LocalizedProse) => resolveLocalized(text, locale) ?? text.de;
  return {
    country: pick(region.name),
    inCountry: pick(region.phrases.in),
    toCountry: pick(region.phrases.to),
    forCountry: pick(region.phrases.for),
  };
}

/**
 * Locales this module is currently ALLOWED to render, independent of how
 * much real prose is written below.
 *
 * ⚠️ Deliberately capped at `['de', 'en']` for now — NOT `['de', 'en', 'tr']`
 * / `[…, 'fr']` — even though full German, English, Turkish (and French for
 * Frankreich/Belgien) prose is already written for every country. Reason:
 * the UI chrome for this route family (`regions.*` in `messages/*.json`) has
 * only been added to `de.json`/`en.json` so far — `tr.json`, `ku.json`,
 * `fr.json` and `es.json` don't have the namespace yet (pending the
 * orchestrator's translator sync pass, see docs/SEO-EUROPE-STRATEGY.md).
 * `useTranslations('regions...')` throws on a missing namespace, and
 * `generateStaticParams` would otherwise happily declare `{ locale: 'tr',
 * land: 'oesterreich' }` as a param to prerender — which would break `next
 * build`, not just render untranslated. Unlike `city.*` (already present in
 * all six locale files before per-city prose was added), `regions.*` is a
 * brand-new namespace, so there is no existing safety net to lean on here.
 *
 * ✅ ERLEDIGT (August 2026): Der Übersetzungs-Sync ist durch. Der `regions`-
 * Namespace liegt inzwischen in ALLEN acht Sprachdateien vollständig vor
 * (`regions.hub` und `regions.country` je 8 bzw. 12 Schlüssel, nachgeprüft).
 * Damit ist die oben beschriebene Sperre gegenstandslos geworden — sie hat
 * aber weiter gegriffen und die fertig geschriebene türkische Prosa aller
 * fünf Länder sowie die französische für Frankreich und Belgien
 * unveröffentlicht gehalten.
 *
 * `tr` ist hier die teuerste Auslassung gewesen, nicht irgendeine: Die
 * türkischsprachige Zielgruppe ist laut .claude/BRAND-FACTS.md der Kernmarkt,
 * und Zürich, Basel und Straßburg liegen näher an Stuttgart als manche
 * deutsche Großstadt.
 *
 * Die eigentliche Inhaltsprüfung macht ohnehin `hasRegionProse()` weiter
 * unten — ein Land ohne echte Prosa in einer Sprache fällt dort heraus,
 * unabhängig davon, was hier steht. Diese Liste sagt nur noch, welche
 * Sprachen überhaupt in Frage kommen.
 */
const BASE_SUPPORTED_LOCALES: readonly Locale[] = ['de', 'en', 'tr'];

/**
 * For the hub page (`/hochzeits-dj-europa/page.tsx`), which has no
 * per-country locale set of its own to derive readiness from — it guards
 * itself with `if (!HUB_SUPPORTED_LOCALES.includes(locale)) notFound();`
 * before calling `useTranslations('regions.hub')`, same reasoning as
 * `BASE_SUPPORTED_LOCALES` above. Includes `nl`: `messages/nl.json`'s
 * `regions.hub.*` block is complete (verified directly), and the hub itself
 * has no per-country content gate to worry about.
 *
 * `tr` und `fr` sind im August 2026 dazugekommen — beide haben den
 * vollständigen `regions.hub`-Block, und beide haben ab jetzt auch
 * Länderseiten, auf die der Hub verlinken kann (tr: alle fünf, fr:
 * Frankreich und Belgien). Ein Hub ohne Ziele wäre eine leere Seite; das
 * ist der Grund, warum diese Liste nicht einfach alle acht Sprachen führt.
 */
export const HUB_SUPPORTED_LOCALES: readonly Locale[] = ['de', 'en', 'nl', 'tr', 'fr'];

/** True if `region` has real, complete prose (all six prose fields + full FAQ) for `locale`. */
export function hasRegionProse(region: Region, locale: Locale): boolean {
  if (locale === 'de') return true; // mandatory — every listed country has German prose.
  const proseFields: LocalizedProse[] = [
    region.intro,
    region.logistics,
    region.whatChanges,
    region.diaspora,
    region.languagesNote,
  ];
  const hasProse = proseFields.every((field) => Boolean(field[locale]));
  const hasFaq = region.faq.length > 0 && region.faq.every((f) => Boolean(f.question[locale] && f.answer[locale]));
  return hasProse && hasFaq;
}

/**
 * Per-country candidate locale sets — MESSAGE-FILE readiness, not content
 * readiness (content readiness is `hasRegionProse`'s job, applied below).
 *
 *  - `de`, `en`, `tr`: überall (via `BASE_SUPPORTED_LOCALES`). Türkisch kam
 *    im August 2026 dazu, nachdem der Übersetzungs-Sync alle acht
 *    Sprachdateien mit dem vollständigen `regions`-Namespace versorgt hatte;
 *    die türkische Prosa lag für alle fünf Länder längst geschrieben vor.
 *  - `nl`: nur `niederlande` und `belgien` — dort und nur dort existiert
 *    niederländische Prosa (Niederlande + Flandern, siehe
 *    `src/i18n/routing.ts`).
 *  - `fr`: `frankreich` und `belgien` — die beiden Länder mit französischer
 *    Prosa (Frankreich selbst und die Wallonie). Für Frankreich ist das
 *    zugleich die einzige Sprache, in der die Zielgruppe dort tatsächlich
 *    sucht; Straßburg liegt rund 110 km von Stuttgart.
 *  - `ku`, `es`, `ar`: weiterhin nirgends. Der Namespace ist zwar da, die
 *    Prosa in diesem File ist es nicht — `hasRegionProse()` würde sie
 *    ohnehin herausfiltern, sie hier zu führen wäre nur irreführend.
 */
const CANDIDATE_LOCALES_BY_SLUG: Record<string, readonly Locale[]> = {
  oesterreich: BASE_SUPPORTED_LOCALES,
  schweiz: [...BASE_SUPPORTED_LOCALES, 'fr'],
  niederlande: ['de', 'en', 'nl', 'tr'],
  belgien: ['de', 'en', 'nl', 'tr', 'fr'],
  frankreich: ['de', 'en', 'tr', 'fr'],
};

export function getReadyLocalesForRegion(region: Region): Locale[] {
  const candidates = CANDIDATE_LOCALES_BY_SLUG[region.slug] ?? BASE_SUPPORTED_LOCALES;
  return candidates.filter((locale) => hasRegionProse(region, locale));
}

/**
 * The five country pages the brief asks for — quality over coverage. The
 * remaining seven entries in `site.europeCountries` (Luxemburg, Italien,
 * Spanien, Dänemark, Schweden, Norwegen, Vereinigtes Königreich) stay
 * "buchbar" chips on the homepage (`home.serviceAreas`) and are reachable via
 * `/anfrage` — they do not get dedicated pages until real substance (a
 * booking, a specific diaspora hook, a client-confirmed travel radius)
 * exists for one of them. See docs/SEO-EUROPE-STRATEGY.md §"why five, not
 * twelve".
 */
export const allRegionEntries: Region[] = [
  {
    slug: 'oesterreich',
    name: { de: 'Österreich', en: 'Austria', tr: 'Avusturya' },
    phrases: {
      in: { de: 'in Österreich', en: 'in Austria', tr: 'Avusturya’da' },
      to: { de: 'nach Österreich', en: 'to Austria', tr: 'Avusturya’ya' },
      for: { de: 'für Österreich', en: 'for Austria', tr: 'Avusturya için' },
    },
    referenceCity: { de: 'Wien', en: 'Vienna', tr: 'Viyana', fr: 'Vienne', nl: 'Wenen' },
    distanceKm: 535,
    verified: true,
    verifiedCity: { de: 'Wien', en: 'Vienna', tr: 'Viyana', fr: 'Vienne', nl: 'Wenen' },
    turkishDiaspora: true,
    kurdishDiaspora: false,
    intro: {
      de: 'In Wien hat DJ Veys bereits gespielt, zu sehen im Instagram-Highlight „Viyana“. Österreich ist damit kein theoretisches „wir kommen überallhin“: Anreise, Techniktransport und ein voller Abend im Ausland sind erprobt. Eine weitere Auslandshochzeit, in Hostivice bei Prag, steht mit Datum und Gästezahl bei den echten Hochzeiten.',
      en: 'DJ Veys has already played in Vienna; you can see it in the “Viyana” highlight on Instagram. So Austria is not a theoretical “we travel anywhere”: the journey, the equipment transport and a full night abroad are tried and tested. Another wedding abroad, in Hostivice near Prague, is listed with its date and guest numbers among the real weddings.',
      tr: 'DJ Veys Viyana’da daha önce çaldı; Instagram’daki “Viyana” öne çıkanında görebilirsiniz. Yani Avusturya kâğıt üzerinde bir “her yere geliriz” sözü değil: yol, ekipman taşıma ve yurt dışında dolu dolu bir gece denenmiş işler. Yurt dışındaki bir başka düğün, Prag yakınındaki Hostivice, tarihi ve davetli sayısıyla gerçek düğünler sayfasında yer alıyor.',
    },
    logistics: {
      de: 'Stuttgart und Wien liegen rund 535 Kilometer Luftlinie auseinander. Die Anfahrt ist hier also nicht enthalten: Fahrt, gegebenenfalls ein Flug und mindestens eine Übernachtung stehen im Angebot als einzelne Posten, genauso wie bei jedem Ziel außerhalb des 50-Kilometer-Umkreises.',
      en: 'Stuttgart and Vienna are about 535 km apart in a straight line, so travel is not included here: the drive, possibly a flight, and at least one overnight stay are listed as separate items in your quote, just like for any destination outside the 50 km radius.',
      tr: 'Stuttgart ile Viyana arası kuş uçuşu yaklaşık 535 kilometre. Bu yüzden yol burada fiyata dahil değil: yol, gerekirse uçuş ve en az bir gecelik konaklama teklifte ayrı kalemler olarak yazılır. 50 kilometrelik çevrenin dışındaki her yer için kural aynıdır.',
    },
    whatChanges: {
      de: 'Steckdosen und Spannung sind in Österreich dieselben wie in Deutschland, technisch ist es also der einfachste Fall unter den fünf Ländern. Ob die komplette Technik mitreist oder ein Teil vor Ort gemietet wird, hängt vom Saal ab und wird vorab geklärt. Sperrstunde und Lautstärke sind je nach Bundesland und Location verschieden; wir fragen beides direkt beim Veranstaltungsort ab.',
      en: 'Sockets and voltage in Austria are the same as in Germany, which makes it the simplest of the five countries technically. Whether all the equipment travels along or part of it is hired locally depends on the hall and is settled beforehand. Closing times and volume limits vary by federal state and venue; we ask the venue about both directly.',
      tr: 'Avusturya’da priz ve voltaj Almanya’dakiyle aynıdır; teknik açıdan beş ülke arasında en kolayı budur. Ekipmanın tamamı mı gelir, yoksa bir kısmı orada mı kiralanır, salona bağlıdır ve önceden netleştirilir. Kapanış saati ve ses sınırı eyalete ve mekâna göre değişir; ikisini de doğrudan mekâna sorarız.',
    },
    diaspora: {
      de: 'In Österreich lebt eine große türkische Community, vor allem in Wien und in Vorarlberg. Für deutsch-türkische und türkische Hochzeiten, oft mit Gästen aus beiden Ländern, braucht es einen DJ, der Halay genauso sicher spielt wie einen Walzer und der auf Deutsch, Türkisch und Englisch durch den Abend führt.',
      en: 'Austria has a large Turkish community, above all in Vienna and in Vorarlberg. German-Turkish and Turkish weddings, often with guests from both countries, need a DJ who plays halay as confidently as a waltz and who hosts the evening in German, Turkish and English.',
      tr: 'Avusturya’da büyük bir Türk topluluğu yaşıyor, en çok Viyana ve Vorarlberg’de. Her iki ülkeden davetlinin geldiği Alman-Türk ve Türk düğünlerinde halayı da vals kadar rahat çalan, akşamı Almanca, Türkçe ve İngilizce yöneten bir DJ gerekir.',
    },
    languagesNote: {
      de: 'Live moderiert wird ausschließlich auf Deutsch, Türkisch und Englisch – das gilt für Österreich genauso wie für Stuttgart. Für ein rein deutschsprachiges Fest in Wien ändert das nichts; für eine deutsch-türkische Feier ist es meist genau die Kombination, nach der gesucht wird.',
      en: "Live hosting is German, Turkish and English only — the same in Austria as in Stuttgart. For a purely German-speaking celebration in Vienna, that changes nothing; for a German-Turkish one, it's usually exactly the combination people are looking for.",
      tr: 'Sunuculuk yalnızca Almanca, Türkçe ve İngilizce yapılır; bu, Avusturya’da da Stuttgart’taki gibidir. Viyana’da tamamen Almanca bir düğün için bir şey değişmez. Alman-Türk düğünlerinde ise çoğu zaman aranan tam da budur.',
    },
    faq: [
      {
        question: {
          de: 'Haben Sie schon einmal in Österreich gespielt?',
          en: 'Have you played in Austria before?',
          tr: 'Daha önce Avusturya’da çaldınız mı?',
        },
        answer: {
          de: 'Ja, in Wien, dokumentiert im Instagram-Highlight „Viyana“. Andere österreichische Städte sind ebenso buchbar, dort gibt es aber noch keine eigene Referenz.',
          en: 'Yes, in Vienna, documented in the “Viyana” highlight on Instagram. Other Austrian cities can be booked just the same, but there is no reference from there yet.',
          tr: 'Evet, Viyana’da; Instagram’daki “Viyana” öne çıkanında görülebilir. Avusturya’nın diğer şehirlerine de geliyoruz, ama oralardan henüz gösterebileceğimiz bir düğün yok.',
        },
      },
      {
        question: {
          de: 'Was kostet eine Hochzeit in Österreich zusätzlich zum Stuttgarter Angebot?',
          en: 'What does a wedding in Austria cost on top of a Stuttgart quote?',
          tr: 'Avusturya’daki bir düğün, Stuttgart teklifine ek olarak ne kadar tutar?',
        },
        answer: {
          de: 'Dazu kommen Fahrt oder Flug und Übernachtung. Beides steht als eigener Posten im Angebot, bevor Sie einen Vertrag unterschreiben.',
          en: 'The drive or flight and accommodation come on top. Both are listed as separate items in the quote before you sign a contract.',
          tr: 'Yol ya da uçuş ile konaklama eklenir. İkisi de sözleşmeyi imzalamadan önce teklifte ayrı kalemler olarak yazılır.',
        },
      },
    ],
  },
  {
    slug: 'schweiz',
    name: { de: 'Schweiz', en: 'Switzerland', tr: 'İsviçre', fr: 'Suisse' },
    phrases: {
      in: { de: 'in der Schweiz', en: 'in Switzerland', tr: 'İsviçre’de', fr: 'en Suisse' },
      to: { de: 'in die Schweiz', en: 'to Switzerland', tr: 'İsviçre’ye', fr: 'en Suisse' },
      for: { de: 'für die Schweiz', en: 'for Switzerland', tr: 'İsviçre için', fr: 'pour la Suisse' },
    },
    referenceCity: { de: 'Zürich', en: 'Zurich', tr: 'Zürih', fr: 'Zurich', nl: 'Zürich' },
    distanceKm: 165,
    verified: false,
    turkishDiaspora: true,
    kurdishDiaspora: false,
    intro: {
      de: 'Die Schweiz ist von Stuttgart aus schnell erreicht und zugleich das einzige der fünf Länder außerhalb von EU und Eurozone. Das ändert praktische Details, vor allem den Zoll für mitgeführte Technik. Gleich bleiben Ablauf, Technik und die Moderation auf Deutsch, Türkisch und Englisch.',
      en: 'Switzerland is a short trip from Stuttgart and the only one of these five countries outside the EU and the eurozone. That changes practical details, above all customs for the equipment. What stays the same is the process, the equipment and the hosting in German, Turkish and English.',
      tr: 'İsviçre Stuttgart’a yakın, ama bu beş ülke arasında AB ve euro bölgesi dışında kalan tek ülke. Bu bazı pratik ayrıntıları değiştirir, en başta götürülen ekipmanın gümrüğünü. Süreç, ekipman ve Almanca, Türkçe, İngilizce sunuculuk ise aynı kalır.',
      fr: 'La Suisse est vite atteinte depuis Stuttgart et c’est le seul de ces cinq pays situé hors de l’UE et de la zone euro. Cela change des détails pratiques, surtout la douane pour le matériel transporté. Le déroulement, le matériel et l’animation en allemand, en turc et en anglais restent les mêmes.',
    },
    logistics: {
      de: 'Rund 165 Kilometer Luftlinie trennen Stuttgart und Zürich. Je nach Ort und Ende der Feier geht das ohne Übernachtung, was die Kosten gegenüber weiter entfernten Zielen senkt. Die Strecke steht trotzdem einzeln im Angebot, und für den Zoll mit der Technik planen wir zusätzliche Zeit ein.',
      en: 'Stuttgart and Zurich are about 165 km apart in a straight line. Depending on the place and on when the party ends, this works without an overnight stay, which keeps costs below those for destinations further away. The distance is still listed separately in the quote, and we plan extra time for customs with the equipment.',
      tr: 'Stuttgart ile Zürih arası kuş uçuşu yaklaşık 165 kilometre. Yere ve düğünün bitiş saatine göre konaklamadan da dönülebilir; bu, daha uzak yerlere göre masrafı azaltır. Yol yine de teklifte ayrı yazılır, ekipmanla gümrükten geçmek için de ek süre ayrılır.',
      fr: 'Environ 165 kilomètres à vol d’oiseau séparent Stuttgart de Zurich. Selon le lieu et l’heure de fin de la fête, cela peut se faire sans nuitée, ce qui réduit les frais par rapport à des destinations plus lointaines. Le trajet figure malgré tout séparément dans le devis, et nous prévoyons du temps en plus pour la douane avec le matériel.',
    },
    whatChanges: {
      de: 'Die Schweiz hat eigene Steckdosen (Typ J). Ob Adapter reichen oder ein Teil der Anlage vor Ort geliehen wird, klären wir vorab mit der Location. Der größte Unterschied zu den EU-Ländern: Die Schweiz liegt außerhalb der Zollunion. Mitgeführte Technik reist deshalb mit einem Carnet ATA, dem internationalen Zolldokument für vorübergehend ausgeführte Berufsausrüstung. Das ist ein bekanntes, planbares Verfahren. Endzeiten und Lautstärke fragen wir direkt bei der Location ab.',
      en: 'Switzerland has its own sockets (type J). Whether adapters are enough or part of the system is hired locally is settled with the venue beforehand. The biggest difference from the EU countries: Switzerland is outside the customs union. The equipment therefore travels with an ATA Carnet, the international customs document for professional equipment taken abroad temporarily. It is a well-known procedure that can be planned. We ask the venue directly about end times and volume limits.',
      tr: 'İsviçre’de prizler farklıdır (J tipi). Adaptör yeter mi, yoksa ekipmanın bir kısmı orada mı kiralanır, önceden mekânla netleştirilir. AB ülkelerinden en büyük fark gümrük: İsviçre gümrük birliğinin dışında olduğu için ekipman ATA Karnesi ile taşınır. Bu, geçici olarak yurt dışına çıkarılan mesleki ekipman için kullanılan uluslararası gümrük belgesidir; bilinen ve planlanabilen bir işlemdir. Bitiş saatini ve ses sınırını doğrudan mekâna sorarız.',
      fr: 'La Suisse a ses propres prises (type J). Nous voyons à l’avance avec le lieu si des adaptateurs suffisent ou si une partie du matériel est louée sur place. La plus grande différence avec les pays de l’UE : la Suisse est hors de l’union douanière. Le matériel voyage donc avec un carnet ATA, le document douanier international pour l’équipement professionnel exporté temporairement. C’est une procédure connue, qui se planifie. Nous demandons directement au lieu les horaires de fin et les limites de volume.',
    },
    diaspora: {
      de: 'Auch in der Schweiz lebt eine große türkische Community, besonders im Raum Zürich und Basel. Paare mit Familie auf beiden Seiten der Grenze brauchen jemanden, der Deutsch und Türkisch spricht und beide Feierkulturen kennt. So muss sich keine Seite mit einem Abend abfinden, der nur für die andere gemacht ist.',
      en: 'Switzerland, too, has a large Turkish community, especially around Zurich and Basel. Couples with family on both sides of the border need someone who speaks German and Turkish and knows both ways of celebrating. That way neither side has to sit through an evening made only for the other.',
      tr: 'İsviçre’de de, özellikle Zürih ve Basel çevresinde, büyük bir Türk topluluğu yaşıyor. Ailesi sınırın iki yanında olan çiftlere Almanca ve Türkçe konuşan, iki kutlama kültürünü de bilen biri gerekir. Böylece hiçbir taraf yalnızca diğeri için hazırlanmış bir gece geçirmez.',
      fr: 'La Suisse compte elle aussi une importante communauté turque, surtout dans les régions de Zurich et de Bâle. Les couples dont la famille vit des deux côtés de la frontière ont besoin de quelqu’un qui parle allemand et turc et qui connaît les deux façons de faire la fête. Ainsi, personne ne passe une soirée pensée seulement pour l’autre côté.',
    },
    languagesNote: {
      de: 'Moderiert wird live auf Deutsch, Türkisch und Englisch. Für die Deutschschweiz passt das direkt. Für die französisch- und die italienischsprachige Schweiz sagen wir es offen: Moderation auf Französisch oder Italienisch bieten wir nicht an.',
      en: "Live hosting is in German, Turkish and English. That fits German-speaking Switzerland directly; for French- or Italian-speaking Switzerland, we're upfront: we don't offer live hosting in French or Italian.",
      tr: 'Sunuculuk Almanca, Türkçe ve İngilizce yapılır. Almanca konuşulan İsviçre için bu tam uyar. Fransızca ve İtalyanca konuşulan bölgeler için açıkça söyleyelim: Fransızca ya da İtalyanca sunuculuk yapmıyoruz.',
      fr: "L'animation se fait en direct en allemand, en turc et en anglais. Cela convient directement à la Suisse alémanique ; pour la Suisse romande ou italienne, il faut le dire clairement : nous ne proposons pas d'animation en direct en français ou en italien.",
    },
    faq: [
      {
        question: {
          de: 'Ist die Schweiz trotz Nicht-EU-Land problemlos buchbar?',
          en: 'Is Switzerland straightforward to book despite not being an EU country?',
          tr: 'İsviçre AB üyesi değil; yine de sorunsuz gelebiliyor musunuz?',
          fr: "La Suisse est-elle facile à réserver bien qu'elle ne soit pas membre de l'UE ?",
        },
        answer: {
          de: 'Ja. Der Ablauf ist derselbe wie bei jeder anderen Auslandsanfrage – Anfahrt, Zoll für die Technik und Übernachtung (falls nötig) werden im Angebot einzeln ausgewiesen, bevor Sie sich festlegen.',
          en: 'Yes. The process is the same as any other international enquiry — travel, customs for the equipment and accommodation (if needed) are itemised in the quote before you commit.',
          tr: 'Evet. Süreç diğer yurt dışı taleplerindeki gibidir: yol, ekipmanın gümrüğü ve gerekiyorsa konaklama, siz karar vermeden önce teklifte ayrı ayrı yazılır.',
          fr: "Oui. Le déroulement est le même que pour toute autre demande à l'étranger : le déplacement, la douane pour le matériel et l'hébergement (si nécessaire) sont détaillés séparément dans le devis avant que vous ne vous engagiez.",
        },
      },
      {
        question: {
          de: 'Spielen Sie auch in der französisch- oder italienischsprachigen Schweiz?',
          en: 'Do you also play in French- or Italian-speaking Switzerland?',
          tr: 'Fransızca veya İtalyanca konuşulan İsviçre bölgelerinde de çalıyor musunuz?',
          fr: "Jouez-vous aussi en Suisse romande ou en Suisse italienne ?",
        },
        answer: {
          de: 'Musikalisch ja, moderiert wird aber auch dort auf Deutsch, Türkisch und Englisch, nicht auf Französisch oder Italienisch. Überlegen Sie vorab, ob das für Ihre Gäste passt.',
          en: 'Musically, yes, but hosting there is also in German, Turkish and English, not in French or Italian. Please consider beforehand whether that works for your guests.',
          tr: 'Müzik için evet. Anonslar orada da Almanca, Türkçe ve İngilizce yapılır, Fransızca ya da İtalyanca değil. Bunun davetlilerinize uyup uymadığını önceden düşünün.',
          fr: 'Pour la musique, oui. L’animation se fait toutefois là aussi en allemand, en turc et en anglais, pas en français ni en italien. Réfléchissez à l’avance si cela convient à vos invités.',
        },
      },
    ],
  },
  {
    slug: 'niederlande',
    // `nl` (Dutch) prose added below now that `src/i18n/routing.ts` ships a
    // real `nl` locale ("Niederlande und Flandern (Belgien)") with the
    // `regions` namespace already synced into `messages/nl.json` — see this
    // agent's final report for the native-review flag (same discipline as
    // the `tr`/`fr` copy elsewhere in this file).
    name: { de: 'Niederlande', en: 'Netherlands', tr: 'Hollanda', nl: 'Nederland' },
    phrases: {
      in: { de: 'in den Niederlanden', en: 'in the Netherlands', tr: 'Hollanda’da', nl: 'in Nederland' },
      to: { de: 'in die Niederlande', en: 'to the Netherlands', tr: 'Hollanda’ya', nl: 'naar Nederland' },
      for: { de: 'für die Niederlande', en: 'for the Netherlands', tr: 'Hollanda için', nl: 'voor Nederland' },
    },
    referenceCity: { de: 'Amsterdam', en: 'Amsterdam', tr: 'Amsterdam', fr: 'Amsterdam', nl: 'Amsterdam' },
    distanceKm: 500,
    verified: false,
    turkishDiaspora: true,
    kurdishDiaspora: true,
    intro: {
      de: 'In Rotterdam, Den Haag und Amsterdam leben seit Jahrzehnten große türkische und kurdische Communities. Für Hochzeiten mit Familie in beiden Ländern bringt DJ Veys Halay, Govend und internationale Musik mit und moderiert auf Deutsch, Türkisch und Englisch.',
      en: 'Rotterdam, The Hague and Amsterdam have been home to large Turkish and Kurdish communities for decades. For weddings with family in both countries, DJ Veys brings halay, govend and international music and hosts in German, Turkish and English.',
      tr: 'Rotterdam, Lahey ve Amsterdam’da on yıllardır büyük Türk ve Kürt toplulukları yaşıyor. Ailesi iki ülkeye dağılmış çiftlerin düğünlerinde DJ Veys halay, govend ve uluslararası müziği bir arada çalıyor, Almanca, Türkçe ve İngilizce anons yapıyor.',
      nl: 'In Rotterdam, Den Haag en Amsterdam wonen al tientallen jaren grote Turkse en Koerdische gemeenschappen. Voor bruiloften met familie in beide landen brengt DJ Veys halay, govend en internationale muziek mee en presenteert hij in het Duits, Turks en Engels.',
    },
    logistics: {
      de: 'Stuttgart und Amsterdam liegen rund 500 Kilometer Luftlinie auseinander. Die Technik reist meist im Transporter mit. Anfahrt, mindestens eine Übernachtung und mögliche Mautkosten stehen einzeln im Angebot.',
      en: 'Stuttgart and Amsterdam are about 500 km apart in a straight line. The equipment usually travels along in the van. Travel, at least one overnight stay and any tolls are listed separately in the quote.',
      tr: 'Stuttgart ile Amsterdam arası kuş uçuşu yaklaşık 500 kilometre. Ekipman çoğunlukla ekipman aracıyla gelir. Yol, en az bir gecelik konaklama ve olası geçiş ücretleri teklifte ayrı ayrı yazılır.',
      nl: 'Stuttgart en Amsterdam liggen hemelsbreed ongeveer 500 kilometer uit elkaar. De apparatuur reist meestal mee in de bus. De reis, minstens één overnachting en eventuele tol staan apart in de offerte.',
    },
    whatChanges: {
      de: 'Steckdosen und Spannung sind wie in Deutschland, technisch ist also nichts umzustellen. Anders ist die Nacht geregelt: Schließzeiten legt jede Gemeinde selbst fest, und viele Säle haben zusätzlich eigene Lautstärkegrenzen. Beides klären wir vorab mit der Location.',
      en: 'Sockets and voltage are the same as in Germany, so nothing has to be changed technically. The night rules differ: each municipality sets its own closing times, and many halls add their own volume limits. We clarify both with the venue in advance.',
      tr: 'Priz ve voltaj Almanya’daki gibidir, teknik olarak değişen bir şey yok. Gece kuralları ise farklı: kapanış saatini her belediye kendisi belirler, birçok salon da ayrıca ses sınırı koyar. İkisini de önceden mekânla konuşuruz.',
      nl: 'Stopcontacten en spanning zijn hetzelfde als in Duitsland, technisch verandert er dus niets. De nachtregels zijn anders: elke gemeente bepaalt zelf de sluitingstijden en veel zalen hebben daarnaast eigen geluidslimieten. Beide bespreken wij vooraf met de locatie.',
    },
    diaspora: {
      de: 'Viele türkische und kurdische Familien leben in und um Rotterdam und Den Haag. Auf zweisprachigen Hochzeiten laufen Halay und Govend neben Popmusik, die auch die niederländischen Gäste kennen. Schicken Sie mit der Anfrage die Lieder beider Seiten; daraus entsteht im Planungsgespräch die Reihenfolge des Abends.',
      en: 'Many Turkish and Kurdish families live in and around Rotterdam and The Hague. At bilingual weddings, halay and govend run alongside pop music the Dutch guests know too. Send the songs of both sides with your enquiry; the planning call turns them into the order of the evening.',
      tr: 'Birçok Türk ve Kürt aile Rotterdam ve Lahey çevresinde yaşıyor. İki dilli düğünlerde halay ve govend, Hollandalı davetlilerin de bildiği pop müzikle yan yana çalınır. Taleple birlikte iki tarafın şarkılarını gönderin; akşamın sırası planlama görüşmesinde bunlardan çıkar.',
      nl: 'Veel Turkse en Koerdische families wonen in en rond Rotterdam en Den Haag. Op tweetalige bruiloften klinken halay en govend naast popmuziek die ook de Nederlandse gasten kennen. Stuur bij uw aanvraag de nummers van beide kanten mee; in het planningsgesprek ontstaat daaruit de volgorde van de avond.',
    },
    languagesNote: {
      de: 'Moderiert wird auf Deutsch, Türkisch und Englisch, nicht auf Niederländisch. Diese Seite gibt es auch auf Niederländisch, damit Sie bequem lesen und anfragen können. Auf der Feier selbst gibt es keine niederländische Moderation.',
      en: 'Hosting is in German, Turkish and English, not in Dutch. This page also exists in Dutch so that you can read and enquire comfortably. At the celebration itself there is no Dutch hosting.',
      tr: 'Sunuculuk Almanca, Türkçe ve İngilizce yapılır, Felemenkçe yapılmaz. Rahatça okuyup yazabilmeniz için bu sayfanın Felemenkçesi de var. Düğünde ise Felemenkçe anons olmaz.',
      nl: 'Live wordt er gepresenteerd in het Duits, Turks en Engels – Nederlands hoort daar niet bij. Deze pagina bestaat wél in het Nederlands, zodat u comfortabel kunt lezen en aanvragen; op de avond zelf moet u geen Nederlandstalige presentatie verwachten.',
    },
    faq: [
      {
        question: {
          de: 'Moderieren Sie auch auf Niederländisch?',
          en: 'Do you also host in Dutch?',
          tr: 'Felemenkçe sunuculuk da yapıyor musunuz?',
          nl: 'Presenteert u ook in het Nederlands?',
        },
        answer: {
          de: 'Nein. Moderiert wird auf Deutsch, Türkisch und Englisch. Sprechen viele Gäste nur Niederländisch, übersetzt am besten jemand aus Familie oder Freundeskreis die wichtigsten Ansagen.',
          en: 'No. Hosting is in German, Turkish and English. If many guests speak only Dutch, it is best if a relative or friend translates the main announcements.',
          tr: 'Hayır. Sunuculuk Almanca, Türkçe ve İngilizce yapılır. Davetlilerin çoğu yalnızca Felemenkçe konuşuyorsa önemli anonsları aileden ya da arkadaşlardan birinin çevirmesi iyi olur.',
          nl: 'Nee. Er wordt gepresenteerd in het Duits, Turks en Engels. Spreken veel gasten alleen Nederlands, dan vertaalt het liefst iemand uit de familie of vriendenkring de belangrijkste aankondigingen.',
        },
      },
      {
        question: {
          de: 'Wie läuft der Techniktransport in die Niederlande ab?',
          en: 'How does equipment transport to the Netherlands work?',
          tr: 'Hollanda’ya ekipman taşıması nasıl işliyor?',
          nl: 'Hoe komt de apparatuur naar Nederland?',
        },
        answer: {
          de: 'Die komplette Technik reist in der Regel im eigenen Transporter mit. Details zu Auf- und Abbauzeiten und Stromanschluss werden im Vorgespräch mit Ihnen und der Location geklärt.',
          en: "The full equipment setup usually travels by van. Details on setup/teardown times and power supply are clarified in the planning call with you and the venue.",
          tr: 'Ekipmanın tamamı genellikle ekipman aracıyla gelir. Kurulum ve toplama saatleri ile elektrik bağlantısı, sizinle ve mekânla yapılan ön görüşmede netleştirilir.',
          nl: 'De volledige apparatuur reist meestal mee in een busje. Details over op- en afbouwtijden en stroomvoorziening worden besproken tijdens het planningsgesprek met u en de locatie.',
        },
      },
    ],
  },
  {
    slug: 'belgien',
    // `nl` covers Flanders here (per routing.ts: "nl — Niederlande und
    // Flandern (Belgien)"), `fr` covers Wallonia — same "written-language
    // reach ≠ hosting language" split already established for Frankreich.
    // `fr` is not yet enabled site-wide (see `getReadyLocalesForRegion`
    // above), but the prose stays ready for when it is.
    name: { de: 'Belgien', en: 'Belgium', tr: 'Belçika', fr: 'Belgique', nl: 'België' },
    phrases: {
      in: { de: 'in Belgien', en: 'in Belgium', tr: 'Belçika’da', fr: 'en Belgique', nl: 'in België' },
      to: { de: 'nach Belgien', en: 'to Belgium', tr: 'Belçika’ya', fr: 'en Belgique', nl: 'naar België' },
      for: { de: 'für Belgien', en: 'for Belgium', tr: 'Belçika için', fr: 'pour la Belgique', nl: 'voor België' },
    },
    referenceCity: { de: 'Brüssel', en: 'Brussels', tr: 'Brüksel', fr: 'Bruxelles', nl: 'Brussel' },
    distanceKm: 415,
    verified: false,
    turkishDiaspora: true,
    kurdishDiaspora: true,
    intro: {
      de: 'In Belgien spricht man im Norden Niederländisch und im Süden Französisch, und in Brüssel trifft sich beides. Für deutsch-türkische und türkische Familien sind vor allem Brüssel und Antwerpen wichtig, wo die Community über Jahrzehnte gewachsen ist.',
      en: 'Belgium speaks Dutch in the north and French in the south, and Brussels brings the two together. For German-Turkish and Turkish families, Brussels and Antwerp matter most, with communities that have grown over decades.',
      tr: 'Belçika’nın kuzeyinde Felemenkçe, güneyinde Fransızca konuşulur; Brüksel’de ikisi buluşur. Alman-Türk ve Türk aileler için en önemli yerler, topluluğun on yıllardır yaşadığı Brüksel ve Anvers.',
      fr: 'En Belgique, on parle néerlandais au nord et français au sud, et Bruxelles réunit les deux. Pour les familles germano-turques et turques, ce sont surtout Bruxelles et Anvers qui comptent, où la communauté s’est construite au fil des décennies.',
      nl: 'In België spreekt men in het noorden Nederlands en in het zuiden Frans, en in Brussel komt het samen. Voor Duits-Turkse en Turkse families zijn vooral Brussel en Antwerpen belangrijk, waar de gemeenschap in tientallen jaren is gegroeid.',
    },
    logistics: {
      de: 'Zwischen Stuttgart und Brüssel liegen rund 415 Kilometer Luftlinie. Anfahrt mit dem Transporter, Übernachtung und bei großen Feiern ein zusätzlicher Tag für Auf- und Abbau stehen einzeln im Angebot.',
      en: 'Stuttgart and Brussels are about 415 km apart in a straight line. Travel by van, an overnight stay and, for large celebrations, an extra day for setup and teardown are listed separately in the quote.',
      tr: 'Stuttgart ile Brüksel arası kuş uçuşu yaklaşık 415 kilometre. Ekipman aracıyla yol, konaklama ve büyük düğünlerde kurulumla toplama için ek bir gün teklifte ayrı ayrı yazılır.',
      fr: 'Stuttgart et Bruxelles sont distantes d’environ 415 kilomètres à vol d’oiseau. Le déplacement en camionnette, la nuitée et, pour les grandes fêtes, une journée de plus pour le montage et le démontage figurent séparément dans le devis.',
      nl: 'Stuttgart en Brussel liggen hemelsbreed ongeveer 415 kilometer uit elkaar. De reis met de bus, een overnachting en bij grote feesten een extra dag voor op- en afbouw staan apart in de offerte.',
    },
    whatChanges: {
      de: 'Belgien hat 230 Volt wie Deutschland und Steckdosen vom Typ E, in die die üblichen Gerätestecker passen. Sperrstunden und Lautstärke sind je nach Gemeinde und Saal verschieden. Deshalb fragen wir für jede Feier einzeln beim Veranstaltungsort nach.',
      en: 'Belgium has 230 volts like Germany and type E sockets that fit the usual equipment plugs. Closing times and volume limits differ by municipality and hall, so we ask the venue individually for every celebration.',
      tr: 'Belçika’da Almanya’daki gibi 230 volt var; prizler E tipidir ve ekipmanın olağan fişleri bunlara uyar. Kapanış saati ve ses sınırı belediyeye ve salona göre değişir. Bu yüzden her düğün için mekâna ayrıca sorarız.',
      fr: 'La Belgique a du 230 volts comme l’Allemagne et des prises de type E, compatibles avec les fiches habituelles du matériel. Les heures de fermeture et les limites de volume varient selon la commune et la salle. Nous interrogeons donc le lieu pour chaque fête.',
      nl: 'België heeft net als Duitsland 230 volt en stopcontacten van type E, waar de gangbare apparaatstekkers in passen. Sluitingstijden en geluidslimieten verschillen per gemeente en per zaal. Daarom vragen wij dit voor elk feest apart na bij de locatie.',
    },
    diaspora: {
      de: 'Im Großraum Brüssel gibt es eine gewachsene türkische und kurdische Community mit eigenen Vereinen. Auf türkischen, kurdischen und binationalen Hochzeiten gehören Halay und westliche Partymusik zum selben Abend, nicht als Zusatz, sondern als Grundprogramm.',
      en: 'Greater Brussels has a long-established Turkish and Kurdish community with its own associations. At Turkish, Kurdish and binational weddings, halay and Western party music belong to the same evening, not as an extra but as the core programme.',
      tr: 'Brüksel çevresinde kendi dernekleri olan, köklü bir Türk ve Kürt topluluğu var. Türk, Kürt ve karma düğünlerde halay ile Batı parti müziği aynı geceye aittir; ek bir seçenek değil, programın temelidir.',
      fr: 'La région bruxelloise compte une communauté turque et kurde établie de longue date, avec ses propres associations. Lors des mariages turcs, kurdes et binationaux, le halay et la musique de fête occidentale font partie de la même soirée, non comme option, mais comme programme de base.',
      nl: 'In de regio Brussel woont een gevestigde Turkse en Koerdische gemeenschap met eigen verenigingen. Op Turkse, Koerdische en binationale bruiloften horen halay en westerse feestmuziek bij dezelfde avond, niet als extra, maar als basisprogramma.',
    },
    languagesNote: {
      de: 'Moderiert wird auf Deutsch, Türkisch und Englisch. Für die Deutschsprachige Gemeinschaft passt das direkt. Diese Seite gibt es auch auf Niederländisch und Französisch, damit Sie bequem lesen und anfragen können. Auf der Feier selbst wird in diesen beiden Sprachen nicht moderiert.',
      en: 'Hosting is in German, Turkish and English. That suits Belgium’s German-speaking community directly. This page also exists in Dutch and French so that you can read and enquire comfortably. There is no hosting in those two languages at the celebration itself.',
      tr: 'Sunuculuk Almanca, Türkçe ve İngilizce yapılır. Belçika’nın Almanca konuşulan bölgesi için bu tam uyar. Rahatça okuyup yazabilmeniz için bu sayfa Felemenkçe ve Fransızca da var. Düğünde ise bu iki dilde anons yapılmaz.',
      fr: 'L’animation se fait en allemand, en turc et en anglais. Cela convient directement à la Communauté germanophone. Cette page existe aussi en néerlandais et en français pour que vous puissiez la lire et nous écrire facilement. Pendant la fête, il n’y a pas d’animation dans ces deux langues.',
      nl: 'Er wordt gepresenteerd in het Duits, Turks en Engels. Voor de Duitstalige Gemeenschap past dat direct. Deze pagina bestaat ook in het Nederlands en het Frans, zodat u gemakkelijk kunt lezen en aanvragen. Op het feest zelf wordt in die twee talen niet gepresenteerd.',
    },
    faq: [
      {
        question: {
          de: 'Spielen Sie auch in Wallonien, obwohl dort nicht auf Französisch moderiert wird?',
          en: "Do you also play Wallonia, even though hosting isn't in French there?",
          tr: 'Fransızca sunuculuk yapmadığınız hâlde Valonya’da da çalıyor musunuz?',
          fr: "Jouez-vous aussi en Wallonie, même si l'animation n'y est pas en français ?",
          nl: 'Draait u ook in Wallonië, ook al presenteert u daar niet in het Frans?',
        },
        answer: {
          de: 'Ja. Musik und Ablauf funktionieren unabhängig von der Moderationssprache; für Ansagen und Programmpunkte gilt Deutsch, Türkisch oder Englisch. Das wird vorab klar besprochen, damit es am Feiertag keine Überraschung gibt.',
          en: "Yes. Music and the overall run of the evening work independently of the hosting language; announcements and programme items are in German, Turkish or English. That's discussed clearly in advance, so there's no surprise on the day.",
          tr: 'Evet. Müzik ve akış sunuculuğun dilinden bağımsızdır; anonslar Almanca, Türkçe ya da İngilizce yapılır. Düğün günü sürpriz olmasın diye bunu önceden açıkça konuşuruz.',
          fr: "Oui. La musique et le déroulé fonctionnent indépendamment de la langue d'animation ; les annonces et les temps forts se font en allemand, en turc ou en anglais. Cela est clarifié à l'avance, pour qu'il n'y ait aucune surprise le jour J.",
          nl: 'Ja. Muziek en verloop werken onafhankelijk van de presentatietaal; aankondigingen en programmaonderdelen zijn in het Duits, Turks of Engels. Dat wordt vooraf duidelijk besproken, zodat er op de dag zelf geen verrassingen zijn.',
        },
      },
      {
        question: {
          de: 'Wie weit im Voraus sollte ich für Belgien anfragen?',
          en: 'How far in advance should I enquire for Belgium?',
          tr: 'Belçika için ne kadar önceden talepte bulunmalıyım?',
          fr: "Combien de temps à l'avance dois-je faire ma demande pour la Belgique ?",
          nl: 'Hoe ver van tevoren moet ik aanvragen voor België?',
        },
        answer: {
          de: 'Bei Auslandsterminen empfiehlt sich eine frühere Anfrage als für Stuttgart selbst – allein wegen der Reise- und Übernachtungsplanung. Eine erste unverbindliche Anfrage ist jederzeit möglich, auch weit im Voraus.',
          en: "For international dates, enquiring earlier than you would for Stuttgart itself is worthwhile — simply because of travel and accommodation planning. A first, no-obligation enquiry is possible at any time, even far in advance.",
          tr: 'Yol ve konaklama planlandığı için yurt dışı tarihlerinde Stuttgart’a göre daha erken yazmanızı öneririz. Bağlayıcı olmayan ilk talebi istediğiniz zaman, çok önceden de gönderebilirsiniz.',
          fr: "Pour une date à l'étranger, il est utile de faire sa demande plus tôt que pour Stuttgart même — ne serait-ce que pour planifier le déplacement et l'hébergement. Une première demande sans engagement est possible à tout moment, même très en avance.",
          nl: 'Voor data in het buitenland is het verstandig eerder aan te vragen dan voor Stuttgart zelf – alleen al vanwege de reis- en overnachtingsplanning. Een eerste vrijblijvende aanvraag kan echter altijd, ook ver vooruit.',
        },
      },
    ],
  },
  {
    slug: 'frankreich',
    name: { de: 'Frankreich', en: 'France', tr: 'Fransa', fr: 'France' },
    phrases: {
      in: { de: 'in Frankreich', en: 'in France', tr: 'Fransa’da', fr: 'en France' },
      to: { de: 'nach Frankreich', en: 'to France', tr: 'Fransa’ya', fr: 'en France' },
      for: { de: 'für Frankreich', en: 'for France', tr: 'Fransa için', fr: 'pour la France' },
    },
    referenceCity: { de: 'Straßburg', en: 'Strasbourg', tr: 'Strasbourg', fr: 'Strasbourg', nl: 'Straatsburg' },
    distanceKm: 110,
    verified: false,
    turkishDiaspora: true,
    kurdishDiaspora: true,
    intro: {
      de: 'Frankreich bedeutet für uns zwei verschiedene Fälle. Das Elsass liegt gleich hinter dem Rhein, und Straßburg ist nur wenig weiter entfernt als Mannheim. Der Rest des Landes, allen voran Paris, ist eine echte Auslandsreise mit entsprechend größerem Vorlauf.',
      en: 'For us, France means two different cases. Alsace lies just across the Rhine, and Strasbourg is only slightly further away than Mannheim. The rest of the country, above all Paris, is a real trip abroad that needs more lead time.',
      tr: 'Fransa bizim için iki ayrı durum demek. Alsace, Ren’in hemen karşı kıyısında; Strasbourg da Mannheim’dan yalnızca biraz daha uzak. Ülkenin geri kalanı, en başta Paris, daha uzun hazırlık isteyen gerçek bir yurt dışı yolculuğu.',
      fr: 'Pour nous, la France, ce sont deux cas différents. L’Alsace est juste de l’autre côté du Rhin, et Strasbourg est à peine plus loin que Mannheim. Le reste du pays, Paris en tête, est un vrai déplacement à l’étranger qui demande plus de délai.',
    },
    logistics: {
      de: 'Straßburg liegt rund 110 Kilometer Luftlinie von Stuttgart entfernt, Paris rund 500. Für Paris heißt das: mehr Vorlauf, mindestens eine Übernachtung und oft ein zusätzlicher Tag für Auf- und Abbau. In beiden Fällen steht die Anfahrt einzeln im Angebot.',
      en: 'Strasbourg is about 110 km from Stuttgart in a straight line, Paris about 500. For Paris, that means more lead time, at least one overnight stay and often an extra day for setup and teardown. In both cases, travel is listed separately in the quote.',
      tr: 'Strasbourg Stuttgart’a kuş uçuşu yaklaşık 110, Paris ise yaklaşık 500 kilometre uzaklıkta. Paris için bu, daha uzun hazırlık, en az bir gece konaklama ve çoğu zaman kurulumla toplama için ek bir gün demek. İki durumda da yol teklifte ayrı yazılır.',
      fr: 'Strasbourg est à environ 110 kilomètres de Stuttgart à vol d’oiseau, Paris à environ 500. Pour Paris, cela signifie plus de délai, au moins une nuitée et souvent une journée de plus pour le montage et le démontage. Dans les deux cas, le déplacement figure séparément dans le devis.',
    },
    whatChanges: {
      de: 'Auch Frankreich hat 230 Volt, und in die Steckdosen vom Typ E passen die üblichen Gerätestecker. Endzeiten und Lautstärke hängen von der Gemeinde und vom Veranstaltungsort ab. Wir klären beides direkt mit der Location, bevor der Ablauf steht.',
      en: 'France also has 230 volts, and the usual equipment plugs fit its type E sockets. End times and volume limits depend on the municipality and the venue. We clarify both directly with the venue before the running order is fixed.',
      tr: 'Fransa’da da 230 volt var ve ekipmanın olağan fişleri E tipi prizlere uyar. Bitiş saati ve ses sınırı belediyeye ve mekâna göre değişir. İkisini de akış kesinleşmeden önce doğrudan mekânla konuşuruz.',
      fr: 'La France a aussi du 230 volts, et les fiches habituelles du matériel sont compatibles avec les prises de type E. Les horaires de fin et les limites de volume dépendent de la commune et du lieu. Nous réglons les deux directement avec le lieu avant de fixer le déroulement.',
    },
    diaspora: {
      de: 'In Frankreich lebt eine der größten türkischen und kurdischen Communities Westeuropas, unter anderem im Elsass und im Großraum Paris. Verbindet Ihre Feier Familien beiderseits des Rheins, braucht es dafür keinen zweiten DJ und kein getrenntes Programm: Halay, Govend und internationale Hits haben im selben Abend Platz.',
      en: 'France has one of the largest Turkish and Kurdish communities in Western Europe, including in Alsace and greater Paris. If your celebration brings together families from both sides of the Rhine, that takes neither a second DJ nor a separate programme: halay, govend and international hits all fit into one evening.',
      tr: 'Fransa’da, özellikle Alsace ve Paris çevresinde, Batı Avrupa’nın en büyük Türk ve Kürt topluluklarından biri yaşıyor. Düğününüz Ren’in iki yakasındaki aileleri bir araya getiriyorsa ikinci bir DJ’e ya da ayrı bir programa gerek yok: halay, govend ve uluslararası hitler aynı geceye sığar.',
      fr: 'La France compte l’une des plus grandes communautés turques et kurdes d’Europe occidentale, notamment en Alsace et en région parisienne. Si votre mariage réunit des familles des deux côtés du Rhin, il ne faut ni deuxième DJ ni programme séparé : le halay, le govend et les tubes internationaux trouvent leur place dans la même soirée.',
    },
    languagesNote: {
      de: 'Moderiert wird auf Deutsch, Türkisch und Englisch, nicht auf Französisch. Diese Seite gibt es auch auf Französisch, damit Paare aus dem Elsass und dem übrigen Frankreich lesen und anfragen können. Erwarten viele Gäste französische Ansagen, planen Sie dafür jemanden aus der Familie ein.',
      en: 'Hosting is in German, Turkish and English, not in French. This page also exists in French so that couples from Alsace and the rest of France can read it and enquire. If many guests expect announcements in French, plan for someone from the family to make them.',
      tr: 'Sunuculuk Almanca, Türkçe ve İngilizce yapılır, Fransızca yapılmaz. Alsace’tan ve Fransa’nın geri kalanından çiftler okuyup yazabilsin diye bu sayfanın Fransızcası da var. Davetlilerin çoğu Fransızca anons bekliyorsa bunu aileden birinin yapmasını planlayın.',
      fr: 'L’animation se fait en allemand, en turc et en anglais, pas en français. Cette page existe aussi en français pour que les couples d’Alsace et du reste de la France puissent la lire et nous écrire. Si beaucoup d’invités attendent des annonces en français, prévoyez quelqu’un de la famille pour les faire.',
    },
    faq: [
      {
        question: {
          de: 'Moderieren Sie auf Französisch?',
          en: 'Do you host in French?',
          tr: 'Fransızca sunuculuk yapıyor musunuz?',
          fr: 'Animez-vous en français ?',
        },
        answer: {
          de: 'Nein. Live moderiert wird auf Deutsch, Türkisch und Englisch. Diese Seite ist auf Französisch verfügbar, damit Sie sie lesen und anfragen können – die Moderation selbst bleibt bei den drei genannten Sprachen.',
          en: 'No. Live hosting is in German, Turkish and English. This page is available in French so you can read it and get in touch — hosting itself stays within those three languages.',
          tr: 'Hayır. Sunuculuk Almanca, Türkçe ve İngilizce yapılır. Bu sayfanın Fransızcası, okuyup bize yazabilmeniz için var.',
          fr: "Non. L'animation en direct se fait en allemand, en turc et en anglais. Cette page est disponible en français pour que vous puissiez la lire et nous contacter — l'animation elle-même reste dans ces trois langues.",
        },
      },
      {
        question: {
          de: 'Ist eine Hochzeit im Elsass genauso einfach wie in Karlsruhe?',
          en: 'Is a wedding in Alsace just as easy as one in Karlsruhe?',
          tr: 'Alsace’ta düğün, Karlsruhe’deki kadar kolay mı?',
          fr: 'Un mariage en Alsace est-il aussi simple qu\'à Karlsruhe ?',
        },
        answer: {
          de: 'Fast. Die Technik funktioniert genauso, und die Strecke ist überschaubar. Wie bei Karlsruhe steht die Anfahrt einzeln im Angebot, weil beide außerhalb des 50-Kilometer-Umkreises liegen. Neu ist nur die Sprachfrage: Moderiert wird nicht auf Französisch.',
          en: 'Almost. The equipment works the same way, and the distance is manageable. As with Karlsruhe, travel is listed separately in the quote because both lie outside the 50 km radius. The only new question is language: there is no hosting in French.',
          tr: 'Neredeyse. Ekipman aynı şekilde çalışır, mesafe de makul. Karlsruhe’de olduğu gibi yol teklifte ayrı yazılır, çünkü ikisi de 50 kilometrelik çevrenin dışında. Tek fark dil: Fransızca sunuculuk yapılmaz.',
          fr: 'Presque. Le matériel fonctionne de la même façon et la distance reste raisonnable. Comme pour Karlsruhe, le déplacement figure séparément dans le devis, car les deux sont hors du rayon de 50 kilomètres. Seule la langue change : il n’y a pas d’animation en français.',
        },
      },
      {
        question: {
          de: 'Spielen Sie auch in Paris oder weiter entfernten Regionen Frankreichs?',
          en: 'Do you also play Paris or more distant regions of France?',
          tr: 'Paris’te ya da Fransa’nın daha uzak bölgelerinde de çalıyor musunuz?',
          fr: 'Jouez-vous aussi à Paris ou dans des régions plus éloignées de la France ?',
        },
        answer: {
          de: 'Ja. Bei rund 500 Kilometern Luftlinie bis Paris braucht es mehr Vorlauf, eine Übernachtung und eine genaue Planung der Technik. Alles steht vorab im Angebot.',
          en: 'Yes. At about 500 km in a straight line to Paris, it takes more lead time, an overnight stay and careful planning of the equipment. Everything is in the quote beforehand.',
          tr: 'Evet. Paris kuş uçuşu yaklaşık 500 kilometre olduğu için daha uzun hazırlık, bir gece konaklama ve ekipmanın dikkatli planlanması gerekir. Hepsi önceden teklifte yazar.',
          fr: 'Oui. Avec environ 500 kilomètres à vol d’oiseau jusqu’à Paris, il faut plus de délai, une nuitée et une planification précise du matériel. Tout figure à l’avance dans le devis.',
        },
      },
    ],
  },
];

export interface PublishedRegion extends Region {
  /** Locales this specific country page ships real, translated prose for — never `[]` (German is mandatory). */
  locales: Locale[];
}

/**
 * THE published, page/sitemap-facing region list — every entry in
 * `allRegionEntries` ships (unlike `cities.ts`, there is no tiering here:
 * these five were already selected for quality, per docs/SEO-EUROPE-STRATEGY.md).
 */
export const regions: PublishedRegion[] = allRegionEntries.map((r) => ({
  ...r,
  locales: getReadyLocalesForRegion(r),
}));

export function getAllRegions(): PublishedRegion[] {
  return regions;
}

export function getRegionBySlug(slug: string): PublishedRegion | undefined {
  return regions.find((r) => r.slug === slug);
}

/** All other published country pages except the current one — used for the small cross-linking cluster (5 countries, no tiering needed). */
export function getOtherRegions(currentSlug: string): PublishedRegion[] {
  return regions.filter((r) => r.slug !== currentSlug);
}
