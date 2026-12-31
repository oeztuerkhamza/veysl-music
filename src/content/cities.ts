/**
 * Programmatische Local-SEO-Landingpages — eine Seite pro Stadt im
 * Einzugsgebiet um Stuttgart. Route: `/hochzeits-dj/[stadt]`
 * (siehe src/i18n/routing.ts).
 *
 * HARTE REGEL (siehe Auftrag & .claude/CONTRACT.md): Das hier sind keine
 * Doorway-Pages. Jede Stadt muss echte, unterscheidbare Substanz tragen —
 * kein Template mit ausgetauschtem Stadtnamen. Deshalb:
 *
 *  - `venues` wird NIE erfunden. Kein Venue-Name auf dieser Seite ohne
 *    hinreichende Sicherheit, dass er real existiert. Ist die Sicherheit
 *    nicht gegeben: leeres Array + `// TODO(kunde)`-Kommentar.
 *  - Laut .claude/BRAND-FACTS.md sind "venue partners" (echte
 *    Zusammenarbeit mit bestimmten Locations) NICHT verifiziert. Die
 *    hier gelisteten Venues sind deshalb bewusst als "bekannte Locations
 *    in der Stadt" formuliert, nicht als "unsere Partner-Locations" oder
 *    "wo wir schon gespielt haben" — siehe `messages/{de,en}.json` Key
 *    `city.venues.note`.
 *  - `intro`/`angle` sind pro Stadt einzeln geschriebene Prosa, kein
 *    Textbaustein mit `{city}`-Interpolation. Der jeweils *gleiche*
 *    Differenzierer (DJ & Live-Orchester aus einer Hand, 200+ Events,
 *    3 Sprachen) wird bewusst NICHT in jedem `angle` wiederholt — das
 *    wäre exakt das in `docs/SEO-CITY-STRATEGY.md` §5.4 gewarnte
 *    "identische Keyword-Set auf jeder Seite". Stattdessen trägt jede
 *    Stadt ihren eigenen lokalen Aufhänger; die geteilten
 *    Differenzierer leben in der gemeinsamen UI (Hero-Stats, Angebots-
 *    Grid) plus im `angle` der Städte, bei denen die Anfahrt NICHT
 *    inklusive ist (dort ist "warum trotzdem buchen" die naheliegende
 *    Botschaft).
 *
 * QUELLEN: `docs/SEO-CITY-STRATEGY.md` (Recherche-Agent) — Tier-Liste,
 * Distanzen (Luftlinie via luftlinie.org), Einwohnerzahlen (Statistisches
 * Landesamt BW / Stadtverwaltungen) und Venue-Verifizierung ersetzen alle
 * eigenen Annahmen aus einem früheren Entwurf dieser Datei. Wo die
 * Recherche selbst "needs client input" vermerkt, bleibt der Wert `null`
 * bzw. das Feld leer — siehe Kommentare je Stadt.
 *
 * SECHS SPRACHEN, ABER NICHT SECHSFACHE PROSA (Kurskorrektur vom
 * Koordinator): `src/i18n/routing.ts` führt de/tr/ku/en/fr/es. Deutsch
 * bleibt Pflicht, alles andere optional — echte Prosa in allen sechs
 * Sprachen wäre KI-Textbaustein-Ballast, genau das Doorway-Page-Risiko,
 * vor dem der Auftrag warnt. Reihenfolge der Priorität: de (Hauptmarkt) →
 * tr (bikulturelle Kernzielgruppe, siehe BRAND-FACTS.md) → en. ku/fr/es
 * erst, wenn dafür echte, eigenständige Prosa geschrieben werden kann —
 * siehe `LocalizedProse` und `hasCityProse()`. Die UI-Strings (Namespace
 * `city.*` in messages/*.json) sind inzwischen bereits in es/fr/ku
 * vorhanden (siehe Report) — der Flaschenhals ist ausschließlich die
 * Stadt-Prosa hier in dieser Datei, nicht mehr die Message-Infrastruktur.
 *
 * BATCH AUGUST 2026 — die elf Städte ab `tuebingen`:
 * `docs/SEO-CITY-STRATEGY.md` hatte 23 Städte recherchiert und 8 ausgespielt.
 * Der Rest hing weder an Text noch an Code, sondern an dem einen Kriterium,
 * das §2 dort formuliert: Der Betreiber muss bestätigen, dass er dort
 * tatsächlich spielt, weil eine Stadtseite lokale Verfügbarkeit verspricht.
 * Diese Bestätigung liegt seit 2026-08-07 vor.
 *
 * `distanceKm` ist in diesem Batch die per Haversine aus den Koordinaten
 * berechnete Luftlinie, nicht die Angabe der Recherche. Grund: Diese führt
 * die meisten dieser Distanzen als „general estimate — verify", und drei
 * waren deutlich falsch — Heidelberg 109 statt 79, Baden-Baden 100 statt 69,
 * Offenburg 140 statt 97. Das letzte widersprach sogar dieser Website selbst:
 * `regions.ts` gibt Straßburg mit rund 110 km an, und Straßburg liegt weiter
 * weg als Offenburg. Die Rechnung reproduziert die hier bereits stehenden
 * Werte für Reutlingen, Heilbronn, Karlsruhe und Mannheim auf ±1 km und
 * wurde deshalb vorgezogen.
 *
 * ⚠️ Wo die Recherche eine luftlinie.org-Quelle nennt (Heidelberg, Ulm,
 * Freiburg, Konstanz, Friedrichshafen), weicht dieses File bewusst ab.
 * `docs/SEO-CITY-STRATEGY.md` ist an diesen Stellen zu korrigieren — die
 * Abweichung ist kein Versehen und soll nicht „zurückgeglichen" werden.
 *
 * `turkishCommunity` steht in diesem Batch durchgängig auf `false`. Die
 * Recherche vermerkt für jede dieser Städte „needs client input"; bei drei
 * Ostalb-Städten immerhin mit qualitativer Begründung. Die Bestätigung des
 * Betreibers betraf jedoch die Anfahrt, nicht die Demografie — und beides ist
 * nicht dasselbe. Sobald er eine Stadt ausdrücklich bestätigt, kann das Feld
 * dort auf `true` und der bikulturelle Abschnitt erscheint (city-angle.tsx).
 *
 * PRIORITÄTEN — die Liste hier bewusst NICHT wiederholen, sie veraltet
 * sonst bei jeder neuen Stadt (genau das ist ihr schon einmal passiert).
 * Maßgeblich ist ausschließlich das `priority`-Feld je Eintrag:
 *
 *  - `priority: 1` — Tier 1 und Tier 2 aus `docs/SEO-CITY-STRATEGY.md`,
 *    ausgespielt.
 *  - `priority: 2` — Tier 3 dort: solide, aber schwächer belegt; wird
 *    ebenfalls ausgespielt (`cities` filtert auf `priority <= 2`).
 *  - `priority: 3` — zurückgestellt. Aktuell nur Stuttgart (siehe Kommentar
 *    beim Eintrag): Inhalt bleibt erhalten, `getAllCities()` blendet ihn nur
 *    aus, bis das Team ihn bewusst wieder aufnimmt.
 */

import type { Locale } from '@/i18n/routing';
import type { LocalFact } from './local-facts';

/**
 * Lokalisierter Freitext: Deutsch ist Pflicht (Hauptmarkt), alle anderen
 * Sprachen sind optional. Fehlt ein Wert für die aktuelle Locale, rendert
 * die Seite den betroffenen Block schlicht nicht — niemals ein deutscher
 * Absatz auf einer spanischen Seite. Siehe `hasCityProse()`.
 */
export type LocalizedProse = { de: string } & Partial<Record<Locale, string>>;

export type CityVenueKind = 'saal' | 'schloss' | 'weingut' | 'hotel' | 'location';

export interface CityVenue {
  /** Echter, verifizierbarer Name — niemals erfunden. */
  name: string;
  kind: CityVenueKind;
  /**
   * Kurzer, sachlicher Hinweis. Bewusst neutral formuliert (keine
   * Behauptung einer Partnerschaft, kein "wo wir bereits gespielt haben")
   * — siehe BRAND-FACTS.md "venue partners... do NOT invent".
   */
  note?: LocalizedProse;
}

export interface CityFaqEntry {
  question: LocalizedProse;
  answer: LocalizedProse;
}

export interface City {
  /** URL-sicher, klein geschrieben, keine Umlaute — z. B. 'boeblingen'. */
  slug: string;
  /** Anzeigename inkl. Umlaute — z. B. 'Böblingen'. */
  name: string;
  region: string;
  /** Luftlinie ab Stuttgart in km (siehe `docs/SEO-CITY-STRATEGY.md`) — steuert die Anfahrts-Kommunikation. */
  distanceKm: number;
  /** Öffentlich bekannte Einwohnerzahl (Statistisches Landesamt BW / Stadt).
   *  `null`, wenn im Recherche-Pass nicht verlässlich verifiziert. */
  population: number | null;
  /** 0–4 ECHTE, verifizierbare Hochzeitslocations. Niemals erfunden. */
  venues: CityVenue[];
  /**
   * Kompletter Meta-Titel-Ersatz, NUR für Städte, deren Name das
   * `city.meta.title`-Template über die ~60-Zeichen-Grenze schiebt
   * (docs/SEO-KEYWORD-MAP.md §2 verlangt genau diese Prüfung je Stadt).
   * Ungesetzt gilt das Template; H1, Beschreibung und Fließtext behalten
   * immer den vollen Anzeigenamen.
   */
  metaTitle?: LocalizedProse;
  /** Eigene Meta-Beschreibung (70–155 Zeichen); ungesetzt gilt das Template `city.meta.description`. */
  metaDescription?: LocalizedProse;
  /** Geprüfte Angaben nur zu dieser Stadt, jede mit Quelle — siehe `local-facts.ts`. */
  local?: LocalFact[];
  /** Tag der letzten inhaltlichen Textänderung (`YYYY-MM-DD`), landet als `lastmod` in der Sitemap. */
  updatedAt?: string;
  /** Einzigartige Prosa je Stadt — keine Textbausteine. */
  intro: LocalizedProse;
  /** Warum Paare in dieser Stadt speziell ihn buchen — lokaler Winkel. */
  angle: LocalizedProse;
  /** Gibt es eine relevante türkische Community? Steuert den bikulturellen Abschnitt. */
  turkishCommunity: boolean;
  travel: {
    /** true, wenn die Distanz innerhalb der anfahrtskostenfreien Zone liegt
     *  (vgl. `packages.note` in messages/*.json: "inkl. Anfahrt innerhalb von 50 km"). */
    included: boolean;
    /** Nur gesetzt, wenn `included` false ist — erklärt die Ausnahme transparent. */
    note?: LocalizedProse;
  };
  /** 1 = fertig, belegt & ausgespielt. 2 = solide, aber schwächer belegt.
   *  3 = zurückgestellt/nicht Teil des aktuellen Tier-1-Batches — noch
   *  NICHT ausspielen (siehe `getAllCities()`). */
  priority: 1 | 2 | 3;
  /** Slugs der 2–4 nächstgelegenen anderen (ausgespielten) Stadt-Seiten —
   *  treibt den "Auch gebucht in …"-Block und damit die interne
   *  Verlinkung des Clusters. Slugs zurückgestellter Städte werden von
   *  `getNearbyCities()` automatisch herausgefiltert. */
  nearby: string[];
  /** 2–3 stadt-spezifische FAQ-Paare. Dupliziert NICHT die große FAQ auf /ablauf. */
  faq: CityFaqEntry[];
}

/**
 * Locales this content module actually has real per-city PROSE for — not
 * "every messages/*.json file that happens to exist" (that was the bug:
 * six message files existing made `getReadyLocalesForCity()` look ready for
 * ku/fr/es too, and the sitemap/hreflang trusted it). Widen this only once
 * genuine, non-templated intro/angle/FAQ prose has been written for a city
 * in that locale — see `hasCityProse()`, which this feeds.
 */
export const CITY_PAGES_SUPPORTED_LOCALES: readonly Locale[] = ['de', 'tr', 'en'];

/** True, wenn für `locale` echte Prosa (intro + angle + vollständige FAQ) vorliegt. */
export function hasCityProse(city: City, locale: Locale): boolean {
  if (locale === 'de') return true; // Pflichtfeld — jede gelistete Stadt hat deutsche Prosa.
  const hasIntroAngle = Boolean(city.intro[locale] && city.angle[locale]);
  const hasFaq = city.faq.length > 0 && city.faq.every((f) => Boolean(f.question[locale] && f.answer[locale]));
  return hasIntroAngle && hasFaq;
}

/** Locales, für die diese Stadt tatsächlich ausgespielt werden soll. */
export function getReadyLocalesForCity(city: City): Locale[] {
  return CITY_PAGES_SUPPORTED_LOCALES.filter((locale) => hasCityProse(city, locale));
}

/**
 * Resolves a `LocalizedProse` field for one locale — WITHOUT falling back to
 * German. Returns `undefined` if nothing was written for that locale, so
 * callers can simply skip rendering the block (coordinator's instruction:
 * a missing paragraph beats a German paragraph on a Spanish page).
 */
export function resolveLocalized(text: LocalizedProse | undefined, locale: Locale): string | undefined {
  return text?.[locale];
}

/**
 * The full, hand-authored master list — includes `priority: 3` entries
 * (Stuttgart, Ludwigsburg) that are intentionally NOT shipped yet. Exported
 * for reuse (e.g. previewing a demoted city later), but nothing outside
 * this module should render pages from it directly — use `cities` below.
 */
export const allCityEntries: City[] = [
  {
    // Zurückgestellt (siehe Dateikopf): `docs/SEO-CITY-STRATEGY.md` führt
    // Stuttgart bewusst NICHT in der bestätigten Tier-1-Liste — die Stadt
    // ist bereits die Kernzielgruppe der Startseite selbst; eine eigene
    // Stadt-Seite würde deren eigenes "Hochzeits-DJ Stuttgart"-Targeting
    // kannibalisieren statt es zu ergänzen. Inhalt bleibt hier erhalten
    // (er ist solide), `priority: 3` hält ihn aus `getAllCities()` heraus.
    slug: 'stuttgart',
    name: 'Stuttgart',
    region: 'Baden-Württemberg',
    distanceKm: 0,
    population: 630000,
    priority: 3,
    turkishCommunity: true,
    nearby: ['esslingen', 'boeblingen', 'reutlingen'],
    travel: { included: true },
    venues: [
      {
        name: 'Schloss Solitude',
        kind: 'schloss',
        note: {
          de: 'Barockes Schloss über der Stadt – eine der offiziellen Trauorte des Stuttgarter Standesamts.',
          en: "A baroque palace above the city and one of Stuttgart's official civil-ceremony venues.",
          tr: 'Şehrin üzerinde barok bir saray; Stuttgart nüfus dairesinin resmi nikâh mekânlarından biri.',
        },
      },
      {
        name: 'Kursaal Bad Cannstatt',
        kind: 'saal',
        note: {
          de: 'Historischer Kuppelsaal in Bad Cannstatt, seit Jahrzehnten Bühne für Bälle und große Feiern.',
          en: 'A historic domed hall in Bad Cannstatt that has hosted balls and large celebrations for decades.',
          tr: 'Bad Cannstatt’ta tarihi kubbeli bir salon; on yıllardır balo ve büyük kutlamalara ev sahipliği yapıyor.',
        },
      },
    ],
    intro: {
      de: 'Stuttgart ist kein Einsatzgebiet, sondern Zuhause: Veysel lebt in Obertürkheim und kennt die Stadt aus dem Alltag – vom Verkehr rund um den Talkessel bis zu den Uhrzeiten, zu denen sich Technik in der Innenstadt am entspanntesten aufbauen lässt. Wer hier heiratet, bekommt keinen DJ, der zum ersten Mal anreist, sondern jemanden, der die Wege, die Locations und das Publikum der Stadt seit Jahren kennt.',
      en: "Stuttgart isn't a service area — it's home. Veysel lives in Obertürkheim and knows the city from daily life: the traffic patterns around the valley basin, the parking rules downtown, the hours when setting up sound equipment in the city centre still goes smoothly. Getting married in Stuttgart means booking someone who has known the routes, the venues and the crowd here for years, not a DJ arriving for the first time.",
      tr: 'Stuttgart sadece bir çalışma bölgesi değil, evi: Veysel Obertürkheim’da yaşıyor ve şehri günlük hayattan tanıyor — vadi çukurundaki trafik akışını, şehir merkezindeki park kurallarını, ekipman kurulumunun en sorunsuz yapılabildiği saatleri. Stuttgart’ta evlenen çiftler, ilk kez gelen bir DJ değil, şehrin yollarını, mekânlarını ve seyircisini yıllardır bilen biriyle çalışıyor.',
    },
    angle: {
      de: 'Der Heimvorteil ist doppelt: keine Anfahrtskosten und kein Unbekanntes am Hochzeitstag. Dazu kommt, wofür Stuttgart bekannt ist – eine der größten türkisch-deutschen Communities Deutschlands. Genau in dieser Mischung aus schwäbischer Direktheit und türkischer Feierkultur bewegt sich Veysel jeden Tag, und genau deshalb wird er hier besonders häufig für deutsch-türkische Hochzeiten gebucht.',
      en: "The home-turf advantage cuts both ways: no travel fee, and nothing unfamiliar on the wedding day. Add to that what Stuttgart is known for — one of Germany's largest Turkish-German communities. Veysel moves between Swabian directness and Turkish celebration culture every single day, which is exactly why he's booked so often for German-Turkish weddings here.",
      tr: 'Ev sahibi avantajı iki kat işe yarıyor: ek ulaşım ücreti yok, düğün gününde bilinmeyen bir yol yok. Buna bir de Stuttgart’ın tanındığı özellik ekleniyor: Almanya’nın en büyük Türk-Alman topluluklarından biri. Veysel her gün hem yerel Alman kültürünü hem Türk düğün geleneklerini yakından yaşıyor; tam da bu yüzden burada Alman-Türk düğünlerinde sıkça tercih ediliyor.',
    },
    faq: [
      {
        question: {
          de: 'Fällt für Stuttgart eine Anfahrtspauschale an?',
          en: 'Is there a travel surcharge for weddings in Stuttgart?',
          tr: 'Stuttgart’taki düğünler için ek ulaşım ücreti var mı?',
        },
        answer: {
          de: 'Nein. Stuttgart ist Wohn- und Arbeitsort von Veysel, Anfahrt und Ortskenntnis sind bereits in jedem Angebot enthalten.',
          en: "No. Stuttgart is where Veysel lives and works, so travel and local knowledge are already part of every quote.",
          tr: 'Hayır. Stuttgart, Veysel’in yaşadığı ve çalıştığı şehir; ulaşım ve yerel bilgi zaten her teklife dahildir.',
        },
      },
      {
        question: {
          de: 'Spielen Sie auch in kleineren, inhabergeführten Locations in Stuttgart?',
          en: 'Do you also play smaller, family-run venues in Stuttgart?',
          tr: 'Stuttgart’ta küçük, aile işletmesi mekânlarda da çalıyor musunuz?',
        },
        answer: {
          de: 'Ja. Ob großer Saal oder kleine, familiär geführte Location – Technik und Aufbau werden vorab immer persönlich mit der Location abgestimmt, damit am Tag selbst nichts überrascht.',
          en: "Yes. Whether it's a large hall or a small, owner-run venue, setup and equipment are always coordinated with the venue in advance so nothing comes as a surprise on the day.",
          tr: 'Evet. İster büyük bir salon ister küçük, aile işletmesi bir mekân olsun; kurulum ve ekipman her zaman önceden mekânla birlikte planlanır, böylece gün içinde sürpriz yaşanmaz.',
        },
      },
    ],
  },
  {
    /**
     * Seit August 2026 ausgespielt (`priority: 1`).
     *
     * Zurückgehalten war sie nie aus inhaltlichen Gründen, sondern aus
     * Verfahrensgründen: `docs/SEO-CITY-STRATEGY.md` listet sie nicht, weil
     * der Recherche-Pass sie schlicht nicht bearbeitet hat. Der alte Kommentar
     * an dieser Stelle sagte das auch — "Inhalt ist inhaltlich solide und die
     * beiden Venues sind sehr bekannte, unzweifelhaft reale Wahrzeichen".
     *
     * Nachgeprüft, bevor sie freigegeben wurde: Intro, `angle` und beide
     * FAQ-Paare liegen in de/en/tr vor, die Einwohnerzahl ist gesetzt, und die
     * Venues sind Residenzschloss Ludwigsburg und Schloss Monrepos — zwei der
     * bekanntesten Hochzeitsadressen des Landes, nicht erfunden und nicht als
     * Partnerschaft ausgegeben. Damit erfüllt der Eintrag jedes Kriterium, das
     * die übrigen Tier-1-Städte erfüllen.
     *
     * Eine fertige Seite für eine 17 km entfernte Stadt dieser Größe
     * ungenutzt liegen zu lassen, kostet mehr als das Verfahren wert ist —
     * zumal Ludwigsburg über `serviceAreas` in `site.ts` ohnehin schon als
     * Einzugsgebiet ausgewiesen wird.
     */
    slug: 'ludwigsburg',
    name: 'Ludwigsburg',
    region: 'Baden-Württemberg',
    distanceKm: 14,
    population: 93000,
    priority: 1,
    turkishCommunity: true,
    nearby: ['boeblingen', 'esslingen'],
    travel: { included: true },
    venues: [
      {
        name: 'Residenzschloss Ludwigsburg',
        kind: 'schloss',
        note: {
          de: 'Barockschloss mit Trauorten wie Spielpavillon und Gardesaal. Ob und mit wie vielen Gästen Sie dort feiern können, fragen Sie bitte beim Schloss an.',
          tr: 'Spielpavillon ve Gardesaal gibi nikâh yerleri olan barok saray. Orada kaç kişiyle kutlama yapılabileceğini saraya sorun.',
          en: 'A baroque palace with ceremony rooms such as the Spielpavillon and Gardesaal. Ask the palace whether you can celebrate there and with how many guests.',
        },
      },
      {
        name: 'Schloss Monrepos',
        kind: 'hotel',
        note: {
          de: 'Domäne Monrepos: laut eigener Angabe Seeschloss bis 88 Gäste, Salons im Schlosshotel bis 120 beim Bankett.',
          tr: 'Domäne Monrepos: kendi sitesine göre Seeschloss 88, oteldeki salonlar yemekli düzende 120 kişiye kadar.',
          en: 'Domäne Monrepos: according to its own site the Seeschloss takes up to 88 guests and the hotel salons up to 120 for a banquet.',
        },
      },
      {
        name: 'Kral Düğün Salonu',
        kind: 'saal',
        note: {
          de: 'Hochzeitssaal in Remseck am Neckar, Klingelbrunnenweg. Kapazität bitte direkt erfragen.',
          tr: 'Remseck am Neckar’da, Klingelbrunnenweg’de düğün salonu. Kapasiteyi doğrudan salona sorun.',
          en: 'A wedding hall in Remseck am Neckar, on Klingelbrunnenweg. Please ask them directly about capacity.',
        },
      },
    ],
    intro: {
      de: 'Als Hochzeits-DJ in Ludwigsburg legt DJ Veys bei deutschen, türkischen und deutsch-türkischen Feiern auf, spielt live Saz und Gitarre und moderiert. Eine veröffentlichte Hochzeit mit 350 Gästen fand am 8. November 2025 in der Hochberg Location in Ludwigsburg statt. Ab Obertürkheim sind es rund 20 Straßenkilometer.',
      tr: 'DJ Veys, Ludwigsburg’da Alman, Türk ve Alman-Türk düğünlerinde çalıyor, canlı saz ve gitar çalıyor, geceyi sunuyor. 8 Kasım 2025’te Ludwigsburg’daki Hochberg Location’da yapılan 350 kişilik düğünü sitede görebilirsiniz. Obertürkheim’dan yol yaklaşık 20 km.',
      en: 'As a wedding DJ in Ludwigsburg, DJ Veys plays German, Turkish and German-Turkish celebrations, adds live saz and guitar, and hosts. One published wedding with 350 guests took place on 8 November 2025 at Hochberg Location in Ludwigsburg. It is about 20 km by road from Obertürkheim.',
    },
    angle: {
      de: 'Ludwigsburg hat Trauorte im Residenzschloss, in Schloss Favorite, in Monrepos und im Blühenden Barock. Samstage im Schloss sind 2027 einzeln festgelegt. Legen Sie deshalb zuerst den Trautermin fest und planen Sie die Feier darum. Zwischen Trauung und Saal liegen Fotos, Fahrt und Aufbau, die in einen Zeitplan gehören.',
      tr: 'Ludwigsburg’da Residenzschloss, Schloss Favorite, Monrepos ve Blühendes Barock içinde nikâh yerleri var. Sarayın 2027 cumartesileri tek tek belirlenmiş. Önce nikâh tarihini kesinleştirin, kutlamayı ona göre kurun. Nikâh ile salon arasına fotoğraf, yol ve kurulum girer; hepsi aynı zaman planında olmalı.',
      en: 'Ludwigsburg offers ceremony rooms at the Residenzschloss, Schloss Favorite, Monrepos and the Blühendes Barock gardens. Saturdays at the palace are fixed one by one for 2027. So secure your ceremony date first and build the party around it. Photos, travel and set-up belong in one timetable.',
    },
    faq: [
      {
        question: {
          de: 'Was kostet die Anfahrt nach Ludwigsburg?',
          tr: 'Ludwigsburg için yol ücreti ne kadar?',
          en: 'What does travel to Ludwigsburg cost?',
        },
        answer: {
          de: 'Kein Aufpreis. Ludwigsburg liegt rund 20 Straßenkilometer von Obertürkheim entfernt und damit innerhalb des 50-km-Umkreises, in dem die Anfahrt enthalten ist. Ohne Verkehr dauert die Strecke etwa 27 Minuten.',
          tr: 'Ek ücret yok. Ludwigsburg, Obertürkheim’dan yaklaşık 20 km uzakta; yani yolun fiyata dahil olduğu 50 km’lik alanın içinde. Trafik yoksa yol 27 dakika kadar sürer.',
          en: 'No extra charge. Ludwigsburg is about 20 road kilometres from Obertürkheim, inside the 50 km radius where travel is included. Without traffic the drive takes about 27 minutes.',
        },
      },
      {
        question: {
          de: 'Darf in den Grünanlagen von Ludwigsburg Musik laufen?',
          tr: 'Ludwigsburg’da parklarda müzik çalınabilir mi?',
          en: 'Is music allowed in Ludwigsburg’s public gardens?',
        },
        answer: {
          de: 'Die Polizeiverordnung untersagt störende Instrumente in öffentlichen Grünanlagen. Planen Sie das Ständchen beim Sektempfang deshalb nicht einfach im Park. Ob und was an Ihrem Trauort erlaubt ist, erfragen Sie bei der Verwaltung des Hauses.',
          tr: 'Güvenlik yönetmeliği, halka açık yeşil alanlarda rahatsız edici çalgıyı yasaklıyor. Kokteylde parkta müzik yapmayı kendiliğinden planlamayın. Nikâh yerinizde neye izin verildiğini oranın yönetimine sorun.',
          en: 'The local bylaw bans disturbing instruments in public green spaces. So do not simply plan a song in the park during drinks. Ask the management of your ceremony venue what is permitted there.',
        },
      },
      {
        question: {
          de: 'Spielen Sie beim Empfang etwas Ruhiges mit Saz?',
          tr: 'Karşılamada sazla sakin bir şeyler çalar mısınız?',
          en: 'Can you play something quiet on saz at the reception?',
        },
        answer: {
          de: 'Ja. Türk Sanat Müziği spielt Veysel live mit der Saz, dazu Gitarre. Später wechselt der Abend zu Halay, Roman Havası, türkischem Pop oder deutschen Charts. Die Mischung richtet sich nach Ihren Gästen und wird vorab besprochen.',
          tr: 'Evet. Veysel Türk Sanat Müziği’ni sazla canlı çalar, gitar da var. Gecenin ilerleyen saatinde halay, Roman havası, Türkçe pop ya da Almanca listelere geçilir. Karışım davetlilerinize göre ayarlanır ve önceden konuşulur.',
          en: 'Yes. Veysel plays Turkish art music live on saz, and guitar too. Later the night moves to halay, Roman havası, Turkish pop or German chart music. The mix follows your guests and is agreed beforehand.',
        },
      },
    ],
    local: [
      {
        title: {
          de: 'Trausamstage 2027 im Schloss',
          tr: '2027’de sarayda cumartesi nikâhı',
          en: 'Palace Saturdays in 2027',
        },
        text: {
          de: 'Spielpavillon: 17. April, 19. Juni und 4. September. Gardesaal: 22. Mai, 21. August und 2. Oktober. Schloss Favorite: 29. Mai und 17. Juli. Die Termine stehen in der Pressemeldung des Schlosses.',
          tr: 'Spielpavillon: 17 Nisan, 19 Haziran, 4 Eylül. Gardesaal: 22 Mayıs, 21 Ağustos, 2 Ekim. Schloss Favorite: 29 Mayıs ve 17 Temmuz. Tarihler sarayın basın açıklamasında yer alıyor.',
          en: 'Spielpavillon: 17 April, 19 June and 4 September. Gardesaal: 22 May, 21 August and 2 October. Schloss Favorite: 29 May and 17 July. The dates come from the palace’s press release.',
        },
        source: {
          label: 'Schloss Ludwigsburg',
          url: 'https://www.schloss-ludwigsburg.de/presse/pressemeldungen/pressemeldungen-detailansicht/7902/2026/juni/19',
        },
      },
      {
        title: {
          de: 'Trauzimmer Obere Marktstraße',
          tr: 'Obere Marktstraße’de nikâh odası',
          en: 'Ceremony room on Obere Marktstraße',
        },
        text: {
          de: 'Das städtische Trauzimmer in der Oberen Marktstraße 3 fasst bis zu 22 Personen. Am Samstag kostet es 110 Euro. Für eine große Familie lohnt es sich, die Gästezahl für die Trauung früh zu klären.',
          tr: 'Obere Marktstraße 3’teki belediye nikâh odası 22 kişiye kadar alıyor. Cumartesi ücreti 110 euro. Aile kalabalıksa nikâha kimlerin katılacağını erkenden belirleyin.',
          en: 'The municipal ceremony room at Obere Marktstraße 3 takes up to 22 people and costs 110 euros on a Saturday. With a large family, decide early who attends the ceremony.',
        },
        source: {
          label: 'Traukalender Ludwigsburg',
          url: 'https://traukalender.ludwigsburg.de/de/Trauzimmer-51.html',
        },
      },
      {
        title: { de: 'Musikhalle Ludwigsburg', tr: 'Ludwigsburg Musikhalle', en: 'Musikhalle Ludwigsburg' },
        text: {
          de: 'Die Musikhalle vermietet laut eigener Angabe Räume für 50 bis 350 Personen. Der Festsaal hat Bühne und Empore. Die Bühne bietet sich an, wenn Sie Live-Musik mit Bläsern dazubuchen möchten.',
          tr: 'Musikhalle, kendi sitesine göre 50 ile 350 kişilik salonlar kiralıyor. Büyük salonda sahne ve balkon var. Nefesli çalgılı canlı müzik de isterseniz sahne işe yarar.',
          en: 'According to its own site the Musikhalle hires out rooms for 50 to 350 people. The main hall has a stage and a gallery. The stage is useful if you want to add live music with horns.',
        },
        source: { label: 'Musikhalle Ludwigsburg', url: 'https://musikhalle.ludwigsburg.de/start.html' },
      },
      {
        title: { de: 'Ruhezeit und Säle', tr: 'Sessizlik saatleri ve salonlar', en: 'Quiet hours and halls' },
        text: {
          de: 'Nachtruhe gilt in Ludwigsburg von 22 bis 6 Uhr. Aus Sälen darf kein störender Lärm nach außen dringen. Ausnahmen für Instrumente nennt die Verordnung unter anderem für Umzüge und Brauchtum.',
          tr: 'Ludwigsburg’da gece sessizliği 22.00 ile 06.00 arasıdır. Salonlardan dışarıya rahatsız edici ses çıkmamalı. Yönetmelik çalgılar için, başka durumların yanında konvoy ve gelenek istisnası sayıyor.',
          en: 'Night rest in Ludwigsburg runs from 10 pm to 6 am. No disturbing noise may leave a hall. For instruments the bylaw lists exceptions that include processions and traditional custom.',
        },
        source: {
          label: 'Polizeiverordnung Ludwigsburg',
          url: 'https://www.ludwigsburg.de/site/Ludwigsburg-Internet-2020/get/params_E114581228/18106397/Polizeiverordnung_09_11_2014.pdf',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Ludwigsburg, auch mit Saz und Moderation. Mit den Trausamstagen 2027 im Residenzschloss und in Favorite. Termin anfragen.',
      tr: 'Ludwigsburg düğün DJ’i, saz ve sunuculukla. 2027’de Residenzschloss ve Favorite’deki cumartesi nikâh günleri sayfada.',
      en: 'Wedding DJ in Ludwigsburg with live saz and hosting. Includes the 2027 Saturday ceremony dates at the palace and Favorite.',
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'boeblingen',
    name: 'Böblingen',
    region: 'Baden-Württemberg',
    distanceKm: 16,
    // Recherche-Pass: gängig zitierter Wert ~50.000, aber nicht
    // eigenständig verifiziert — siehe docs/SEO-CITY-STRATEGY.md. Lieber
    // `null` als eine ungeprüfte Zahl veröffentlichen.
    population: null,
    priority: 1,
    turkishCommunity: true,
    nearby: ['esslingen', 'reutlingen', 'pforzheim', 'ludwigsburg'],
    travel: { included: true },
    // TODO(kunde): Konkrete Hochzeitslocation in Böblingen/Sindelfingen
    // im Recherche-Pass nicht verifiziert — siehe SEO-CITY-STRATEGY.md.
    venues: [
      {
        name: 'CongressCenter Böblingen Sindelfingen',
        kind: 'location',
        note: {
          de: 'Kongresshalle Böblingen und Stadthalle Sindelfingen. Die Stadthalle fasst laut eigener Angabe bis 2.000 Personen, Hochzeiten werden nicht genannt.',
          tr: 'Kongresshalle Böblingen ve Stadthalle Sindelfingen. Stadthalle kendi sitesine göre 2.000 kişiye kadar; sayfada düğünden söz edilmiyor.',
          en: 'Kongresshalle Böblingen and Stadthalle Sindelfingen. According to its own site the Stadthalle holds up to 2,000; weddings are not mentioned.',
        },
      },
      {
        name: 'Der Schönaicher Fürst',
        kind: 'saal',
        note: {
          de: 'Schönaicher Straße 200 in Böblingen, laut eigener Angabe 120 Sitzplätze im Saal.',
          tr: 'Böblingen, Schönaicher Straße 200; kendi sitesine göre salonda 120 oturma yeri.',
          en: 'Schönaicher Straße 200 in Böblingen, with 120 seats in the hall according to its own site.',
        },
      },
      {
        name: 'Kovas Balkan',
        kind: 'saal',
        note: {
          de: 'Restaurant mit Festraum in der Schönaicher Straße 216.',
          tr: 'Schönaicher Straße 216’da kutlama salonu olan restoran.',
          en: 'A restaurant with a function room at Schönaicher Straße 216.',
        },
      },
    ],
    intro: {
      de: 'DJ Veys legt als Hochzeits-DJ in Böblingen und Sindelfingen auf und moderiert deutsche, türkische, deutsch-türkische und internationale Feiern. Er wechselt zwischen Deutsch, Türkisch und Englisch. Ab Obertürkheim sind es rund 33 Straßenkilometer, ohne Verkehr etwa 36 Minuten. Die Anfahrt ist damit enthalten.',
      tr: 'DJ Veys, Böblingen ve Sindelfingen’deki Alman, Türk, Alman-Türk ve uluslararası düğünlerde hem çalar hem sunar. Anonslarda Almanca, Türkçe ve İngilizce arasında geçiş yapar. Obertürkheim’dan yol yaklaşık 33 km, trafik yoksa 36 dakika. Yol fiyata dahildir.',
      en: 'DJ Veys plays and hosts German, Turkish, German-Turkish and international weddings in Böblingen and Sindelfingen. He switches between German, Turkish and English. It is about 33 km by road from Obertürkheim, roughly 36 minutes without traffic, so travel is included.',
    },
    angle: {
      de: 'In Böblingen ist der Samstag beim Standesamt knapp bemessen: Für 2027 stehen nur sechs Samstage in der Liste. Sie können auch donnerstags oder freitags heiraten und am Samstag feiern. Wenn Ihr Wunschdatum keiner dieser Samstage ist, planen Sie die Feier unabhängig von der standesamtlichen Trauung.',
      tr: 'Böblingen’de cumartesi nikâhı sınırlı: 2027 listesinde yalnızca altı cumartesi var. İsterseniz nikâhı perşembe ya da cuma kıyıp kutlamayı cumartesi yaparsınız. İstediğiniz tarih bu cumartesilerden biri değilse kutlamayı resmî nikâhtan ayrı planlayın.',
      en: 'Saturday ceremonies are limited in Böblingen: only six Saturdays are listed for 2027. You can marry on a Thursday or Friday and celebrate on Saturday. If your date is not one of those six, plan the party separately from the civil ceremony.',
    },
    faq: [
      {
        question: {
          de: 'Was kostet die Anfahrt nach Böblingen?',
          tr: 'Böblingen için yol ücreti ne kadar?',
          en: 'What does travel to Böblingen cost?',
        },
        answer: {
          de: 'Sie ist bereits enthalten. Mit rund 33 Straßenkilometern ab Obertürkheim liegt Böblingen innerhalb des 50-km-Umkreises, in dem die Anfahrt enthalten ist. Sindelfingen ist ähnlich weit, rund 31 Straßenkilometer. Ein eigener Posten entsteht dafür nicht.',
          tr: 'Zaten dahil. Obertürkheim’dan karayoluyla yaklaşık 33 km uzaktaki Böblingen, yolun fiyata dahil olduğu 50 km’lik alanın içinde. Sindelfingen de benzer mesafede, yaklaşık 31 km. Bunun için ayrı kalem çıkmaz.',
          en: 'It is already included. At about 33 km by road from Obertürkheim, Böblingen is inside the 50 km radius. Sindelfingen is similar at about 31 road kilometres. No separate line is charged.',
        },
      },
      {
        question: {
          de: 'Wie spät dürfen wir in Böblingen feiern?',
          tr: 'Böblingen’de kaça kadar kutlayabiliriz?',
          en: 'How late can we party in Böblingen?',
        },
        answer: {
          de: 'Nachtruhe gilt ab 22 Uhr, und Säle dürfen nach außen nicht erheblich stören. Wie lange drinnen gefeiert wird, legt das Haus fest. Kovas nennt in seinen Paketen Zeiten bis 2 oder bis 3 Uhr. Prüfen Sie das im Vertrag Ihrer Location.',
          tr: 'Gece sessizliği 22.00’de başlar ve salonlardan dışarıya ciddi rahatsızlık verecek ses çıkmamalı. İçeride kaça kadar kutlanacağını mekân belirler. Kovas paketlerinde 02.00 ya da 03.00’e kadar yazıyor. Kendi sözleşmenize bakın.',
          en: 'Night rest starts at 10 pm and halls must not cause considerable noise outside. The venue sets how late you go on indoors. Kovas lists packages until 2 or 3 am. Check your own venue contract.',
        },
      },
      {
        question: {
          de: 'Unsere Gäste sprechen Englisch, Türkisch und Deutsch. Wie geht das?',
          tr: 'Davetlilerimiz İngilizce, Türkçe ve Almanca konuşuyor. Nasıl olacak?',
          en: 'Our guests speak English, Turkish and German. How does that work?',
        },
        answer: {
          de: 'Die wichtigen Ansagen kommen kurz in den Sprachen, die im Saal gebraucht werden. Welche Sprache wann führt, legen wir anhand Ihrer Gästeliste fest. So weiß jeder Tisch rechtzeitig, wann Einzug, Essen und Tanz beginnen.',
          tr: 'Önemli anonslar, salonda gereken dillerde kısaca yapılır. Hangi dilin ne zaman önde olacağını davetli listenize göre belirleriz. Her masa girişin, yemeğin ve dansın ne zaman başladığını zamanında öğrenir.',
          en: 'Key announcements are made briefly in the languages the room needs. We decide from your guest list which language leads when. Every table then knows in time when the entrance, dinner and dancing begin.',
        },
      },
    ],
    local: [
      {
        title: {
          de: 'Sechs Trausamstage 2027',
          tr: '2027’de altı cumartesi nikâhı',
          en: 'Six ceremony Saturdays in 2027',
        },
        text: {
          de: 'Samstags wird am 17. April, 15. Mai, 19. Juni, 17. Juli, 11. September und 16. Oktober getraut, mit 155 Euro Zuschlag. Sonst ist der Wolfgang-Brumme-Saal im Alten Rathaus donnerstags und freitags genutzt.',
          tr: 'Cumartesi nikâhı 17 Nisan, 15 Mayıs, 19 Haziran, 17 Temmuz, 11 Eylül ve 16 Ekim’de, 155 euro ek ücretle. Bunun dışında Altes Rathaus’taki Wolfgang-Brumme-Saal perşembe ve cuma kullanılıyor.',
          en: 'Saturday ceremonies are on 17 April, 15 May, 19 June, 17 July, 11 September and 16 October, with a 155 euro surcharge. Otherwise the Wolfgang-Brumme-Saal in the old town hall is used on Thursdays and Fridays.',
        },
        source: {
          label: 'Standesamt Böblingen',
          url: 'https://www.boeblingen.de/start/BUERGERSERVICE/Standesamt.html',
        },
      },
      {
        title: { de: 'Der Schönaicher Fürst', tr: 'Der Schönaicher Fürst', en: 'Der Schönaicher Fürst' },
        text: {
          de: 'Das Haus steht trotz des Namens in Böblingen, Schönaicher Straße 200. Laut eigener Angabe hat der Saal 120 Sitzplätze, der kleine Raum 45. Eine Trauung im Freien geht mit bis zu 90 Gästen.',
          tr: 'Adına rağmen Böblingen’de, Schönaicher Straße 200’de. Kendi sitesine göre salonda 120, küçük odada 45 oturma yeri var. Açık havada tören 90 kişiye kadar yapılabiliyor.',
          en: 'Despite its name it is in Böblingen, at Schönaicher Straße 200. According to its own site the hall seats 120 and the small room 45. An outdoor ceremony takes up to 90 guests.',
        },
        source: { label: 'Der Schönaicher Fürst', url: 'https://derfuerst.de/' },
      },
      {
        title: {
          de: 'Kovas mit Saal für 60 bis 120',
          tr: 'Kovas: 60–120 kişilik salon',
          en: 'Kovas with room for 60 to 120',
        },
        text: {
          de: 'Restaurant und Raum 9 in der Schönaicher Straße 216 sind laut eigener Angabe für 60 bis 120 Gäste gedacht. Eine Sonos-Anlage ist inklusive. Klären Sie, ob Ihr DJ eigene Boxen aufstellen darf.',
          tr: 'Schönaicher Straße 216’daki restoran ve Raum 9, kendi sitesine göre 60–120 kişi için. Sonos sistemi dahil. DJ’inizin kendi hoparlörlerini kurup kuramayacağını sorun.',
          en: 'Restaurant and Raum 9 at Schönaicher Straße 216 are meant for 60 to 120 guests, according to their own site. A Sonos system is included. Ask whether your DJ may set up his own speakers.',
        },
        source: { label: 'Kovas', url: 'https://kovas.de/hochzeitslocation-in-boeblingen' },
      },
      {
        title: { de: 'Ruhezeit in Böblingen', tr: 'Böblingen’de sessizlik saati', en: 'Quiet hours in Böblingen' },
        text: {
          de: 'Von 22 bis 6 Uhr ist Nachtruhe. Säle und Außengastronomie dürfen nach außen nicht erheblich stören. Für Instrumente gibt es eine Ausnahme für Brauchtum. Für Sindelfingen fragen Sie gesondert bei der Stadt nach.',
          tr: '22.00–06.00 arası gece sessizliği var. Salonlar ve açık oturma alanları dışarıyı ciddi biçimde rahatsız edemez. Çalgılar için gelenek istisnası bulunuyor. Sindelfingen için belediyeye ayrıca sorun.',
          en: 'Night rest is from 10 pm to 6 am. Halls and outdoor dining must not cause considerable noise. Instruments have an exception for traditional custom. For Sindelfingen, ask that city separately.',
        },
        source: {
          label: 'Polizeiverordnung Böblingen',
          url: 'https://www.boeblingen.de/site/Boeblingen-Internet/get/params_E323903265/24815002/105_31%20Polizeiverordnung%20Polizeiliche%20Umweltschutzverordnung_neu%20ab%2022.7.2020.pdf',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Böblingen und Sindelfingen, Deutsch, Türkisch, Englisch. 2027 gibt es nur sechs Trausamstage. Anfahrt enthalten.',
      tr: 'Böblingen ve Sindelfingen düğün DJ’i: Almanca, Türkçe, İngilizce. 2027’de yalnızca altı cumartesi nikâhı var. Yol dahil.',
      en: 'Wedding DJ in Böblingen and Sindelfingen, in German, Turkish and English. Only six ceremony Saturdays in 2027. Travel included.',
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'esslingen',
    name: 'Esslingen',
    region: 'Baden-Württemberg',
    distanceKm: 10,
    population: 96182,
    priority: 1,
    turkishCommunity: true,
    nearby: ['boeblingen', 'reutlingen', 'heilbronn', 'ludwigsburg'],
    travel: { included: true },
    venues: [
      {
        name: 'Esslinger Burg',
        kind: 'schloss',
        note: {
          de: 'Mittelalterliche Burg über der Altstadt – Zeremonien hier bieten Ausblick über die Weinberge und die Dächer der Stadt.',
          en: 'A medieval castle above the old town — ceremonies here look out over the vineyards and the rooftops of the city.',
          tr: 'Eski şehrin üzerinde ortaçağdan kalma bir kale — burada yapılan törenler bağlar ve çatıların üzerinden manzara sunuyor.',
        },
      },
    ],
    intro: {
      de: 'DJ Veys ist Hochzeits-DJ, Musiker und Moderator für deutsche, türkische und deutsch-türkische Hochzeiten in Esslingen. Von Obertürkheim sind es rund 5 Straßenkilometer, ohne Verkehr etwa 11 Minuten. Ein Vorgespräch vor Ort in Ihrer Location ist deshalb ein kurzer Weg. Halay und deutsche Charts passen in denselben Abend.',
      tr: 'DJ Veys, Esslingen’deki Alman, Türk ve Alman-Türk düğünlerinde çalar, sunuculuk yapar, isterseniz saz ya da gitarla canlı müzik ekler. Obertürkheim’dan yol yaklaşık 5 km, trafik yoksa 11 dakika kadar sürer. Salonunuzda ön görüşme yapmak bu yüzden kolaydır. Halay ve Almanca listeler aynı gecede çalınır.',
      en: 'DJ Veys is a wedding DJ, musician and host for German, Turkish and German-Turkish weddings in Esslingen. It is about 5 km by road from Obertürkheim, roughly 11 minutes without traffic. Meeting at your venue beforehand is therefore a short trip. Halay and German chart music fit into the same evening.',
    },
    angle: {
      de: 'In Esslingen kann die Trauung auf der Burg im Freien stattfinden und die Feier im Saal. Der Kanonenbuckel fasst höchstens 30 Personen. Für die große Gesellschaft braucht es also einen zweiten Ort. Planen Sie dafür zwei Aufbauten ein: eine kleine Anlage für die Zeremonie und die volle Technik, die im Saal schon vorher steht.',
      tr: 'Esslingen’de nikâhı kalenin açık alanında kıyıp kutlamayı salonda yapabilirsiniz. Kanonenbuckel en fazla 30 kişi alıyor. Kalabalık davet için ikinci bir mekân gerekir. Bu yüzden iki kurulum planlayın: tören için küçük bir ses sistemi, salonda ise önceden hazır duran tam sistem.',
      en: 'In Esslingen you can marry in the open air at the castle and celebrate in a hall afterwards. The Kanonenbuckel terrace holds no more than 30 people, so a large party needs a second place. Plan two set-ups: a small system for the ceremony and the full rig already standing in the hall.',
    },
    faq: [
      {
        question: {
          de: 'Was kostet die Anfahrt nach Esslingen?',
          tr: 'Esslingen için yol ücreti ne kadar?',
          en: 'What does travel to Esslingen cost?',
        },
        answer: {
          de: 'Nichts zusätzlich. Die Anfahrt ist im Umkreis von 50 km um Stuttgart enthalten, und Esslingen liegt mit rund 5 Straßenkilometern ab Obertürkheim weit darin. Das gilt auch für Stadtteile wie Berkheim. Im Angebot erscheint dafür kein eigener Posten.',
          tr: 'Ek ücret yok. Stuttgart çevresinde 50 km’ye kadar yol fiyata dahildir. Obertürkheim’dan yaklaşık 5 km uzaklıktaki Esslingen bu alanın rahatça içinde. Berkheim gibi semtler için de aynısı geçerli. Teklifte bunun için ayrı bir kalem çıkmaz.',
          en: 'Nothing extra. Travel is included within 50 km of Stuttgart, and Esslingen is well inside at about 5 road kilometres from Obertürkheim. That also covers districts such as Berkheim. No separate line appears in your quote.',
        },
      },
      {
        question: {
          de: 'Darf bei einer Gelin Alma in Esslingen Davul Zurna spielen?',
          tr: 'Esslingen’de gelin almada davul zurna çalınabilir mi?',
          en: 'Can davul and zurna play at a gelin alma in Esslingen?',
        },
        answer: {
          de: 'Die Polizeiverordnung verbietet erhebliche Belästigung durch Instrumente und nennt Ausnahmen, etwa für Umzüge und herkömmlichen Brauch. Ob eine Gelin Alma darunter fällt, steht dort nicht. Fragen Sie vorher beim Ordnungsamt. Davul und Zurna gehören auf Wunsch zum Programm.',
          tr: 'Belediyenin güvenlik yönetmeliği, çalgıyla çevreyi ciddi biçimde rahatsız etmeyi yasaklıyor; konvoylar ve geleneksel âdetler için istisna tanıyor. Gelin almanın buna girip girmediği yazmıyor. Önceden Ordnungsamt’a sorun. İsterseniz programda davul zurna da olur.',
          en: 'The local bylaw bans considerable disturbance from instruments and lists exceptions, for example processions and traditional custom. It does not say whether a gelin alma counts. Ask the Ordnungsamt beforehand. Davul and zurna can be part of the programme on request.',
        },
      },
      {
        question: {
          de: 'Spielen Sie bei uns auch kurdische Musik?',
          tr: 'Düğünümüzde Kürtçe müzik de çalar mısınız?',
          en: 'Will you play Kurdish music for us?',
        },
        answer: {
          de: 'Ja, kurdisches Repertoire gehört dazu. Moderiert wird auf Deutsch, Türkisch oder Englisch, nicht auf Kurdisch. Nennen Sie im Vorgespräch die Lieder und Tänze, die Ihren Familien wichtig sind. Diese Titel bekommen einen festen Platz im Ablauf.',
          tr: 'Evet, Kürtçe repertuvar var. Sunuculuk Almanca, Türkçe ya da İngilizce yapılır, Kürtçe yapılmaz. Ailelerinizin önem verdiği şarkı ve halayları ön görüşmede söyleyin. Programda yerleri baştan belli olur.',
          en: 'Yes, Kurdish repertoire is part of it. Hosting is in German, Turkish or English, not in Kurdish. Tell us at the planning call which songs and dances matter to your families. They get a fixed place in the running order.',
        },
      },
    ],
    local: [
      {
        title: {
          de: 'Trauzimmer im Rathaus',
          tr: 'Belediyede nikâh salonları',
          en: 'Ceremony rooms at the town hall',
        },
        text: {
          de: 'Das Trauzimmer im Neuen Rathaus fasst 12 Personen und kostet keine Raumgebühr. Der Trausaal im Alten Rathaus hat 29 Plätze für 75 Euro. Freitags ab 12 Uhr und samstags kommen 110 Euro dazu.',
          tr: 'Neues Rathaus’taki nikâh odası 12 kişilik ve oda ücreti yok. Altes Rathaus’taki salonda 29 yer var, ücreti 75 euro. Cuma 12.00’den itibaren ve cumartesi 110 euro ek ücret alınıyor.',
          en: 'The ceremony room in the Neues Rathaus holds 12 people with no room fee. The hall in the Altes Rathaus seats 29 and costs 75 euros. Fridays from noon and Saturdays carry a 110 euro surcharge.',
        },
        source: { label: 'Stadt Esslingen', url: 'https://www.esslingen.de/heiraten' },
      },
      {
        title: {
          de: 'Trauung auf der Esslinger Burg',
          tr: 'Esslingen Kalesi’nde nikâh',
          en: 'Marrying at Esslingen castle',
        },
        text: {
          de: 'Auf dem Kanonenbuckel wird im Freien zu festen Zeiten getraut, mit höchstens 30 Personen, für 270 Euro. Bei schlechtem Wetter dient der Dicke Turm als Ersatz und kostet 170 Euro zusätzlich.',
          tr: 'Kanonenbuckel’de açık havada, belirli saatlerde, en fazla 30 kişiyle nikâh kıyılıyor; ücret 270 euro. Hava kötüyse Dicker Turm kullanılıyor, bunun için 170 euro daha ödeniyor.',
          en: 'On the Kanonenbuckel, open-air ceremonies run at set times for up to 30 people and cost 270 euros. In bad weather the Dicker Turm serves as the fallback for another 170 euros.',
        },
        source: { label: 'Stadt Esslingen', url: 'https://www.esslingen.de/heiraten' },
      },
      {
        title: {
          de: 'Osterfeldhalle in Berkheim',
          tr: 'Berkheim’da Osterfeldhalle',
          en: 'Osterfeldhalle in Berkheim',
        },
        text: {
          de: 'Laut eigener Angabe passen 500 Gäste zum Bankett, im kleinen Saal 160. Eine Saal-Tonanlage ist mietbar, ein eigener Caterer ist möglich. Von 22 bis 6 Uhr fällt ein Nachtzuschlag für das Personal an.',
          tr: 'Kendi sitesine göre yemekli düzende 500, küçük salonda 160 kişi alıyor. Salonun ses sistemi kiralanabiliyor, kendi catering firmanızı getirebiliyorsunuz. 22.00 ile 06.00 arasında personel için gece zammı uygulanıyor.',
          en: 'According to its own site it seats 500 for a banquet and 160 in the small hall. The house sound system can be hired and you may bring your own caterer. A night surcharge for staff applies from 10 pm to 6 am.',
        },
        source: { label: 'Osterfeldhalle', url: 'https://esslingenlive.de/osterfeldhalle/' },
      },
      {
        title: { de: 'Nachtruhe ab 22 Uhr', tr: 'Gece sessizliği 22.00’de başlar', en: 'Night rest from 10 pm' },
        text: {
          de: 'In Esslingen gilt Nachtruhe von 22 bis 6 Uhr. Säle und Gaststätten dürfen nach außen nicht erheblich stören und müssen Fenster und Türen schließen. Unnötige Hupsignale sind untersagt, auch im Hochzeitskonvoi.',
          tr: 'Esslingen’de gece sessizliği 22.00 ile 06.00 arasıdır. Salonlar ve restoranlar dışarıyı ciddi biçimde rahatsız edemez, kapı ve pencereleri kapatmak zorundadır. Gereksiz korna yasaktır, düğün konvoyunda da.',
          en: 'Night rest in Esslingen runs from 10 pm to 6 am. Halls and restaurants must not cause considerable noise outside and have to close windows and doors. Unnecessary horn signals are banned, wedding convoys included.',
        },
        source: {
          label: 'Polizeiverordnung Esslingen',
          url: 'https://www.esslingen.de/site/Esslingen_Layout_2022/get/documents_E2120429448/es/Datenquelle-Esslingen-2022/Ortsrecht/1_Sicherheit_Ordnung/1-2%20Polizeiverordnung.pdf',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Esslingen: deutsch, türkisch oder gemischt. Trauung auf der Burg, Feier im Saal, nur 11 Minuten Fahrt. Termin anfragen.',
      tr: 'Esslingen düğün DJ’i: Alman, Türk ya da karma düğünler. Kalede nikâh, salonda kutlama, yol 11 dakika. Tarihinizi sorun.',
      en: 'Wedding DJ in Esslingen for German, Turkish and mixed weddings. Castle ceremony, hall party, 11 minutes from our base. Check your date.',
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'reutlingen',
    name: 'Reutlingen',
    region: 'Baden-Württemberg',
    distanceKm: 32,
    population: 118852,
    priority: 1,
    turkishCommunity: true,
    nearby: ['tuebingen', 'esslingen', 'boeblingen', 'pforzheim'],
    travel: { included: true },
    venues: [
      {
        name: 'Alte Färberei',
        kind: 'location',
        note: {
          de: 'Ziegelweg: laut eigener Angabe etwa 200 Gäste, mit Terrasse.',
          tr: 'Ziegelweg’de: kendi sitesine göre yaklaşık 200 kişilik, teraslı.',
          en: 'On Ziegelweg: about 200 guests according to its own site, with a terrace.',
        },
      },
    ],
    intro: {
      de: 'Bei Hochzeiten in Reutlingen übernimmt DJ Veys das Pult und das Mikrofon: deutsch, türkisch oder deutsch-türkisch, mit Halay, Charts und auf Wunsch live gespielter Saz. Die Strecke ab Obertürkheim misst rund 46 Straßenkilometer. Die Anfahrt ist damit enthalten, ohne Verkehr dauert sie etwa 44 Minuten.',
      tr: 'Reutlingen’deki düğünlerde DJ masası da mikrofon da DJ Veys’te: Alman, Türk ya da Alman-Türk düğünü; halay, güncel listeler ve isterseniz canlı saz. Obertürkheim’dan yol yaklaşık 46 km. Yol fiyata dahildir, trafik yoksa 44 dakika sürer.',
      en: 'At weddings in Reutlingen, DJ Veys takes the decks and the microphone: German, Turkish or German-Turkish, with halay, chart music and live saz if you like. It is about 46 km by road from Obertürkheim, so travel is included. The drive takes roughly 44 minutes without traffic.',
    },
    angle: {
      de: 'Die Gotische Kapelle in Reutlingen hat keine Tonanlage, die Stephanus-Kirche in Sondelfingen auch nicht. Musik ist erlaubt, aber sie muss mitkommen. Sie können Ihr Einzugslied über ein Smartphone mit der gestellten Box abspielen oder es live spielen lassen. Saz oder Gitarre passen in einen kleinen Trauraum.',
      tr: 'Reutlingen’deki Gotische Kapelle’de de Sondelfingen’deki Stephanus-Kirche’de de ses sistemi yok. Müzik serbest ama sizin getirmeniz gerekiyor. Giriş şarkınızı telefondan oradaki hoparlöre verebilir ya da canlı çaldırabilirsiniz. Küçük bir nikâh yerine saz ya da gitar yakışır.',
      en: 'The Gothic chapel in Reutlingen has no sound system, and neither does the Stephanus church in Sondelfingen. Music is allowed, but you bring it. Play your entrance song from a phone through the speaker provided, or have it played live. Saz or guitar suit a small ceremony room.',
    },
    faq: [
      {
        question: {
          de: 'Was kostet die Anfahrt nach Reutlingen?',
          tr: 'Reutlingen için yol ücreti ne kadar?',
          en: 'What does travel to Reutlingen cost?',
        },
        answer: {
          de: 'Sie kostet nichts extra. Reutlingen liegt rund 32 km Luftlinie und 46 Straßenkilometer entfernt, also in beiden Rechnungen innerhalb des 50-km-Umkreises mit enthaltener Anfahrt. Auch im Angebot erscheint dafür kein Posten.',
          tr: 'Ek ücreti yok. Reutlingen kuş uçuşu yaklaşık 32, karayoluyla 46 km; her iki hesapta da yolun dahil olduğu 50 km’lik alanın içinde. Teklifte bunun için kalem bulunmaz.',
          en: 'It costs nothing extra. Reutlingen is about 32 km in a straight line and 46 km by road, inside the 50 km radius either way. No line for it appears in the quote.',
        },
      },
      {
        question: {
          de: 'Dürfen wir in Reutlingen Konfetti werfen und lange feiern?',
          tr: 'Reutlingen’de konfeti atıp geç saate kadar kutlayabilir miyiz?',
          en: 'Can we throw confetti and party late in Reutlingen?',
        },
        answer: {
          de: 'Das entscheidet jedes Haus selbst. Der Achalm Hof verbietet Konfetti, nennt aber keine Lautstärkebegrenzung und ein Ende um 3 Uhr, gegen Gebühr 4 Uhr. Die Alte Färberei gibt an, keine Sperrstunde zu haben.',
          tr: 'Buna her mekân kendisi karar veriyor. Achalm Hof konfetiyi yasaklıyor; ses sınırı olmadığını, bitişin 03.00, ücretle 04.00 olduğunu yazıyor. Alte Färberei kapanış saati olmadığını belirtiyor.',
          en: 'Each venue decides. Achalm Hof bans confetti but states no volume limit and a 3 am finish, or 4 am for a fee. The Alte Färberei says it has no closing time.',
        },
      },
      {
        question: {
          de: 'Spielen Sie bei der Trauung live?',
          tr: 'Nikâhta canlı çalıyor musunuz?',
          en: 'Can you play live at the ceremony?',
        },
        answer: {
          de: 'Ja. Veysel spielt Saz und Gitarre selbst, türkische wie ruhige deutsche Stücke besprechen wir vorab. Den Termin in der Kapelle und die Regeln dort klären Sie mit dem Standesamt. Danach geht es in der Location mit DJ-Set weiter.',
          tr: 'Evet. Veysel saz ve gitarı kendisi çalar; Türkçe ve sakin Almanca parçaları önceden seçeriz. Kapelledeki randevuyu ve oranın kurallarını nikâh dairesiyle netleştirin. Sonra mekânda DJ setiyle devam edilir.',
          en: 'Yes. Veysel plays saz and guitar himself, and we choose Turkish or quiet German pieces beforehand. Agree the chapel date and its rules with the registry office. The DJ set then continues at your venue.',
        },
      },
    ],
    local: [
      {
        title: { de: 'Ein Samstag pro Monat', tr: 'Ayda bir cumartesi', en: 'One Saturday a month' },
        text: {
          de: 'Das Standesamt traut an einem Samstagvormittag im Monat, im Januar und Februar gar nicht, in Sondelfingen öfter. In der Dorfschule Ohmenhausen finden bis zu 80 Personen Platz.',
          tr: 'Nikâh dairesi ayda bir cumartesi sabahı nikâh kıyıyor; ocak ve şubatta cumartesi yok, Sondelfingen’de daha sık. Ohmenhausen’deki Dorfschule 80 kişiye kadar alıyor.',
          en: 'The registry office marries on one Saturday morning a month, none in January and February, and more often in Sondelfingen. The Dorfschule in Ohmenhausen takes up to 80 people.',
        },
        source: { label: 'Stadt Reutlingen', url: 'https://www.reutlingen.de/heiraten' },
      },
      {
        title: {
          de: 'Kapelle ohne Tonanlage',
          tr: 'Ses sistemi olmayan şapel',
          en: 'Chapel without a sound system',
        },
        text: {
          de: 'In der Gotischen Kapelle und der Stephanus-Kirche ist Musik erlaubt, eine Tonanlage gibt es nicht. Möglich sind ein Smartphone mit der gestellten Box oder Livemusik. Reis werfen ist nicht erlaubt.',
          tr: 'Gotische Kapelle ve Stephanus-Kirche’de müzik serbest, ses sistemi yok. Verilen hoparlöre telefon bağlanabiliyor ya da canlı müzik yapılabiliyor. Pirinç atmak yasak.',
          en: 'Music is allowed in the Gothic chapel and the Stephanus church, but there is no sound system. You can use a phone with the speaker provided, or live music. Throwing rice is not allowed.',
        },
        source: { label: 'Stadt Reutlingen', url: 'https://www.reutlingen.de/heiraten' },
      },
      {
        title: { de: 'Achalm Hof am Hausberg', tr: 'Achalm eteğinde Achalm Hof', en: 'Achalm Hof below the Achalm' },
        text: {
          de: 'Laut eigener Angabe fasst die Scheune 180 Gäste als Gala oder rund 280 an Tischen. Ton, Beamer und Tanzflächenlicht sind fest installiert. Konfetti ist verboten, Ende ist um 3 Uhr.',
          tr: 'Kendi sitesine göre ambar salonu gala düzeninde 180, masalı düzende yaklaşık 280 kişi alıyor. Ses, projeksiyon ve pist ışığı sabit kurulu. Konfeti yasak, bitiş 03.00.',
          en: 'According to its own site the barn takes 180 guests in gala layout or about 280 at tables. Sound, projector and dance floor lighting are fixed. Confetti is banned and the finish is 3 am.',
        },
        source: { label: 'Achalm Hof', url: 'https://achalmhof.de/hochzeit/' },
      },
      {
        title: {
          de: 'Alte Färberei im Ziegelweg',
          tr: 'Ziegelweg’de Alte Färberei',
          en: 'Alte Färberei on Ziegelweg',
        },
        text: {
          de: 'Die Alte Färberei fasst laut eigener Angabe etwa 200 Gäste, beim Bankett mit Tanzfläche 160. Dazu kommen 70 Quadratmeter Terrasse, Musikanlage und Lichttechnik. Eine Sperrstunde gibt es laut Seite nicht.',
          tr: 'Alte Färberei, kendi sitesine göre yaklaşık 200, dans pistli yemek düzeninde 160 kişi alıyor. 70 metrekarelik teras, ses ve ışık düzeni var. Siteye göre kapanış saati yok.',
          en: 'According to its own site the Alte Färberei takes about 200 guests, or 160 for a banquet with dance floor. It adds a 70 square metre terrace, sound and lighting. The site states there is no closing time.',
        },
        source: { label: 'Alte Färberei', url: 'https://faerberei-reutlingen.de/location/' },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Reutlingen mit live Saz und Gitarre, auch für die Gotische Kapelle ohne Tonanlage. Anfahrt enthalten. Jetzt anfragen.',
      tr: 'Reutlingen düğün DJ’i, canlı saz ve gitarla. Ses sistemi olmayan Gotische Kapelle için de. Yol dahil, tarihinizi sorun.',
      en: 'Wedding DJ in Reutlingen with live saz and guitar, also for the Gothic chapel which has no sound system. Travel included.',
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'heilbronn',
    name: 'Heilbronn',
    region: 'Baden-Württemberg',
    distanceKm: 40,
    population: 131653,
    priority: 1,
    turkishCommunity: true,
    nearby: ['boeblingen', 'esslingen', 'reutlingen', 'ludwigsburg'],
    // Luftlinie laut Recherche ~40 km, damit innerhalb der 50-km-Zone —
    // anders als in einem früheren Entwurf dieser Datei (dort mit
    // geschätzter Fahrstrecke als "außerhalb" markiert). Diese Fassung
    // folgt der recherchierten Luftlinien-Distanz.
    travel: {
      included: true,
      note: {
        de: 'Die Anfahrt nach Heilbronn ist enthalten. Die Stadt liegt in Luftlinie rund 40 Kilometer von Stuttgart und damit im 50-km-Umkreis.',
        tr: 'Heilbronn’a yol fiyata dahildir. Şehir, Stuttgart’a kuş uçuşu yaklaşık 40 km uzaklıkta, yani 50 km’lik alanın içindedir.',
        en: 'Travel to Heilbronn is included. The city is about 40 km from Stuttgart in a straight line, inside the 50 km radius.',
      },
    },
    // Burg Weibertreu (Weinsberg) ist real und ein bekanntes Wahrzeichen,
    // aber laut docs/SEO-CITY-STRATEGY.md nicht als buchbare Hochzeits-
    // location verifiziert — deshalb hier bewusst KEIN venues-Eintrag,
    // nur als Stimmungsbild in `intro` erwähnt. TODO(kunde): echte
    // buchbare Location für Heilbronn bestätigen.
    venues: [
      {
        name: 'Genossenschaftskellerei Heilbronn',
        kind: 'location',
        note: {
          de: 'Räume zum Feiern in der Binswanger Straße: laut eigener Angabe bis 150 Gäste im großen und bis 75 im kleinen Saal mit Terrasse.',
          tr: 'Binswanger Straße’de kutlama salonları: kendi sitesine göre büyük salonda 150, teraslı küçük salonda 75 kişiye kadar.',
          en: 'Function rooms on Binswanger Straße: according to its own site up to 150 guests in the large hall and 75 in the small one with terrace.',
        },
      },
      {
        name: '1879 Trappensee',
        kind: 'location',
        note: {
          de: 'Jägerhausstraße: laut eigener Angabe Festsaal für 100, Rosengarten für 80 und Terrasse für 300 Gäste.',
          tr: 'Jägerhausstraße’de: kendi sitesine göre 100 kişilik salon, 80 kişilik gül bahçesi ve 300 kişilik teras.',
          en: 'On Jägerhausstraße: according to its own site a banquet hall for 100, a rose garden for 80 and a terrace for 300.',
        },
      },
    ],
    intro: {
      de: 'DJ Veys ist als Hochzeits-DJ, Musiker und Moderator für deutsche, türkische und deutsch-türkische Hochzeiten in Heilbronn buchbar. Er spielt Halay ebenso wie deutsche Charts und führt durch den Abend. Die Fahrt ab Obertürkheim misst rund 66 Straßenkilometer und dauert ohne Verkehr knapp eine Stunde.',
      tr: 'Heilbronn’daki Alman, Türk ve Alman-Türk düğünleri için DJ Veys’i DJ, müzisyen ve sunucu olarak ayarlayabilirsiniz. Halay da çalar, Almanca listeleri de, geceyi de sunar. Obertürkheim’dan yol yaklaşık 66 km, trafik yoksa bir saatten biraz az sürer.',
      en: 'You can book DJ Veys as DJ, musician and host for German, Turkish and German-Turkish weddings in Heilbronn. He plays halay as readily as German chart music and hosts the evening. The drive from Obertürkheim is about 66 km by road, just under an hour without traffic.',
    },
    angle: {
      de: 'In Heilbronn hängt das Ende draußen auch an der Jahreszeit. Von April bis September beginnt die Nachtruhe erst um 23 Uhr, von Oktober bis März schon um 22 Uhr. Wer im Sommer mit Terrasse feiert, kann Programmpunkte im Freien entsprechend später legen. Über das Ende im Saal entscheidet der Vertrag mit dem Haus.',
      tr: 'Heilbronn’da açık havadaki program mevsime de bağlı. Nisan–eylül arasında gece sessizliği 23.00’te, ekim–mart arasında 22.00’de başlıyor. Yazın teraslı bir mekânda dışarıdaki bölümleri buna göre daha geçe koyabilirsiniz. Salonun içindeki bitiş saatini ise mekânla yaptığınız sözleşme belirler.',
      en: 'In Heilbronn the season affects how long you can stay loud outdoors. From April to September night rest starts at 11 pm, from October to March at 10 pm. For a summer wedding with a terrace, outdoor moments can sit later. Your contract with the venue decides when the party indoors ends.',
    },
    faq: [
      {
        question: {
          de: 'Was kostet die Anfahrt nach Heilbronn?',
          tr: 'Heilbronn için yol ücreti ne kadar?',
          en: 'What does travel to Heilbronn cost?',
        },
        answer: {
          de: 'Nichts extra. Heilbronn liegt in Luftlinie rund 40 Kilometer von Stuttgart und damit im 50-km-Umkreis, in dem die Anfahrt enthalten ist. Auf der Straße sind es ab Obertürkheim rund 66 Kilometer, ohne Verkehr knapp eine Stunde.',
          tr: 'Ek ücret yok. Heilbronn, Stuttgart’a kuş uçuşu yaklaşık 40 km uzakta; yani yolun fiyata dahil olduğu 50 km’lik alanın içinde. Karayoluyla Obertürkheim’dan yaklaşık 66 km, trafik yoksa bir saatten biraz az sürer.',
          en: 'Nothing extra. Heilbronn is about 40 km from Stuttgart in a straight line, inside the 50 km radius where travel is included. By road it is about 66 km from Obertürkheim, just under an hour without traffic.',
        },
      },
      {
        question: {
          de: 'Wie lange darf in Heilbronn draußen Musik laufen?',
          tr: 'Heilbronn’da dışarıda müzik kaça kadar çalabilir?',
          en: 'How late can music play outdoors in Heilbronn?',
        },
        answer: {
          de: 'Die Nachtruhe beginnt von April bis September um 23 Uhr, sonst um 22 Uhr. Säle dürfen nach außen nicht stören, und der Veranstalter ist mitverantwortlich. Fragen Sie Ihre Location nach ihrer eigenen Endzeit, denn sie kann früher liegen.',
          tr: 'Gece sessizliği nisan–eylül arasında 23.00’te, diğer aylarda 22.00’de başlar. Salonlardan dışarıya rahatsız edici ses çıkmamalı; organizatör de sorumlu tutulur. Mekânınızın kendi bitiş saatini sorun, daha erken olabilir.',
          en: 'Night rest begins at 11 pm from April to September and at 10 pm otherwise. Halls must not disturb the neighbourhood, and the organiser shares responsibility. Ask your venue for its own finishing time, which may be earlier.',
        },
      },
      {
        question: {
          de: 'Können Halay und Hochzeitswalzer an einem Abend laufen?',
          tr: 'Halay ve düğün valsi aynı gecede olur mu?',
          en: 'Can halay and a wedding waltz share one evening?',
        },
        answer: {
          de: 'Ja. Der Eröffnungstanz bekommt seinen Moment, die Halay-Runden ihren Platz danach. Was wann läuft, legen wir im Vorgespräch fest. Angesagt wird so, dass auch Gäste mitmachen, die zum ersten Mal im Halay stehen.',
          tr: 'Olur. İlk dansın kendi anı vardır, halay turları da sonrasında yerini alır. Sıralamayı ön görüşmede belirleriz. Anonslar, halaya ilk kez giren davetlilerin de katılacağı şekilde yapılır.',
          en: 'Yes. The first dance gets its own moment and the halay rounds follow. We fix the order at the planning call. Announcements are made so that guests joining a halay line for the first time can take part.',
        },
      },
      // Ergänzt 2026-11 aus Search-Console-Daten (Aug–Nov 2026): „moderator
      // heilbronn“ (38 Impr.), „dj kosten heilbronn“ (10), „dj buchen heilbronn“
      // (11), „event dj heilbronn“ (8) landeten auf dieser Seite, ohne dass sie
      // die Frage beantwortet hat. Antworten nur aus BRAND-FACTS/answers.ts —
      // keine Preise, solange `packages.priceFrom` null ist.
      {
        question: {
          de: 'Übernehmen Sie in Heilbronn auch die Moderation – oder nur die Musik?',
          en: 'Do you also host the evening in Heilbronn — or only play the music?',
          tr: 'Heilbronn’da sunuculuğu da üstleniyor musunuz, yoksa sadece müzik mi?',
        },
        answer: {
          de: 'Beides. Veysel moderiert selbst und live auf Deutsch, Türkisch und Englisch: Einzug, Reden, Programmpunkte und Übergänge. Ein zusätzlicher Moderator muss für eine Feier in Heilbronn nicht gebucht werden – DJ und Moderator sind dieselbe Person.',
          en: 'Both. Veysel hosts live himself in German, Turkish and English: the entrance, speeches, programme points and transitions. There is no need to book a separate host for a celebration in Heilbronn — the DJ and the host are the same person.',
          tr: 'İkisi de. Veysel sunuculuğu bizzat ve canlı olarak Almanca, Türkçe ve İngilizce yapıyor: giriş, konuşmalar, program akışı ve geçişler. Heilbronn’daki bir kutlama için ayrıca sunucu tutmanız gerekmez — DJ ve sunucu aynı kişi.',
        },
      },
      {
        question: {
          de: 'Was kostet ein DJ für eine Hochzeit in Heilbronn?',
          en: 'What does a wedding DJ in Heilbronn cost?',
          tr: 'Heilbronn’da bir düğün DJ’i ne kadar tutar?',
        },
        answer: {
          de: 'In Deutschland liegen die meisten veröffentlichten Preise für acht Stunden mit Ton und Licht zwischen 1.000 und 2.000 Euro. Das sind Marktwerte und nicht die Preise von DJ Veys. Ihr Preis hängt von Spielzeit, Gästezahl und Technikbedarf ab – und davon, ob Moderation oder Live-Musik dazukommen. Die Anfahrt nach Heilbronn ist bereits inklusive. Nach einem kurzen Planungsgespräch erhalten Sie ein verbindliches schriftliches Angebot; die Anfrage dafür ist unverbindlich.',
          en: 'In Germany, most published prices for eight hours with sound and lighting lie between €1,000 and €2,000. These are market figures, not DJ Veys’s prices. Your price depends on playing time, guest count and the equipment needed — and on whether hosting or live music is added. Travel to Heilbronn is already included. After a short planning call you receive a binding written quote; the enquiry itself is non-binding.',
          tr: 'Almanya’da yayımlanan fiyatların çoğu, ses ve ışık dahil sekiz saat için 1.000 ile 2.000 € arasında. Bunlar piyasa değerleri, DJ Veys’in fiyatları değil. Sizin fiyatınız çalma süresine, davetli sayısına ve teknik ihtiyaca, ayrıca sunuculuk ya da canlı müzik eklenip eklenmediğine bağlıdır. Heilbronn’a ulaşım zaten dahildir. Kısa bir planlama görüşmesinden sonra bağlayıcı yazılı teklif alırsınız; talep göndermek sizi bağlamaz.',
        },
      },
      {
        question: {
          de: 'Kann ich Sie in Heilbronn auch für eine Firmenfeier, Verlobung oder einen Geburtstag buchen?',
          en: 'Can I also book you in Heilbronn for a company party, an engagement or a birthday?',
          tr: 'Sizi Heilbronn’da şirket etkinliği, nişan ya da doğum günü için de ayarlayabilir miyim?',
        },
        answer: {
          de: 'Ja. Hochzeiten sind der Schwerpunkt, gebucht werden aber auch Verlobungen, Henna-Abende, Geburtstage und Firmenfeiern – auf Wunsch mit eigener Ton- und Lichttechnik und Moderation.',
          en: 'Yes. Weddings are the core, but engagements, henna nights, birthdays and company events are booked as well — with our own sound and lighting equipment and hosting on request.',
          tr: 'Evet. Ağırlık düğünlerde, ancak nişan, kına gecesi, doğum günü ve şirket etkinlikleri için de rezervasyon alınıyor — istenirse kendi ses ve ışık sistemi ve sunuculukla.',
        },
      },
    ],
    local: [
      {
        title: {
          de: 'Trauorte mit verschiedener Größe',
          tr: 'Farklı büyüklükte nikâh yerleri',
          en: 'Ceremony rooms of different sizes',
        },
        text: {
          de: 'Das Trappenseeschlösschen fasst 30 Personen und ist barrierefrei. Der Rokokosaal im Schießhaus nimmt bis zu 60 auf, das Obergeschoss ist aber nicht barrierefrei. Im Historischen Rathaus ist bei 20 Schluss.',
          tr: 'Trappenseeschlösschen 30 kişilik ve engelli erişimine uygun. Schießhaus’taki Rokokosaal 60 kişiye kadar alıyor, ancak üst kata engelsiz erişim yok. Tarihi Rathaus’ta sınır 20 kişi.',
          en: 'The Trappenseeschlösschen holds 30 people and is step-free. The Rokokosaal in the Schießhaus takes up to 60, but the upper floor is not accessible. The historic town hall is limited to 20.',
        },
        source: { label: 'Stadt Heilbronn', url: 'https://www.heilbronn.de/trauung' },
      },
      {
        title: { de: 'Trausamstage 2027', tr: '2027 cumartesi nikâhları', en: 'Saturday ceremonies in 2027' },
        text: {
          de: 'Für 2027 stehen 29 Trausamstage in der Liste des Standesamts, vom 23. Januar bis zum 18. Dezember. Prüfen Sie zuerst, ob Ihr Wunschdatum dabei ist, und fragen Sie dann DJ und Saal an.',
          tr: 'Nikâh dairesinin 2027 listesinde 23 Ocak ile 18 Aralık arasında 29 cumartesi var. Önce istediğiniz tarihin listede olup olmadığına bakın, ardından DJ ve salon için sorun.',
          en: 'The registry office lists 29 ceremony Saturdays for 2027, from 23 January to 18 December. Check that your date is among them first, then enquire about DJ and hall.',
        },
        source: {
          label: 'Trautermine 2027',
          url: 'https://www.heilbronn.de/fileadmin/daten/stadtheilbronn/formulare/Buergerservice_A-Z/Standesamt/Eheschliessungen_2027__Homepage_.pdf',
        },
      },
      {
        title: {
          de: 'Nachtruhe wechselt mit der Saison',
          tr: 'Gece sessizliği mevsime göre değişir',
          en: 'Night rest changes with the season',
        },
        text: {
          de: 'Von April bis September gilt Nachtruhe von 23 bis 7 Uhr, von Oktober bis März von 22 bis 6 Uhr. Aus Sälen darf kein störender Lärm nach außen dringen, und wer veranstaltet, ist mitverantwortlich.',
          tr: 'Nisan–eylül arasında gece sessizliği 23.00–07.00, ekim–mart arasında 22.00–06.00 saatleridir. Salonlardan dışarıya rahatsız edici ses çıkmamalı; organizatör de sorumludur.',
          en: 'From April to September night rest runs from 11 pm to 7 am, from October to March from 10 pm to 6 am. No disturbing noise may leave a hall, and the organiser is responsible too.',
        },
        source: {
          label: 'Polizeiverordnung Heilbronn',
          url: 'https://www.heilbronn.de/fileadmin/daten/stadtheilbronn/formulare/rathaus/stadtrecht/1_Oeffentliche_Sicherheit_und_Ordnung/1_2_Allgemeine_Polizeiverordnung.pdf',
        },
      },
      {
        title: {
          de: 'Harmonie für sehr große Feiern',
          tr: 'Çok büyük düğünler için Harmonie',
          en: 'Harmonie for very large weddings',
        },
        text: {
          de: 'Der Theodor-Heuss-Saal fasst laut eigener Angabe 1.000 Gäste beim Bankett, als Teilsaal 500. Das Catering läuft ausschließlich über einen Partner des Hauses. Klären Sie das, bevor Sie einen eigenen Caterer fragen.',
          tr: 'Theodor-Heuss-Saal, kendi sitesine göre yemekli düzende 1.000, bölünmüş halde 500 kişi alıyor. Catering yalnızca salonun anlaşmalı firmasından. Kendi yemek firmanızla konuşmadan önce bunu netleştirin.',
          en: 'According to its own information the Theodor-Heuss-Saal seats 1,000 for a banquet, or 500 as a partial hall. Catering is exclusively through the house partner. Settle that before approaching your own caterer.',
        },
        source: {
          label: 'Harmonie Heilbronn',
          url: 'https://www.heilbronn.de/tourismus/tagen/tagungslocations/konzert-und-kongresszentrum-harmonie.html',
        },
      },
    ],
    metaDescription: {
      de: 'DJ für Ihre Hochzeit in Heilbronn: deutsch, türkisch oder gemischt. Mit Blick auf die Nachtruhe, im Sommer erst ab 23 Uhr. Termin anfragen.',
      tr: 'Heilbronn düğün DJ’i: Alman, Türk ya da karma düğünler. Gece sessizliği yazın 23.00’te başlar, programı buna göre kurun.',
      en: 'DJ for your Heilbronn wedding, German, Turkish or mixed. Planned around night rest, which starts at 11 pm in summer. Check your date.',
    },
    updatedAt: '2027-01-01',
  },
  {
    slug: 'pforzheim',
    name: 'Pforzheim',
    region: 'Baden-Württemberg',
    distanceKm: 38,
    population: 135087,
    priority: 1,
    turkishCommunity: true,
    nearby: ['karlsruhe', 'baden-baden', 'boeblingen', 'reutlingen'],
    // Luftlinie 38 km ab Stuttgart-Mitte (nachgerechnet am 31.12.2026; die
    // früher hier genannten 57 km waren falsch), auf der Straße rund 60 km ab
    // Obertürkheim. Als "nicht enthalten" veröffentlicht, solange der Kunde
    // nicht geklärt hat, ob die 50 km als Luftlinie oder als Straßenkilometer
    // gelten: Heilbronn (40 km Luftlinie, 66 km Straße) steht als "enthalten".
    travel: {
      included: false,
      note: {
        de: 'Pforzheim liegt auf der Straße rund 60 Kilometer von Obertürkheim entfernt, mehr als die 50 Kilometer mit enthaltener Anfahrt. Die Fahrt steht einzeln im schriftlichen Angebot.',
        tr: 'Pforzheim, Obertürkheim’a karayoluyla yaklaşık 60 km uzakta; fiyata dahil olan 50 km’den fazla. Yol, yazılı teklifte ayrı bir kalem olarak yer alır.',
        en: 'Pforzheim is about 60 km by road from Obertürkheim, more than the 50 km in which travel is included. Travel is listed separately in the written quote.',
      },
    },
    // TODO(kunde): Konkrete Hochzeitslocation in Pforzheim im
    // Recherche-Pass nicht verifiziert — siehe SEO-CITY-STRATEGY.md.
    venues: [
      {
        name: 'Parkhotel Pforzheim',
        kind: 'hotel',
        note: {
          de: 'Deimlingstraße: laut eigener Angabe Salons bis 120 Gäste und ein Dachgarten.',
          tr: 'Deimlingstraße’de: kendi sitesine göre 120 kişiye kadar salonlar ve bir çatı bahçesi.',
          en: 'On Deimlingstraße: according to its own site salons for up to 120 guests and a roof garden.',
        },
      },
      {
        name: 'Altes Kurhotel Pforzheim',
        kind: 'hotel',
        note: {
          de: 'Haus in der Würmtalstraße mit Saal, Terrasse und Gewölbekeller.',
          tr: 'Würmtalstraße’de salonu, terası ve tonozlu mahzeni olan bina.',
          en: 'A house on Würmtalstraße with a hall, a terrace and a vaulted cellar.',
        },
      },
      {
        name: 'CongressCentrum Pforzheim',
        kind: 'location',
        note: {
          de: 'Großer Saal laut eigener Angabe bis 1.020 Personen an eckigen oder 650 an runden Tischen. Hochzeiten werden auf der Seite nicht genannt.',
          tr: 'Büyük salon kendi sitesine göre köşeli masalarda 1.020, yuvarlak masalarda 650 kişiye kadar. Sayfada düğünden söz edilmiyor.',
          en: 'According to its own site the main hall takes up to 1,020 at rectangular or 650 at round tables. The page does not mention weddings.',
        },
      },
    ],
    intro: {
      de: 'Für Hochzeiten in Pforzheim übernimmt DJ Veys Musik und Moderation, ob deutsch, türkisch oder deutsch-türkisch gefeiert wird. Die Strecke ab Obertürkheim beträgt rund 60 Straßenkilometer, ohne Verkehr etwa 53 Minuten. Die Anfahrt liegt außerhalb des enthaltenen Umkreises und steht deshalb im schriftlichen Angebot.',
      tr: 'Pforzheim’daki düğünlerde müziği de sunuculuğu da DJ Veys üstlenir; Alman, Türk ya da Alman-Türk düğünü olsun. Obertürkheim’dan yol yaklaşık 60 km, trafik yoksa 53 dakika kadar. Yol, fiyata dahil alanın dışında kaldığı için yazılı teklifte ayrıca görünür.',
      en: 'For weddings in Pforzheim, DJ Veys handles music and hosting, whether the celebration is German, Turkish or German-Turkish. The route from Obertürkheim is about 60 km by road, roughly 53 minutes without traffic. That is beyond the included radius, so travel appears in your written quote.',
    },
    angle: {
      de: 'In Pforzheim sind für 2027 auf der Seite des Standesamts bisher nur Freitage datiert. Wer standesamtlich am Freitag heiratet und am Samstag feiert, hat zwei getrennte Tage. Dann muss am Feiertag niemand zwischen Trauzimmer und Saal wechseln. Fragen Sie vor der Buchung beim Standesamt nach dem aktuellen Stand.',
      tr: 'Pforzheim nikâh dairesinin sayfasında 2027 için şimdilik yalnızca cuma günleri tarihli. Nikâhı cuma kıyıp cumartesi kutlarsanız iki ayrı gününüz olur. Düğün günü nikâh odasından salona koşmazsınız. Rezervasyondan önce güncel durumu daireye sorun.',
      en: 'On the Pforzheim registry site only Fridays are dated for 2027 so far. Marry on Friday and celebrate on Saturday and you have two separate days. Nobody has to rush from the ceremony room to the hall. Ask the registry office for the current position before you book.',
    },
    faq: [
      {
        question: {
          de: 'Was kostet die Anfahrt nach Pforzheim?',
          tr: 'Pforzheim için yol ücreti ne kadar?',
          en: 'What does travel to Pforzheim cost?',
        },
        answer: {
          de: 'Sie wird als eigener Posten berechnet. Auf der Straße sind es rund 60 Kilometer ab Obertürkheim, mehr als die 50 Kilometer, in denen die Anfahrt enthalten ist. Den Betrag sehen Sie im Angebot, bevor Sie zusagen.',
          tr: 'Ayrı bir kalem olarak hesaplanır. Yol Obertürkheim’dan yaklaşık 60 km; fiyata dahil olan 50 km’yi aşıyor. Tutarı onay vermeden önce teklifte görürsünüz.',
          en: 'It is charged as its own line. The route is about 60 km by road from Obertürkheim, more than the 50 km in which travel is included. You see the amount in the quote before you commit.',
        },
      },
      {
        question: {
          de: 'Dürfen wir in Pforzheim draußen oder im Zelt feiern?',
          tr: 'Pforzheim’da açık havada ya da çadırda kutlayabilir miyiz?',
          en: 'Can we party outdoors or in a marquee in Pforzheim?',
        },
        answer: {
          de: 'Öffentliche Musik im Freien oder im Zelt, die erheblich stören kann, braucht eine Genehmigung der Ortspolizeibehörde. Ob Ihre private Feier darunter fällt, klärt das Ordnungsamt. In Räumen ist freitags und samstags ab 23 Uhr besondere Rücksicht verlangt.',
          tr: 'Açık havada ya da çadırda, çevreyi ciddi rahatsız edebilecek halka açık müzik için belediyenin izni gerekiyor. Özel kutlamanızın buna girip girmediğini Ordnungsamt söyler. Kapalı mekânda cuma ve cumartesi 23.00’ten sonra özellikle dikkat isteniyor.',
          en: 'Public music outdoors or in a tent that may cause considerable disturbance needs a permit from the city. The Ordnungsamt can say whether your private party falls under it. Indoors, extra consideration is required from 11 pm on Fridays and Saturdays.',
        },
      },
      {
        question: {
          de: 'Gestalten Sie auch eine religiöse Hochzeit in Pforzheim?',
          tr: 'Pforzheim’da dini düğün de yapıyor musunuz?',
          en: 'Do you also lead a religious wedding in Pforzheim?',
        },
        answer: {
          de: 'Ja. Veysel rezitiert selbst aus dem Kur’an, dazu gehören Dua und İlahi live. Eine Feier mit Musik danach ist möglich, wenn das Paar sie wünscht. Die Reihenfolge wird vorab mit beiden Familien abgestimmt.',
          tr: 'Evet. Veysel Kur’an’ı kendisi okur; dua ve canlı ilahi de programa dahildir. Çift isterse ardından müzikli kutlama da olur. Sıralama iki aileyle önceden konuşulur.',
          en: 'Yes. Veysel recites from the Quran himself, with dua and live ilahi as part of it. A party with music can follow if the couple wants one. The order of the day is agreed with both families beforehand.',
        },
      },
      // Ergänzt 2026-11 aus Search-Console-Daten (Aug–Nov 2026): „dj buchen
      // pforzheim“ (7 Impr.), „dj kosten pforzheim“ (7), „event dj pforzheim“ (6),
      // „dj agentur pforzheim“ (5). Gleiche Regel wie bei Heilbronn: keine Preise.
      {
        question: {
          de: 'Wie buche ich einen DJ für Pforzheim – und wovon hängt der Preis ab?',
          en: 'How do I book a DJ for Pforzheim — and what does the price depend on?',
          tr: 'Pforzheim için nasıl DJ ayarlarım ve fiyat neye bağlı?',
        },
        answer: {
          de: 'Mit einer unverbindlichen Anfrage samt Datum, über das Formular oder per WhatsApp; die Antwort kommt innerhalb von 24 Stunden. Der Preis richtet sich nach Spielzeit, Gästezahl und Technikbedarf. Die Anfahrt nach Pforzheim steht als eigener Posten im schriftlichen Angebot.',
          en: 'With a non-binding enquiry including your date, via the form or WhatsApp; you get a reply within 24 hours. The price depends on playing time, guest count and the equipment needed. Travel to Pforzheim is shown as its own line in the written quote.',
          tr: 'Tarihinizi içeren, bağlayıcı olmayan bir taleple; form ya da WhatsApp üzerinden. Yanıt 24 saat içinde gelir. Fiyat; çalma süresine, davetli sayısına ve teknik ihtiyaca göre belirlenir. Pforzheim’a ulaşım yazılı teklifte ayrı bir kalem olarak yer alır.',
        },
      },
      {
        question: {
          de: 'Buche ich in Pforzheim über eine DJ-Agentur oder direkt?',
          en: 'In Pforzheim, do I book through a DJ agency or directly?',
          tr: 'Pforzheim’da DJ’i ajans üzerinden mi, doğrudan mı ayarlarım?',
        },
        answer: {
          de: 'Direkt. DJ Veys ist ausschließlich direkt buchbar: Die Person aus dem ersten Gespräch steht am Abend auch am Pult. Vertrag, Planungsgespräch und Musikabstimmung laufen ohne Zwischenstufe.',
          en: 'Directly. DJ Veys can only be booked directly: the person from the first call is the one behind the decks on the night. Contract, planning call and music planning run without a middleman.',
          tr: 'Doğrudan. DJ Veys yalnızca doğrudan ayarlanabilir: ilk görüşmedeki kişi, gece de DJ masasının başındadır. Sözleşme, planlama görüşmesi ve müzik planı aracısız yürür.',
        },
      },
      {
        question: {
          de: 'Spielen Sie in Pforzheim auch bei Firmenfeiern und privaten Events?',
          en: 'Do you also play company parties and private events in Pforzheim?',
          tr: 'Pforzheim’da şirket etkinliklerinde ve özel kutlamalarda da çalıyor musunuz?',
        },
        answer: {
          de: 'Ja. Neben Hochzeiten werden Verlobungen, Henna-Abende, Geburtstage und Firmenfeiern begleitet – mit eigener Ton- und Lichttechnik und auf Wunsch mit Moderation auf Deutsch, Türkisch oder Englisch.',
          en: 'Yes. Besides weddings, engagements, henna nights, birthdays and company events are covered — with our own sound and lighting equipment and, on request, hosting in German, Turkish or English.',
          tr: 'Evet. Düğünlerin yanı sıra nişan, kına gecesi, doğum günü ve şirket etkinlikleri de üstleniliyor — kendi ses ve ışık sistemiyle, istenirse Almanca, Türkçe ya da İngilizce sunuculukla.',
        },
      },
    ],
    local: [
      {
        title: { de: 'Trautermine 2027', tr: '2027 nikâh tarihleri', en: 'Ceremony dates in 2027' },
        text: {
          de: 'Das Trauzimmer im Neuen Rathaus ist dienstags und freitags genutzt. Für die besonderen Trauorte zeigt die Seite für 2027 nur datierte Freitage, keine Samstage. Flößerstube und Archäologisches Museum haben für 2027 keine Termine.',
          tr: 'Neues Rathaus’taki nikâh odası salı ve cuma günleri kullanılıyor. Özel nikâh yerleri için sayfada 2027’de yalnızca tarihli cumalar var, cumartesi yok. Flößerstube ve Arkeoloji Müzesi için 2027’de tarih yok.',
          en: 'The ceremony room in the Neues Rathaus is used on Tuesdays and Fridays. For the special venues the site lists only dated Fridays in 2027, no Saturdays. The Flößerstube and the archaeology museum have no dates for 2027.',
        },
        source: { label: 'Standesamt Pforzheim', url: 'https://heiraten.pforzheim.de/trauorte.html' },
      },
      {
        title: {
          de: 'Trauung im Turm oder Museum',
          tr: 'Kulede ya da müzede nikâh',
          en: 'Marrying in a tower or museum',
        },
        text: {
          de: 'Der Panoramasaal im Sparkassenturm fasst 32 Personen inklusive Brautpaar, das Schmuckmuseum etwa 30. Im Museumsareal wird im Freien getraut, mit 20 Sitz- und 30 Stehplätzen.',
          tr: 'Sparkassenturm’daki Panoramasaal çift dahil 32 kişi, Schmuckmuseum yaklaşık 30 kişi alıyor. Müze alanında açık havada nikâh yapılıyor: 20 oturan, 30 ayakta.',
          en: 'The Panoramasaal in the Sparkassenturm holds 32 including the couple, the jewellery museum about 30. In the museum grounds ceremonies take place outdoors with 20 seats and standing room for 30.',
        },
        source: { label: 'Standesamt Pforzheim', url: 'https://heiraten.pforzheim.de/trauorte.html' },
      },
      {
        title: {
          de: 'Musik nach 22 oder 23 Uhr',
          tr: '22.00 ya da 23.00 sonrası müzik',
          en: 'Music after 10 or 11 pm',
        },
        text: {
          de: 'Aus Räumen darf Musik nach außen nicht stören, besonders ab 22 Uhr, freitags und samstags ab 23 Uhr. Erheblich störende öffentliche Darbietungen im Freien oder im Zelt brauchen eine Genehmigung der Ortspolizeibehörde.',
          tr: 'Kapalı mekândaki müzik dışarıyı rahatsız etmemeli; özellikle 22.00’den, cuma ve cumartesi 23.00’ten sonra. Açık havada ya da çadırda ciddi rahatsızlık verebilecek halka açık gösteriler belediye izni gerektirir.',
          en: 'Music from indoor rooms must not disturb outside, especially after 10 pm, and after 11 pm on Fridays and Saturdays. Public performances outdoors or in tents that may seriously disturb need a permit from the city.',
        },
        source: {
          label: 'Polizeiverordnung Pforzheim',
          url: 'https://www.pforzheim.de/fileadmin/user_upload/hauptamt/stadtrecht/1_SICHORD/1-7_.pdf',
        },
      },
      {
        title: {
          de: 'Altes Kurhotel an der Würm',
          tr: 'Würm kıyısında Altes Kurhotel',
          en: 'Altes Kurhotel in Würmtalstraße',
        },
        text: {
          de: 'Laut eigener Angabe fasst der Große Saal mit Terrasse bis zu 150 Gäste, der Gewölbekeller dient als Tanzraum oder Bar. Auch eine Trauung im Freien ist möglich. Eine Endzeit nennt die Seite nicht.',
          tr: 'Kendi sitesine göre teraslı büyük salon 150 kişiye kadar alıyor, tonozlu mahzen dans ya da bar için kullanılıyor. Açık havada tören de mümkün. Sitede bitiş saati yazmıyor.',
          en: 'According to its own site the main hall with terrace takes up to 150 guests and the vaulted cellar serves as dance room or bar. An outdoor ceremony is possible. No finishing time is stated.',
        },
        source: { label: 'Altes Kurhotel', url: 'https://alteskurhotel.de/hochzeitslocation' },
      },
    ],
    metaDescription: {
      de: 'DJ für Ihre Hochzeit in Pforzheim, deutsch oder türkisch. Gut zu wissen: Trautermine 2027 sind bisher nur freitags datiert. Jetzt anfragen.',
      tr: 'Pforzheim düğün DJ’i: Alman ya da Türk düğünü. 2027 için nikâh sayfasında şimdilik yalnızca cuma tarihleri var.',
      en: 'DJ for your wedding in Pforzheim, German or Turkish. Good to know: the registry office lists only Friday dates for 2027 so far.',
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'karlsruhe',
    name: 'Karlsruhe',
    region: 'Baden-Württemberg',
    distanceKm: 62,
    population: 309964,
    priority: 1,
    turkishCommunity: true,
    nearby: ['pforzheim', 'baden-baden', 'mannheim', 'boeblingen'],
    travel: {
      included: false,
      note: {
        de: 'Karlsruhe liegt außerhalb des 50-km-Radius mit inklusiver Anfahrt: rund 62 km Luftlinie, rund 90 km Straße. Die Anfahrt wird im schriftlichen Angebot einzeln ausgewiesen.',
        tr: 'Karlsruhe, yolun dahil olduğu 50 km’lik alanın dışında: kuş uçuşu yaklaşık 62, karayoluyla yaklaşık 90 km. Yol, yazılı teklifte ayrıca gösterilir.',
        en: 'Karlsruhe is outside the 50 km radius with travel included: about 62 km in a straight line, 90 km by road. Travel is shown separately in the written quote.',
      },
    },
    venues: [
      {
        name: 'Festsaal Karlsburg Durlach',
        kind: 'saal',
        note: {
          de: 'Städtischer Festsaal in der früheren Schlosskapelle der Karlsburg in Durlach, laut Stadt ohne Sperrstunde.',
          tr: 'Durlach’taki Karlsburg’un eski saray şapelinde belediyeye ait salon; belediyeye göre kapanış saati yok.',
          en: 'A municipal hall in the former palace chapel of the Karlsburg in Durlach; no closing time, according to the city.',
        },
      },
    ],
    intro: {
      de: 'Als DJ und Moderator für Ihre Hochzeit in Karlsruhe ist DJ Veys buchbar, für deutsche, türkische und deutsch-türkische Feiern. Auf Wunsch spielt er live Saz oder Gitarre. Ab Obertürkheim sind es rund 90 Straßenkilometer, ohne Verkehr etwa 71 Minuten. Die Anfahrt steht einzeln im Angebot.',
      tr: 'Karlsruhe’deki Alman, Türk ya da Alman-Türk düğününüz için DJ Veys’i DJ ve sunucu olarak ayarlayabilirsiniz. İsterseniz canlı saz ya da gitar da çalar. Obertürkheim’dan yol yaklaşık 90 km, trafik yoksa 71 dakika kadar. Yol teklifte ayrıca yazılır.',
      en: 'You can book DJ Veys as DJ and host for your wedding in Karlsruhe, whether German, Turkish or German-Turkish. He can play saz or guitar live on request. It is about 90 km by road from Obertürkheim, roughly 71 minutes without traffic. Travel is itemised in the quote.',
    },
    angle: {
      de: 'Wer im Markgräflichen Palais heiratet, sollte die Hausordnung kennen. Seit Oktober 2026 ist Musik in Fluren, vor dem Gebäude und im Garten nicht erlaubt. Ein Ständchen nach dem Ja-Wort braucht also einen anderen Ort. Legen Sie die Musik deshalb in die Location, wo nach der Trauung gefeiert wird.',
      tr: 'Markgräfliches Palais’te nikâh kıyacaksanız bina kurallarını bilin. Ekim 2026’dan beri koridorlarda, bina önünde ve bahçede müzik yasak. Nikâh çıkışında çalgı için başka bir yer gerekir. Müziği, nikâhtan sonra kutlayacağınız mekâna bırakın.',
      en: 'If you marry at the Markgräfliches Palais, know the house rules. Since October 2026 music is not allowed in corridors, outside the building or in the garden. A serenade after your vows needs another place. Keep the music for the venue where you celebrate afterwards.',
    },
    faq: [
      {
        question: {
          de: 'Was kostet die Anfahrt nach Karlsruhe?',
          tr: 'Karlsruhe’ye yol ücreti ne kadar?',
          en: 'What does travel to Karlsruhe cost?',
        },
        answer: {
          de: 'Sie kommt zum Paket dazu, weil die Anfahrt nur im 50-km-Umkreis enthalten ist. Karlsruhe liegt rund 62 km Luftlinie und rund 90 Straßenkilometer entfernt. Der genaue Betrag steht im schriftlichen Angebot, bevor Sie sich festlegen.',
          tr: 'Paketin üzerine eklenir, çünkü yol yalnızca 50 km’lik alanda dahil. Karlsruhe kuş uçuşu yaklaşık 62, karayoluyla yaklaşık 90 km uzakta. Kesin tutar, karar vermeden önce yazılı teklifte yer alır.',
          en: 'It is added to the package, since travel is only included within 50 km. Karlsruhe is about 62 km in a straight line and 90 km by road. The exact figure is in the written quote before you commit.',
        },
      },
      {
        question: {
          de: 'Bis wann darf in Durlach gefeiert werden?',
          tr: 'Durlach’ta kaça kadar kutlanabilir?',
          en: 'How late can we celebrate in Durlach?',
        },
        answer: {
          de: 'Die Festhalle Durlach wird unter anderem für Hochzeiten vermietet und darf höchstens bis 1 Uhr genutzt werden. Für den Festsaal der Karlsburg nennt die Stadt keine Sperrstunde. In Wohngebieten müssen Säle ab 22 Uhr Fenster und Türen schließen, wenn Musik nach außen dringt.',
          tr: 'Durlach Festhalle düğün için de kiralanıyor ve en geç saat 01.00’e kadar kullanılabiliyor. Karlsburg’daki salon için belediye kapanış saati belirtmiyor. Konut bölgelerinde, müzik dışarı taşıyorsa salonlar 22.00’den itibaren kapı ve pencereleri kapatmalı.',
          en: 'Festhalle Durlach is hired out for weddings, among other events, and may be used until 1 am at the latest. For the hall in the Karlsburg the city sets no closing time. In residential areas halls must close windows and doors from 10 pm if music carries outside.',
        },
      },
      {
        question: {
          de: 'Geht eine rein deutsche Hochzeit mit Ihnen genauso?',
          tr: 'Tamamen Alman usulü bir düğün de yapıyor musunuz?',
          en: 'Do you also do a purely German wedding?',
        },
        answer: {
          de: 'Ja. Deutsche und internationale Charts, Eröffnungstanz und Moderation auf Deutsch. Halay gibt es nur, wenn Sie ihn möchten. Ihre Wunsch- und Tabu-Lieder besprechen wir vorab, damit der Abend nach Ihnen klingt.',
          tr: 'Evet. Almanca ve uluslararası listeler, ilk dans ve Almanca sunuculuk. Halay yalnızca isterseniz olur. İstek ve yasaklı şarkı listenizi önceden konuşuruz.',
          en: 'Yes. German and international chart music, the first dance and hosting in German. Halay only happens if you want it. We go through your must-play and do-not-play songs beforehand.',
        },
      },
    ],
    local: [
      {
        title: { de: 'Hausordnung im Palais', tr: 'Palais’in bina kuralları', en: 'House rules at the Palais' },
        text: {
          de: 'Im Markgräflichen Palais sind Reis, Konfetti, Blumen und Porzellanscherben innen wie außen verboten. Musik ist in Fluren, vor dem Gebäude und im Garten untersagt, im Trauraum nur nach Absprache erlaubt.',
          tr: 'Markgräfliches Palais’te içeride ve dışarıda pirinç, konfeti, çiçek serpmek ve porselen kırmak yasak. Koridorlarda, bina önünde ve bahçede müzik yok; nikâh salonunda yalnızca önceden anlaşarak.',
          en: 'At the Markgräfliches Palais rice, confetti, flowers and china smashing are banned inside and out. Music is not allowed in corridors, outside the building or in the garden, and in the ceremony room only by arrangement.',
        },
        source: {
          label: 'Hausordnung Palais',
          url: 'https://web1.karlsruhe.de/service/Formulare/ordnungsamt/Hausordnung_Markgr%C3%A4fliches_Palais.pdf',
        },
      },
      {
        title: { de: 'Trauräume im Palais', tr: 'Palais’teki nikâh salonları', en: 'Ceremony rooms at the Palais' },
        text: {
          de: 'Der Karl-Friedrich-Saal fasst je nach Variante 44 oder 84 Personen. Daneben gibt es das kleinere Karoline-Luise-Zimmer. Weitere Trauorte sind unter anderem der Torbogensaal und das Fasanenschlösschen.',
          tr: 'Karl-Friedrich-Saal, düzenine göre 44 ya da 84 kişi alıyor. Daha küçük bir Karoline-Luise-Zimmer da var. Torbogensaal ve Fasanenschlösschen de nikâh yerleri arasında.',
          en: 'The Karl-Friedrich-Saal takes 44 or 84 people depending on the variant. There is also the smaller Karoline-Luise-Zimmer. Further venues include the Torbogensaal and the Fasanenschlösschen.',
        },
        source: { label: 'Traukalender Karlsruhe', url: 'https://traukalender.karlsruhe.de/' },
      },
      {
        title: {
          de: 'Durlach: Festhalle bis 1, Karlsburg länger',
          tr: 'Durlach: Festhalle 01.00, Karlsburg daha geç',
          en: 'Durlach: Festhalle to 1 am, Karlsburg later',
        },
        text: {
          de: 'Die Stadt vermietet die Festhalle Durlach unter anderem für Hochzeiten, nutzbar bis höchstens 1 Uhr. Für den Festsaal der Karlsburg gibt es laut Stadt keine Sperrstunde. Planen Sie letzte Runde, Abbau und Heimfahrt danach.',
          tr: 'Belediye Durlach Festhalle’yi düğün için de kiralıyor; kullanım en geç 01.00’de bitiyor. Karlsburg’daki salonda ise belediyeye göre kapanış saati yok. Son dansı, toplanmayı ve dönüşü buna göre planlayın.',
          en: 'The city hires out Festhalle Durlach for weddings among other events, usable until 1 am at the latest. The hall in the Karlsburg has no closing time, according to the city. Plan the last dance, pack-down and lifts home around that.',
        },
        source: {
          label: 'Stadtamt Durlach',
          url: 'https://www.karlsruhe.de/stadt-rathaus/stadtteile-ortsverwaltungen/stadtamt-durlach/vermietung-in-durlach',
        },
      },
      {
        title: {
          de: 'Fenster zu ab 22 Uhr',
          tr: '22.00’den sonra pencereler kapalı',
          en: 'Windows shut from 10 pm',
        },
        text: {
          de: 'Nachtruhe gilt von 22 bis 6 Uhr, auch in Gärten und Höfen. Gaststätten und Versammlungsräume in Wohngebieten müssen ab 22 Uhr Fenster und Türen schließen, wenn Musik nach außen dringt.',
          tr: 'Gece sessizliği 22.00–06.00 arasıdır, bahçe ve avlularda da geçerli. Konut bölgelerindeki restoran ve salonlar, müzik dışarı taşıyorsa 22.00’den itibaren kapı ve pencereleri kapatmalı.',
          en: 'Night rest runs from 10 pm to 6 am, gardens and yards included. Restaurants and function rooms in residential areas must close windows and doors from 10 pm if music carries outside.',
        },
        source: {
          label: 'Polizeiverordnung Karlsruhe',
          url: 'https://www.karlsruhe.de/fileadmin/user_upload/01_Stadt_Rathaus/013_Verwaltung_und_Stadtpolitik/Stadtrecht/1_OEffentliche_Sicherheit_und_Ordnung/1-1_Strassenpolizeiverordnung.pdf',
        },
      },
    ],
    metaDescription: {
      de: 'DJ für Ihre Hochzeit in Karlsruhe. Wichtig im Markgräflichen Palais: keine Musik in Fluren und Garten. Deutsch, türkisch oder gemischt.',
      tr: 'Karlsruhe düğün DJ’i. Markgräfliches Palais’te koridorda ve bahçede müzik yasak. Alman, Türk ya da karma düğünler.',
      en: 'DJ for your Karlsruhe wedding. Note that the Markgräfliches Palais bans music in corridors and garden. German, Turkish or mixed.',
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'mannheim',
    name: 'Mannheim',
    region: 'Baden-Württemberg',
    distanceKm: 95,
    population: 316877,
    priority: 1,
    turkishCommunity: true,
    nearby: ['heidelberg', 'karlsruhe', 'pforzheim'],
    travel: {
      included: false,
      note: {
        de: 'Mannheim liegt außerhalb des 50-km-Radius mit inklusiver Anfahrt: rund 95 km Luftlinie, rund 138 km Straße. Die Anfahrt wird im schriftlichen Angebot einzeln ausgewiesen.',
        tr: 'Mannheim, yolun dahil olduğu 50 km’lik alanın dışında: kuş uçuşu yaklaşık 95, karayoluyla yaklaşık 138 km. Yol, yazılı teklifte ayrıca gösterilir.',
        en: 'Mannheim is outside the 50 km radius with travel included: about 95 km in a straight line, 138 km by road. Travel is shown separately in the written quote.',
      },
    },
    venues: [
      {
        name: 'Eventcenter Mannheim',
        kind: 'saal',
        note: {
          de: 'Eventlocation in der Industriestraße. Kapazität und Eignung für Hochzeiten bitte direkt erfragen.',
          tr: 'Industriestraße’de etkinlik mekânı. Kapasiteyi ve düğüne uygunluğunu doğrudan sorun.',
          en: 'An event venue on Industriestraße. Please ask them directly about capacity and weddings.',
        },
      },
      {
        name: 'Congress Center Rosengarten (m:con)',
        kind: 'location',
        note: {
          de: 'Kongresszentrum mit großen Sälen, der Musensaal laut eigener Angabe bis 450 beim Bankett.',
          tr: 'Büyük salonları olan kongre merkezi; Musensaal kendi sitesine göre yemekli düzende 450 kişiye kadar.',
          en: 'A congress centre with large halls; according to its own site the Musensaal seats up to 450 for a banquet.',
        },
      },
    ],
    intro: {
      de: 'DJ Veys kommt als Hochzeits-DJ nach Mannheim: für türkische, deutsche und deutsch-türkische Feiern, mit Moderation und auf Wunsch Live-Musik. Die Strecke ab Obertürkheim beträgt rund 138 Straßenkilometer, ohne Verkehr etwa 98 Minuten. Fahrt und gegebenenfalls Übernachtung stehen einzeln im Angebot.',
      tr: 'DJ Veys, Mannheim’daki Türk, Alman ve Alman-Türk düğünlerine DJ olarak gelir; sunuculuk yapar, isterseniz canlı müzik de ekler. Obertürkheim’dan yol yaklaşık 138 km, trafik yoksa 98 dakika kadar. Yol ve gerekirse konaklama teklifte ayrı ayrı yazılır.',
      en: 'DJ Veys travels to Mannheim as a wedding DJ for Turkish, German and German-Turkish celebrations, hosting and adding live music on request. It is about 138 km by road from Obertürkheim, roughly 98 minutes without traffic. Travel and any overnight stay are listed separately in your quote.',
    },
    angle: {
      de: 'In Mannheim nimmt das Standesamt Termine erst ab sechs Monaten vorher an. Wer 2027 oder später feiert, bucht Saal und DJ deshalb oft, bevor der Trautermin feststeht. Halten Sie den Ablauf am Feiertag so, dass er auch ohne Trauung am selben Tag funktioniert. Die Trauung kann an einem anderen Tag liegen.',
      tr: 'Mannheim’da nikâh dairesi randevuyu en erken altı ay öncesinden veriyor. Bu yüzden salon ve DJ, nikâh tarihi belli olmadan ayarlanabiliyor. Düğün gününün akışını, nikâh başka bir güne düşse de yürüyecek şekilde kurun. Nikâhı ayrı bir gün kıymak da mümkün.',
      en: 'Mannheim’s registry office only takes bookings from six months ahead. That can mean reserving hall and DJ before your ceremony date is set. Plan the party day so that it works even without a civil ceremony on the same date. The ceremony can fall on another day.',
    },
    faq: [
      {
        question: {
          de: 'Was kostet die Anfahrt nach Mannheim?',
          tr: 'Mannheim için yol ücreti ne kadar?',
          en: 'What does travel to Mannheim cost?',
        },
        answer: {
          de: 'Die Anfahrt wird zusätzlich berechnet, denn sie ist nur im 50-km-Umkreis enthalten. Mannheim liegt rund 95 km Luftlinie und rund 138 Straßenkilometer entfernt. Bei spätem Ende kommt eine Übernachtung dazu. Beides steht vorab im Angebot.',
          tr: 'Yol ayrıca hesaplanır, çünkü yalnızca 50 km’lik alanda fiyata dahil. Mannheim kuş uçuşu yaklaşık 95, karayoluyla yaklaşık 138 km uzakta. Gece geç biterse konaklama da eklenir. İkisi de önceden teklifte yazar.',
          en: 'Travel is charged in addition, as it is only included within 50 km. Mannheim is about 95 km in a straight line and 138 km by road. A late finish can add an overnight stay. Both appear in the quote beforehand.',
        },
      },
      {
        question: {
          de: 'Wie laut darf eine Hochzeit in Mannheim nachts sein?',
          tr: 'Mannheim’da gece düğün ne kadar sesli olabilir?',
          en: 'How loud may a Mannheim wedding be at night?',
        },
        answer: {
          de: 'Musizieren und Feiern dürfen auch in Gebäuden, Gärten und Höfen niemanden erheblich belästigen, besonders zwischen 22 und 6 Uhr. Die Polizeiverordnung sieht Bußgelder vor. Klären Sie bei Ihrer Location, welche Endzeit und welche Fensterregel dort gelten.',
          tr: 'Binada, bahçede ya da avluda müzik ve kutlama kimseyi ciddi biçimde rahatsız etmemeli, özellikle 22.00 ile 06.00 arasında. Yönetmelik para cezası öngörüyor. Mekânınızın bitiş saatini ve pencere kuralını sorun.',
          en: 'Making music and celebrating must not seriously disturb anyone, even in buildings, gardens and yards, especially between 10 pm and 6 am. The bylaw provides for fines. Ask your venue about its finishing time and window rules.',
        },
      },
      {
        question: {
          de: 'Spielen Sie auch eine rein türkische Hochzeit mit Gelin Çıkarma?',
          tr: 'Gelin alması olan, tamamen Türk bir düğün de yapıyor musunuz?',
          en: 'Do you play a fully Turkish wedding with gelin çıkarma?',
        },
        answer: {
          de: 'Ja. Auf Wunsch mit Davul und Zurna zur Gelin Çıkarma, danach Halay, Roman Havası, Arabesk und türkischer Pop. Die Moderation kann ganz auf Türkisch laufen. Bei dieser Entfernung planen wir die Uhrzeit der Abholung früh.',
          tr: 'Evet. İsterseniz gelin almada davul zurna, sonrasında halay, Roman havası, arabesk ve Türkçe pop. Sunuculuk tamamen Türkçe de olabilir. Mesafe uzun olduğu için gelin alma saatini erkenden planlarız.',
          en: 'Yes. Davul and zurna for the gelin çıkarma on request, then halay, Roman havası, arabesk and Turkish pop. Hosting can run entirely in Turkish. Given the distance, we fix the pick-up time early.',
        },
      },
    ],
    local: [
      {
        title: { de: 'Trauorte in Mannheim', tr: 'Mannheim’da nikâh yerleri', en: 'Ceremony rooms in Mannheim' },
        text: {
          de: 'Getraut wird unter anderem im Alten Rathaus F1, im Chinesischen Teehaus im Luisenpark, im Rittersaal des Schlosses, im MARCHIVUM und in der Lanzkapelle. Termine gibt es erst ab sechs Monaten im Voraus.',
          tr: 'Nikâh, başka yerlerin yanında F1’deki Altes Rathaus’ta, Luisenpark’taki Çin Çay Evi’nde, sarayın Rittersaal’ında, MARCHIVUM’da ve Lanzkapelle’de kıyılıyor. Randevu en erken altı ay öncesinden alınıyor.',
          en: 'Ceremonies take place, among other places, in the Altes Rathaus at F1, the Chinese teahouse in Luisenpark, the palace Rittersaal, the MARCHIVUM and the Lanzkapelle. Dates open six months ahead.',
        },
        source: {
          label: 'Stadt Mannheim',
          url: 'https://www.mannheim.de/de/service-bieten/buergerdienste/ehe-geburt-sterbefall/eheschliessung/standesamtliche-trauung',
        },
      },
      {
        title: { de: 'Gartensaal im Barockschloss', tr: 'Barok sarayda Gartensaal', en: 'Gartensaal in the palace' },
        text: {
          de: 'Der Gartensaal fasst laut eigener Angabe 200 Gäste beim Bankett und bis zu 400 stehend. Regeln zur Musik nennt die Seite nicht. Fragen Sie nach Endzeit, Anlieferung und Lautstärke, bevor Sie unterschreiben.',
          tr: 'Gartensaal, kendi sitesine göre yemekli düzende 200, ayakta 400 kişiye kadar alıyor. Sayfada müzik kuralı yazmıyor. İmzadan önce bitiş saatini, yükleme girişini ve ses sınırını sorun.',
          en: 'According to its own site the Gartensaal seats 200 for a banquet and holds up to 400 standing. The page gives no music rules. Ask about finishing time, load-in and volume before you sign.',
        },
        source: {
          label: 'Barockschloss Mannheim',
          url: 'https://www.schloss-mannheim.de/tagen-feiern/privatkunden/heiraten-im-barockschloss-mannheim',
        },
      },
      {
        title: {
          de: 'Musensaal im Rosengarten',
          tr: 'Rosengarten’da Musensaal',
          en: 'Musensaal at the Rosengarten',
        },
        text: {
          de: 'Der Musensaal fasst laut eigener Angabe bis zu 450 Gäste beim Bankett. Private Feiern erwähnt die Seite nicht. Fragen Sie deshalb zuerst, ob eine Hochzeit angenommen wird.',
          tr: 'Musensaal, kendi sitesine göre yemekli düzende 450 kişiye kadar alıyor. Sayfada özel kutlamalardan söz edilmiyor. Önce düğün kabul edip etmediklerini sorun.',
          en: 'According to its own site the Musensaal seats up to 450 for a banquet. The page does not mention private parties, so ask first whether they take weddings.',
        },
        source: {
          label: 'Congress Center Rosengarten',
          url: 'https://www.mcon-mannheim.de/en/locations/congress-center-rosengarten/musensaal',
        },
      },
      {
        title: {
          de: 'Regel für Feiern und Musik',
          tr: 'Kutlama ve müzik kuralı',
          en: 'The rule on parties and music',
        },
        text: {
          de: 'Paragraf 11 der Polizeiverordnung erlaubt Musizieren und Feiern nur ohne erhebliche Belästigung, besonders von 22 bis 6 Uhr. Das gilt auch in Gärten und Höfen. Bußgelder reichen von 5 bis 5.000 Euro.',
          tr: 'Güvenlik yönetmeliğinin 11. maddesine göre müzik ve kutlama, ciddi rahatsızlık vermeden yapılabilir; özellikle 22.00–06.00 arasında. Bahçe ve avlular da buna dahil. Para cezası 5 ile 5.000 euro arasında.',
          en: 'Section 11 of the bylaw permits music and parties only without considerable disturbance, especially from 10 pm to 6 am. Gardens and yards are covered. Fines range from 5 to 5,000 euros.',
        },
        source: {
          label: 'Polizeiverordnung Mannheim',
          url: 'https://www.mannheim.de/sites/default/files/2022-07/s03-01_0.pdf',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ für Mannheim, türkisch, deutsch oder gemischt. Trautermine vergibt das Standesamt erst sechs Monate vorher. Jetzt anfragen.',
      tr: 'Mannheim düğün DJ’i: Türk, Alman ya da karma. Nikâh dairesi randevuyu altı ay öncesinden veriyor; planı buna göre kurun.',
      en: 'Wedding DJ for Mannheim, Turkish, German or mixed. The registry office only releases dates six months ahead. Enquire now.',
    },
    updatedAt: '2026-12-31',
  },
  {
    /** Tier 2 — siehe „Batch August 2026" im Dateikopf. */
    slug: 'tuebingen',
    name: 'Tübingen',
    region: 'Baden-Württemberg',
    distanceKm: 30,
    population: 93615,
    priority: 1,
    turkishCommunity: false,
    nearby: ['reutlingen', 'boeblingen', 'esslingen', 'villingen-schwenningen'],
    travel: { included: true },
    // TODO(kunde): keine Hochzeitslocation im Recherche-Pass verifiziert —
    // siehe docs/SEO-CITY-STRATEGY.md. Lieber leer als erfunden.
    venues: [],
    intro: {
      de: 'Tübingen ist und bleibt eine Universitätsstadt. Dazu kommt die Kulisse, für die Tübingen bekannt ist – der Neckar mit seinen Stocherkähnen, dahinter die Fachwerkgiebel und schmalen Gassen der Altstadt. DJ Veys ist hier für deutsche, türkische und gemischte Hochzeiten buchbar, mit DJ-Set und Moderation.',
      en: 'Tübingen is and remains a university town. Then there is the setting the town is known for – the Neckar with its Stocherkahn punts, and behind it the half-timbered gables and narrow lanes of the old town. You can book DJ Veys here for German, Turkish and mixed weddings, with DJ set and hosting.',
      tr: 'Tübingen bir üniversite şehri ve öyle kalıyor. Bir de şehrin bilinen manzarası var – Neckar ve üzerindeki Stocherkahn kayıkları, arkasında eski şehrin ahşap kirişli cepheleri ve dar sokakları. DJ Veys burada Alman, Türk ve karma düğünler için DJ seti ve sunuculukla ayarlanabilir.',
    },
    angle: {
      de: '30 Kilometer heißt: Anfahrt inklusive, ohne Aufschlag. Der eigentliche Knackpunkt in Tübingen ist ohnehin nicht die Strecke, sondern die letzten hundert Meter – Zufahrt zum Entladen in der Altstadt, Kabelwege über altes Pflaster, mögliche Treppen statt Aufzug, dazu die Sperrzeiten. Das wird vorher geklärt, nicht am Hochzeitstag. Bei internationaler Gästeliste zählt im Ablauf, dass auch Gäste ohne Deutschkenntnisse jederzeit wissen, was als Nächstes passiert.',
      en: '30 kilometres means travel is included, no surcharge. The real bottleneck in Tübingen is not the drive anyway – it is the last hundred metres: unloading access in the old town, cable runs over old paving, possible stairs instead of a lift, plus quiet hours. That gets settled beforehand, not on the wedding day. With an international guest list, the running order has to keep guests with no German knowing what comes next.',
      tr: '30 kilometre, ulaşımın dahil olması demek – ek ücret yok. Tübingen’de asıl mesele zaten yol değil, son yüz metre: eski şehirde yükleme için araç girişi, eski taş döşeme üzerinden kablo geçişleri, asansör yerine merdiven ihtimali, bir de sessizlik saatleri. Bunlar düğün günü değil, öncesinde netleşir. Davetli listesi uluslararasıysa programda şu belirleyici olur: Almanca bilmeyen davetliler de sıradaki adımın ne olduğunu her an bilsin.',
    },
    faq: [
      {
        question: {
          de: 'Wir möchten zwischendurch für Fotos mit dem Stocherkahn auf den Neckar. Was passiert in der Zwischenzeit auf der Feier?',
          en: 'We want to slip away to the Neckar for Stocherkahn photos. What happens at the party while we are gone?',
          tr: 'Arada Neckar’da Stocherkahn ile fotoğraf çektirmek istiyoruz. Biz yokken kutlamada ne oluyor?',
        },
        answer: {
          de: 'Diese Lücke wird eingeplant, nicht überbrückt. Der Zeitpunkt kommt dorthin in den Ablauf, wo er am wenigsten kostet — meist nach dem Essen, wenn die Gäste ohnehin in Bewegung sind. Musik und Ansagen laufen so weiter, dass die Stimmung nicht abreißt, und Ihre Rückkehr in den Saal wird als eigener Moment gesetzt statt nebenbei zu passieren.',
          en: 'That gap gets planned in, not papered over. It goes into the running order where it costs least — usually after the meal, when guests are up and moving anyway. Music and announcements carry the room while you are away, and your return to the hall is set up as a moment of its own rather than happening in passing.',
          tr: 'Bu boşluk sonradan doldurulmaz, baştan programa yazılır. En az zarar verdiği ana yerleştirilir — genelde yemekten sonra, davetliler zaten hareket hâlindeyken. Siz yokken müzik ve anonslar salondaki havayı düşürmeyecek şekilde devam eder, salona dönüşünüz ise araya sıkışmak yerine ayrı bir an olarak planlanır.',
        },
      },
      {
        question: {
          de: 'Ein Teil unserer Gäste spricht kein Deutsch, viele reisen aus dem Ausland an. Wie läuft dann die Moderation?',
          en: 'Some of our guests speak no German and many travel in from abroad. How does the hosting work then?',
          tr: 'Davetlilerimizin bir kısmı Almanca bilmiyor, birçoğu yurt dışından geliyor. Sunum nasıl yapılıyor?',
        },
        answer: {
          de: 'Die wichtigen Ansagen laufen in der Sprache, die Ihre Gäste tatsächlich verstehen — meist Deutsch plus Englisch. Was wann angesagt wird, legen wir im Vorgespräch anhand Ihrer Gästeliste fest, damit niemand raten muss, wann Einzug, Essen oder Tanz beginnt.',
          en: 'The announcements that matter run in the language your guests actually understand — usually German plus English. What is announced and when is set during the planning call, based on your guest list, so nobody has to guess when the entrance, the meal or the dancing begins.',
          tr: 'Önemli anonslar davetlilerinizin gerçekten anladığı dilde yapılır — genelde Almanca ve İngilizce. Neyin ne zaman anons edileceği, ön görüşmede davetli listenize göre belirlenir; böylece çiftin salona girişini, yemeği ya da dansın başlangıcını kimse tahmin etmek zorunda kalmaz.',
        },
      },
      {
        question: {
          de: 'Wird die Fahrt nach Tübingen separat berechnet?',
          en: 'Is the drive to Tübingen billed separately?',
          tr: 'Tübingen’e ulaşım ayrıca faturalandırılıyor mu?',
        },
        answer: {
          de: 'Nein. Mit rund 30 Kilometern Luftlinie ab Stuttgart liegt Tübingen deutlich innerhalb der 50-km-Zone, in der die Anfahrt zum Paketpreis gehört. Im Angebot taucht dafür keine eigene Position auf.',
          en: 'No. At roughly 30 kilometres from Stuttgart as the crow flies, Tübingen sits comfortably inside the 50 km zone where travel belongs to the package price. No separate line appears for it in the quote.',
          tr: 'Hayır. Stuttgart’tan yaklaşık 30 kilometre kuş uçuşu mesafedeki Tübingen, ulaşımın paket fiyatına dahil olduğu 50 km’lik bölgenin rahatlıkla içinde. Teklifte bunun için ayrı bir kalem yer almaz.',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Tübingen. Altstadt mit Pflaster, Treppen und enger Zufahrt wird vorab geklärt. Deutsch, Türkisch, Englisch. Jetzt anfragen.',
      tr: 'Tübingen düğün DJ’i. Eski şehirde araç girişi, merdiven ve kablo yolu önceden netleşir. Almanca, Türkçe, İngilizce.',
      en: 'Wedding DJ in Tübingen. Old-town access, stairs and cable runs are settled in advance. German, Turkish and English. Enquire now.',
    },
    updatedAt: '2026-12-31',
  },
  {
    /** Tier 2 — siehe „Batch August 2026" im Dateikopf. */
    slug: 'goeppingen',
    name: 'Göppingen',
    region: 'Baden-Württemberg',
    distanceKm: 35,
    population: 58905,
    priority: 1,
    turkishCommunity: false,
    nearby: ['esslingen', 'schwaebisch-gmuend', 'ulm', 'reutlingen'],
    travel: { included: true },
    // TODO(kunde): keine Hochzeitslocation im Recherche-Pass verifiziert —
    // siehe docs/SEO-CITY-STRATEGY.md. Lieber leer als erfunden.
    venues: [],
    intro: {
      de: 'Göppingen liegt im Filstal, rund 35 Kilometer von Stuttgart entfernt – eine Stadt an der Fils, hinter der unmittelbar die Vorberge der Schwäbischen Alb ansteigen. Mit knapp 59.000 Einwohnern ist Göppingen groß genug für Feiern mitten in der Stadt und klein genug, dass die freie Landschaft in wenigen Minuten erreicht ist. Wer die Trauung am Albrand und die Feier in der Stadt plant, hat zwei Orte an einem Tag.',
      en: 'Göppingen sits in the Fils valley, around 35 kilometres from Stuttgart – a town on the river Fils, with the foothills of the Swabian Alb rising immediately behind it. With just under 59,000 inhabitants, Göppingen is big enough for celebrations in the middle of town and small enough that open countryside is a few minutes away. If you plan the ceremony on the Alb rim and the party in town, you have two places in one day.',
      tr: 'Göppingen, Stuttgart’a yaklaşık 35 kilometre uzaklıkta, Fils vadisinde (Filstal) yer alıyor – Fils kıyısında kurulmuş, hemen arkasında Schwäbische Alb’in ilk yamaçları yükselen bir şehir. 59.000’e yakın nüfusuyla Göppingen, şehrin tam ortasında kutlamalara yetecek kadar büyük, açık araziye birkaç dakikada ulaşılacak kadar da küçük. Nikâhı Alb yamacında, kutlamayı şehirde planlarsanız aynı günde iki mekânınız olur.',
    },
    angle: {
      de: 'Wer oben an der Alb traut und unten in der Stadt feiert, überbrückt mehr als ein paar Kilometer – nämlich den Höhenunterschied zwischen Albrand und Talsohle. Das heißt: zwei Aufbauten, Strom im Freien, der oft aus dem Generator kommt, und ein Zeitplan, in den Abbau, Fahrt und Soundcheck zwischen Sektempfang und erstem Tanz passen. Stuttgart liegt nur 35 Kilometer entfernt, der Aufbau kann also früh beginnen – durchgerechnet wird der Ablauf vorab.',
      en: 'Marrying up on the Alb and celebrating down in town covers more than a few kilometres — it crosses the height difference between the Alb rim and the valley floor. That means two setups, outdoor power often from a generator, and a schedule with room for teardown, drive and soundcheck between the reception drinks and the first dance. Stuttgart is only 35 kilometres away, so setup can start early and the sequence is planned in advance.',
      tr: 'Yukarıda Alb yamacında nikâh kıyıp aşağıda şehirde kutlama yapmak, birkaç kilometreden fazlası: Alb kenarı ile vadi tabanı arasındaki yükseklik farkı demek. Yani iki ayrı kurulum, çoğu zaman jeneratörden gelen açık hava elektriği ve söküm, yol ve ses kontrolünü kokteyl ile ilk dans arasına sığdıran bir zaman planı. Stuttgart yalnızca 35 kilometre uzakta olduğu için kuruluma erken başlanabilir ve bu akış önceden planlanır.',
    },
    faq: [
      {
        question: {
          de: 'Zählt die Fahrt zwischen der Trauung auf der Alb und der Feier in Göppingen extra?',
          en: 'Does the drive between an Alb ceremony and the celebration in Göppingen cost extra?',
          tr: 'Alb’deki nikâh ile Göppingen’deki kutlama arasındaki yol ayrıca ücretlendiriliyor mu?',
        },
        answer: {
          de: 'Nein. Göppingen liegt mit 35 Kilometern deutlich innerhalb der 50-km-Zone, in der die Anfahrt in den Paketen enthalten ist, und der kurze Weg zwischen Albrand und Stadt bleibt Teil desselben Tagesablaufs. Liegt der zweite Ort spürbar weiter draußen, wird das offen im schriftlichen Angebot ausgewiesen – vorher, nicht hinterher.',
          en: 'No. At 35 kilometres, Göppingen sits well inside the 50 km zone where travel is included in the packages, and the short hop between the Alb rim and the town stays part of the same day. If the second location is noticeably further out, that is itemised openly in the written quote — beforehand, not afterwards.',
          tr: 'Hayır. Göppingen 35 kilometreyle, ulaşımın paketlere dahil olduğu 50 km’lik bölgenin rahatlıkla içinde kalıyor; Alb kenarı ile şehir arasındaki kısa yol da aynı günün akışının parçası. İkinci mekân belirgin şekilde daha uzaktaysa, bu yazılı teklifte açıkça gösterilir – sonradan değil, önceden.',
        },
      },
      {
        question: {
          de: 'Muss die Musik pausieren, während zwischen Trauung und Feierort gewechselt wird?',
          en: 'Does the music have to stop while we move from the ceremony to the celebration?',
          tr: 'Nikâh alanından kutlama mekânına geçilirken müzik durmak zorunda mı?',
        },
        answer: {
          de: 'Nein, weil kein kompletter Umzug stattfindet. Im Vorgespräch wird festgelegt, was oben an der Trauung steht und was unten am Feierort – meist ein kleines, schnell aufgebautes Set für die Trauung und die volle Anlage, die unten schon vorher fertig steht. Zwischen beiden Orten liegt dann eine kurze Fahrt, kein Abbau der Hauptanlage.',
          en: 'No, because nothing is fully relocated. The planning call sets out what stands at the ceremony and what stands at the celebration — usually a small, quickly built set for the ceremony, with the full rig already in place in town beforehand. What is left between the two is a short drive, not a teardown of the main system.',
          tr: 'Hayır, çünkü tam bir taşınma yaşanmıyor. Ön görüşmede yukarıda nikâh alanında neyin, aşağıda kutlama mekânında neyin duracağı belirlenir – genellikle nikâh için hızlı kurulan küçük bir set, aşağıda ise önceden hazır duran tam sistem. Geriye iki mekân arasında yalnızca kısa bir yol kalır, ana sistemin sökülmesi değil.',
        },
      },
      {
        question: {
          de: 'Die Trauung soll oben im Freien stattfinden – was passiert bei Regen?',
          en: 'The ceremony is meant to be outdoors up on the hillside — what happens if it rains?',
          tr: 'Nikâh yukarıda açık havada planlanıyor – yağmur yağarsa ne olur?',
        },
        answer: {
          de: 'Die Alternative wird vorher festgelegt, nicht am Hochzeitsmorgen entschieden. Das Set für die Trauung bleibt bewusst kompakt: Es läuft über die Steckdose vor Ort oder einen Generator, ist schnell unter Dach gebracht und kann im Zweifel ganz entfallen, ohne dass die Anlage unten in der Stadt angerührt wird. Die Feier am Abend bleibt davon unberührt.',
          en: 'The alternative is agreed in advance, not decided on the morning. The ceremony set is deliberately compact: it runs off a socket on site or a generator, moves under cover quickly, and can be dropped altogether if need be, without anyone touching the rig down in town. The evening celebration stays unaffected either way.',
          tr: 'Alternatif önceden belirlenir, düğün sabahı karar verilmez. Nikâh için kurulan set bilinçli olarak kompakt tutulur: alandaki prizden ya da jeneratörden beslenir, hızla kapalı alana alınabilir ve gerekirse tamamen devre dışı bırakılır – aşağıda şehirdeki sisteme hiç dokunulmadan. Akşamki kutlama bundan etkilenmez.',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Göppingen. Trauung am Albrand, Feier in der Stadt: zwei Aufbauten, ein Zeitplan. Anfahrt enthalten. Termin anfragen.',
      tr: 'Göppingen düğün DJ’i. Alb yamacında nikâh, şehirde kutlama: iki kurulum, tek zaman planı. Yol fiyata dahil.',
      en: 'Wedding DJ in Göppingen. Ceremony on the Alb rim, party in town: two set-ups, one timetable. Travel included. Check your date.',
    },
    updatedAt: '2026-12-31',
  },
  {
    /** Tier 2 — siehe „Batch August 2026" im Dateikopf. */
    slug: 'schwaebisch-gmuend',
    name: 'Schwäbisch Gmünd',
    region: 'Baden-Württemberg',
    // Mit Zusatz 65 Zeichen (de) — Google kappt bei ~60: Kurzform, Keyword vorn.
    metaTitle: {
      de: 'Hochzeits-DJ Schwäbisch Gmünd – DJ & Moderator | DJ Veys',
      tr: "Düğün DJ'i Schwäbisch Gmünd – DJ & sunucu | DJ Veys",
      en: 'Wedding DJ Schwäbisch Gmünd – DJ & Host | DJ Veys',
    },
    distanceKm: 45,
    population: 64237,
    priority: 1,
    turkishCommunity: false,
    nearby: ['aalen', 'goeppingen', 'esslingen'],
    travel: { included: true },
    venues: [
      {
        name: 'Manufaktur B26',
        kind: 'location',
        note: {
          de: 'Bekannte Eventlocation in der Stadt, seit 2016 in Betrieb – gefeiert wird zwischen historischen Automobilen, in Bereichen namens Piazza und Boxengasse.',
          en: 'A well-known event location in the town, running since 2016 — celebrations take place among historic cars, in areas called Piazza and Boxengasse.',
          tr: 'Şehirde bilinen bir etkinlik mekânı, 2016’dan beri faaliyette – kutlamalar tarihi otomobillerin arasında, Piazza ve Boxengasse adlı bölümlerde yapılıyor.',
        },
      },
    ],
    intro: {
      de: 'Schwäbisch Gmünd liegt im Ostalbkreis, rund 45 Kilometer östlich von Stuttgart, und gilt als älteste Stauferstadt. Bekannt ist in Gmünd unter anderem die Manufaktur B26 – eine Eventfläche zwischen historischen Automobilen, mit Bereichen, die Piazza und Boxengasse heißen. Das ist kein klassischer Festsaal, was die Planung interessant macht.',
      en: 'Schwäbisch Gmünd sits in the Ostalbkreis, roughly 45 kilometres east of Stuttgart, and is considered the oldest of the Staufer towns. One of the known venues in Gmünd is Manufaktur B26 – an event space set among historic cars, with areas called Piazza and Boxengasse. It is not a conventional banquet hall, and that is exactly what makes the planning interesting.',
      tr: 'Schwäbisch Gmünd, Stuttgart’ın yaklaşık 45 kilometre doğusunda, Ostalbkreis’te yer alıyor ve en eski Staufer şehri sayılıyor. Şehirde bilinen mekânlardan biri Manufaktur B26 – tarihi otomobillerin arasına kurulmuş, Piazza ve Boxengasse adlı bölümleri olan bir etkinlik alanı. Klasik bir düğün salonu değil, planlamayı ilginç kılan da bu.',
    },
    angle: {
      de: 'Eine Feier zwischen Oldtimern ist licht- und tontechnisch eine eigene Aufgabe: harte Oberflächen statt Teppich und Vorhang, dazu Fahrzeuge, an die weder Stativ noch Kabel gehören. So ein Raum wird vorab abgegangen, nicht am Abend improvisiert. Die 45 Kilometer nach Gmünd liegen dabei klar innerhalb der anfahrtskostenfreien Zone.',
      en: 'A celebration among classic cars is a job of its own in light and sound: hard surfaces instead of carpet and curtain, plus vehicles that no stand or cable should go near. A room like that gets walked through beforehand rather than improvised on the night. The 45 kilometres to Gmünd sit comfortably inside the travel-included zone.',
      tr: 'Klasik otomobillerin arasında bir kutlama, ışık ve ses açısından başlı başına bir iş: halı ve perde yerine sert yüzeyler, üstelik hiçbir tripodun ve kablonun yaklaşmaması gereken araçlar. Böyle bir mekân akşam doğaçlama çözülmez, önceden adım adım gezilir. Gmünd’e olan 45 kilometre, ücretsiz ulaşım bölgesinin rahatlıkla içinde kalıyor.',
    },
    faq: [
      {
        question: {
          de: 'Schwäbisch Gmünd liegt schon im Ostalbkreis – fahren Sie dorthin ohne Aufpreis?',
          en: 'Schwäbisch Gmünd is already in the Ostalb district — do you cover it without a surcharge?',
          tr: 'Schwäbisch Gmünd artık Ostalb bölgesinde — oraya ek ücret olmadan geliyor musunuz?',
        },
        answer: {
          de: 'Ja. Mit rund 45 Kilometern von Stuttgart bleibt Gmünd innerhalb der anfahrtskostenfreien 50-Kilometer-Zone, auch wenn es schon Ostalb ist. Für die Anfahrt taucht im Angebot deshalb keine eigene Position auf.',
          en: 'Yes. At roughly 45 kilometres from Stuttgart, Gmünd stays inside the 50 km travel-included zone, Ostalb or not. No separate travel line appears on the quote.',
          tr: 'Evet. Stuttgart’a yaklaşık 45 kilometre uzaklıktaki Gmünd, Ostalb’da olsa da 50 kilometrelik ücretsiz ulaşım bölgesinin içinde kalıyor. Bu yüzden teklifte ulaşım için ayrı bir kalem çıkmıyor.',
        },
      },
      {
        question: {
          de: 'Kann man in einer Halle voller Oldtimer wirklich richtig feiern?',
          en: 'Can you really throw a proper party in a hall full of classic cars?',
          tr: 'Klasik otomobillerle dolu bir mekânda gerçekten doyasıya kutlama yapılabilir mi?',
        },
        answer: {
          de: 'Ja. Stellflächen, Kabelwege und die Abstände zu den Fahrzeugen legen wir vor dem Hochzeitstag gemeinsam mit der Location fest. Das Licht wird so gesetzt, dass es die Tanzfläche trägt und die Autos Kulisse bleiben, nicht Hindernis.',
          en: 'Yes. Floor space, cable runs and the clearances around the vehicles are settled with the venue before the day. Lighting is set so it carries the dance floor and the cars stay a backdrop rather than an obstacle.',
          tr: 'Evet. Kurulum alanları, kablo güzergâhları ve araçlara bırakılacak mesafeler, düğün gününden önce mekânla birlikte belirleniyor. Işık, dans pistini taşıyacak şekilde kurulur; otomobiller engel değil, dekor olarak kalır.',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Schwäbisch Gmünd, auch für Feiern zwischen Oldtimern in der Manufaktur B26: Licht und Ton nach Raum. Jetzt anfragen.',
      tr: 'Schwäbisch Gmünd düğün DJ’i. Manufaktur B26’daki klasik otomobiller arasında da ışık ve ses mekâna göre kurulur.',
      en: 'Wedding DJ in Schwäbisch Gmünd, including parties among classic cars at Manufaktur B26, with sound and light set for the room.',
    },
    updatedAt: '2026-12-31',
  },
  {
    /** Tier 2 — siehe „Batch August 2026" im Dateikopf. */
    slug: 'aalen',
    name: 'Aalen',
    region: 'Baden-Württemberg',
    distanceKm: 67,
    population: 67697,
    priority: 1,
    turkishCommunity: false,
    nearby: ['schwaebisch-gmuend', 'goeppingen', 'ulm'],
    travel: {
      included: false,
      note: {
        de: 'Aalen liegt mit rund 67 Kilometern außerhalb des anfahrtskostenfreien 50-km-Radius. Der Anfahrtsanteil wird im schriftlichen Angebot ausgewiesen, bevor unterschrieben wird – kein versteckter Aufschlag.',
        en: 'At roughly 67 kilometres, Aalen falls outside the 50 km travel-included radius. The travel amount is itemised in the written quote before anything is signed — no hidden surcharge.',
        tr: 'Yaklaşık 67 kilometreyle Aalen, ücretsiz ulaşımın geçerli olduğu 50 km’lik yarıçapın dışında kalıyor. Ulaşım tutarı, imza atılmadan önce yazılı teklifte ayrıca gösterilir — gizli ek ücret yok.',
      },
    },
    venues: [
      {
        name: 'Villa Stützel',
        kind: 'location',
        note: {
          de: 'Bekannte Veranstaltungsadresse in Aalen – hier zur Orientierung genannt, nicht als Partner-Location.',
          en: 'A well-known event address in Aalen — listed here for orientation, not as a partner venue.',
          tr: 'Aalen’de bilinen bir etkinlik adresi — burada yönlendirme amacıyla anılıyor, ortak mekân olarak değil.',
        },
      },
      {
        name: 'Freudenschmaus',
        kind: 'location',
        note: {
          de: 'Location mitten in Aalen, in der auch gefeiert wird – Kapazität und Auflagen klärt man am besten direkt dort.',
          en: 'A venue in the middle of Aalen that is also used for celebrations — capacity and house rules are best clarified directly with them.',
          tr: 'Aalen’in merkezinde kutlamalara da ev sahipliği yapan bir mekân — kapasite ve kurallar en iyisi doğrudan mekânla netleştirilir.',
        },
      },
      {
        name: 'Schloss Kapfenburg',
        kind: 'schloss',
        note: {
          de: 'Rund 15 Kilometer außerhalb von Aalen, nicht in der Stadt selbst: Rittersaal für bis zu 90, Fürstensaal für bis zu 120 Gäste.',
          en: 'About 15 kilometres outside Aalen rather than in the town itself: a Rittersaal for up to 90 guests and a Fürstensaal for up to 120.',
          tr: 'Şehrin kendisinde değil, Aalen’den yaklaşık 15 kilometre uzakta: 90 kişiye kadar Rittersaal ve 120 kişiye kadar Fürstensaal.',
        },
      },
    ],
    intro: {
      de: 'Aalen liegt im Ostalbkreis. DJ Veys legt hier bei deutschen, türkischen und deutsch-türkischen Hochzeiten auf. Veröffentlicht ist eine Hochzeit mit 70 Gästen vom 12. Dezember 2026. Für Hochzeiten fällt vor allem die Spannweite der Räume auf – von der Villa Stützel und dem Freudenschmaus mitten in der Stadt bis zu den Sälen von Schloss Kapfenburg, rund 15 Kilometer außerhalb.',
      en: 'Aalen is in the Ostalbkreis. DJ Veys plays German, Turkish and German-Turkish weddings here. A wedding with 70 guests on 12 December 2026 is published. For weddings, what stands out is the sheer range of room sizes – from Villa Stützel and the Freudenschmaus in the middle of town to the halls of Schloss Kapfenburg, some 15 kilometres outside it.',
      tr: 'Aalen, Ostalbkreis’te yer alıyor. DJ Veys burada Alman, Türk ve Alman-Türk düğünlerinde çalıyor; 12 Aralık 2026’daki 70 kişilik bir düğün yayımlandı. Düğünler açısından en dikkat çeken şey ise mekânların birbirinden çok farklı ölçeklerde olması – şehrin merkezindeki Villa Stützel ve Freudenschmaus’tan, yaklaşık 15 kilometre dışarıdaki Schloss Kapfenburg’un salonlarına kadar.',
    },
    angle: {
      de: 'Ein Saal auf der Kapfenburg und eine Feier mitten in der Stadt sind zwei völlig verschiedene akustische Aufgaben: Ein Abend im Fürstensaal mit 120 Gästen braucht eine andere Beschallung als ein Raum im Ortskern. Deshalb wird die Technik nicht als Standardpaket geladen, sondern nach Raumgröße, Deckenhöhe und Nachbarschaft ausgewählt und vorab mit der Location abgestimmt. Die rund 67 Kilometer Anfahrt stehen offen im Angebot, statt im Preis zu verschwinden.',
      en: 'A hall at Kapfenburg and a celebration in the town centre are two different acoustic jobs: an evening for 120 guests in the Fürstensaal needs a different setup than a room in the middle of Aalen. So the equipment isn’t loaded as one standard package — it is chosen for room size, ceiling height and neighbours, and agreed with the venue beforehand. The roughly 67 kilometres of travel are itemised openly in the quote, not folded into the price.',
      tr: 'Kapfenburg’daki bir salon ile şehrin göbeğindeki bir kutlama, akustik açıdan bambaşka iki iş: Fürstensaal’de 120 davetlinin olduğu bir akşam, şehir merkezindeki bir mekândan farklı bir ses düzeni gerektirir. Bu yüzden ekipman standart bir paket olarak yüklenmez; salonun büyüklüğüne, tavan yüksekliğine ve çevresine göre seçilir, önceden mekânla birlikte kararlaştırılır. Yaklaşık 67 kilometrelik ulaşım da fiyatın içinde kaybolmak yerine teklifte açıkça yer alır.',
    },
    faq: [
      {
        question: {
          de: 'Wie wird die Strecke Stuttgart–Aalen im Angebot behandelt?',
          en: 'How is the Stuttgart–Aalen distance handled in the quote?',
          tr: 'Stuttgart–Aalen mesafesi teklifte nasıl ele alınıyor?',
        },
        answer: {
          de: 'Die rund 67 Kilometer liegen außerhalb der 50 Kilometer, die in den Paketen enthalten sind. Was darüber hinausgeht, steht als eigene Position im schriftlichen Angebot – Sie sehen den Betrag also, bevor Sie unterschreiben, und nicht erst auf der Rechnung.',
          en: 'The roughly 67 kilometres are beyond the 50 km included in the packages. Whatever goes past that appears as its own line in the written quote — so you see the amount before you sign, not for the first time on the invoice.',
          tr: 'Yaklaşık 67 kilometre, paketlere dahil olan 50 kilometrenin dışında kalıyor. Bunun ötesindeki kısım yazılı teklifte ayrı bir kalem olarak yer alır — yani tutarı faturada değil, imzalamadan önce görürsünüz.',
        },
      },
      {
        question: {
          de: 'Ist Ihre Technik für einen kleineren Saal nicht überdimensioniert?',
          en: 'Isn’t your equipment oversized for a smaller hall?',
          tr: 'Ekipmanınız küçük bir salon için fazla büyük kalmıyor mu?',
        },
        answer: {
          de: 'Nein, weil sie nach Raum ausgewählt wird. Für einen Saal in der Größenordnung des Rittersaals auf der Kapfenburg (bis 90 Gäste) fährt ein kompakteres Setup mit als für 120 Gäste im Fürstensaal – Boxenzahl, Aufstellung und Pegel werden vorab mit der Location abgestimmt.',
          en: 'No, because it is chosen per room. A hall in the order of the Rittersaal at Kapfenburg (up to 90 guests) gets a more compact setup than 120 guests in the Fürstensaal — speaker count, placement and volume levels are agreed with the venue in advance.',
          tr: 'Hayır, çünkü ekipman salona göre seçilir. Kapfenburg’daki Rittersaal ölçeğindeki bir salon için (90 kişiye kadar), Fürstensaal’deki 120 kişilik bir düğüne göre daha kompakt bir kurulum getirilir — hoparlör sayısı, yerleşim ve ses seviyesi önceden mekânla birlikte belirlenir.',
        },
      },
      {
        question: {
          de: 'Schloss Kapfenburg liegt gar nicht in Aalen – spielen Sie dort trotzdem?',
          en: 'Schloss Kapfenburg isn’t actually in Aalen — do you still play there?',
          tr: 'Schloss Kapfenburg aslında Aalen’de değil — orada da çalıyor musunuz?',
        },
        answer: {
          de: 'Ja, sofern die Kapfenburg den Termin für Ihre Feier freigibt. Sie liegt rund 15 Kilometer außerhalb der Stadt – Gäste aus Aalen planen also eine kurze Fahrt ein. Aufbauzeiten und Zufahrt werden vorher direkt mit der Verwaltung geklärt.',
          en: 'Yes, provided Kapfenburg has the date available for your celebration. It sits about 15 kilometres outside the town, so guests coming from Aalen have a short drive ahead of them. Setup times and vehicle access are clarified directly with the venue administration beforehand.',
          tr: 'Evet, Kapfenburg o tarihi kutlamanız için onayladığı sürece. Şehrin yaklaşık 15 kilometre dışında kalıyor; yani Aalen’den gelen davetliler için kısa bir yol var. Kurulum saatleri ve araç girişi önceden doğrudan mekân yönetimiyle netleştirilir.',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Aalen mit veröffentlichter Hochzeit vom Dezember 2026. Technik passend zum Saal, auch auf Schloss Kapfenburg.',
      tr: 'Aalen düğün DJ’i. Aralık 2026’da yapılan bir düğün yayımlandı. Kapfenburg Şatosu dahil, ekipman salona göre seçilir.',
      en: 'Wedding DJ in Aalen with a published wedding from December 2026. Equipment chosen for the room, Schloss Kapfenburg included.',
    },
    updatedAt: '2026-12-31',
  },
  {
    /** Tier 2 — siehe „Batch August 2026" im Dateikopf. */
    slug: 'ulm',
    name: 'Ulm',
    region: 'Baden-Württemberg',
    distanceKm: 72,
    population: 128998,
    priority: 1,
    turkishCommunity: false,
    nearby: ['goeppingen', 'aalen', 'reutlingen'],
    travel: {
      included: false,
      note: {
        de: 'Ulm liegt mit rund 72 Kilometern deutlich außerhalb der anfahrtskostenfreien 50-km-Zone. Die Anfahrt wird als eigener Posten im schriftlichen Angebot ausgewiesen – kein versteckter Aufschlag.',
        en: 'At roughly 72 kilometres, Ulm is well beyond the 50 km travel-included zone. Travel is itemised as its own line in the written quote — no hidden surcharge.',
        tr: 'Yaklaşık 72 kilometreyle Ulm, ücretsiz ulaşımın geçerli olduğu 50 km’lik bölgenin epey dışında. Ulaşım, yazılı teklifte ayrı bir kalem olarak gösterilir — gizli ek ücret yok.',
      },
    },
    venues: [
      {
        name: 'Ulmer Rathaus',
        kind: 'location',
        note: {
          de: 'Das historische Rathaus im Zentrum – bemalte Fassade, gotisch gerahmte Fenster, eines der schönsten Gebäude der Region. Hier finden standesamtliche Trauungen statt.',
          en: 'The historic town hall in the city centre — painted facade, Gothic-framed windows, one of the most beautiful buildings in the region. Civil ceremonies take place here.',
          tr: 'Şehir merkezindeki tarihi belediye binası — resimlerle bezeli cephe, gotik çerçeveli pencereler; bölgenin en güzel yapılarından biri. Resmî nikâhlar burada kıyılıyor.',
        },
      },
    ],
    intro: {
      de: 'Ulm liegt an der Donau, und über allem steht das Münster – das Wahrzeichen, an dem sich die ganze Stadt orientiert. Standesamtlich geheiratet wird im historischen Rathaus mitten in der Altstadt, einem der schönsten Gebäude der Region: bemalte Fassade, gotisch gerahmte Fenster, denkmalgeschützt bis ins Detail. Das macht den Vormittag schön. Wird anschließend woanders gefeiert, etwa am Stadtrand oder in einem Hotel, braucht der Ablauf mehr Planung.',
      en: 'Ulm sits on the Danube, and the Münster stands above everything – the landmark the whole city orients itself by. Civil ceremonies take place in the historic Rathaus in the middle of the old town, one of the most beautiful buildings in the region: a painted facade, Gothic-framed windows, listed down to the last detail. That makes for a beautiful morning. If the celebration is elsewhere, say on the edge of town or in a hotel, the schedule needs more planning.',
      tr: 'Ulm Tuna kıyısında kurulu ve her şeyin üzerinde Münster yükseliyor – bütün şehrin kendini ona göre konumlandırdığı simge yapı. Resmî nikâh, kent merkezinin tam ortasındaki tarihi Rathaus’ta kıyılıyor; bölgenin en güzel binalarından biri: resimlerle bezeli cephe, gotik çerçeveli pencereler, en ince ayrıntısına kadar koruma altında. Bu, sabahı güzelleştiriyor. Kutlama şehir kenarındaki bir salon ya da otel gibi başka bir yerdeyse program daha dikkatli planlanır.',
    },
    angle: {
      de: 'Ein Tag, der im denkmalgeschützten Rathaus beginnt und abends außerhalb weitergeht, ist vor allem eine Zeitfrage: Trauung, Fotos, Gelin Çıkarma, Transfer, Aufbau – das muss ineinandergreifen, sonst wartet der Saal auf die Technik. Deshalb steht der Ablauf vorher fest – mit Wegzeit für die zweite Anfahrt und den Umbau. Die rund 72 Kilometer ab Stuttgart liegen außerhalb der anfahrtskostenfreien Zone und stehen offen als eigene Zeile im Angebot; dafür kommt jemand, der beide Orte zusammenhält.',
      en: 'A day that starts in a listed town hall and moves to a venue outside town is a question of timing: ceremony, photos, Gelin Çıkarma, transfer, setup — it has to interlock, or the hall waits for the equipment. So the running order is fixed beforehand, with the second journey and the changeover written into the timings. The roughly 72 kilometres from Stuttgart fall outside the travel-included zone and are itemised openly in the quote; what they buy is someone who holds both places together.',
      tr: 'Koruma altındaki tarihi Rathaus’ta başlayıp akşam şehir dışında devam eden bir gün, her şeyden önce bir zamanlama meselesi: nikâh, fotoğraf, gelin çıkarma, transfer, kurulum — hepsinin birbirine geçmesi gerekir, yoksa salon ekipmanı bekler. Bu yüzden akış günden önce netleşir; ikinci ulaşımın yol süresi ve kurulum payı da programın içinde. Stuttgart’tan yaklaşık 72 kilometre, ücretsiz ulaşım bölgesinin dışında kalıyor ve teklifte ayrı bir satır olarak açıkça yer alıyor; karşılığında iki mekânı bir arada tutan biri geliyor.',
    },
    faq: [
      {
        question: {
          de: 'Wie wird die Anfahrt nach Ulm berechnet, wenn der Tag über zwei Orte läuft?',
          en: 'How is travel to Ulm calculated when the day runs across two places?',
          tr: 'Gün iki ayrı mekânda geçtiğinde Ulm için ulaşım nasıl hesaplanıyor?',
        },
        answer: {
          de: 'Ulm liegt mit rund 72 Kilometern außerhalb der anfahrtskostenfreien 50-km-Zone, deshalb steht die Anfahrt als eigener Posten im schriftlichen Angebot. Läuft der Tag über zwei Orte – Rathaus und Abendlocation –, wird das vorher besprochen und im selben Angebot ausgewiesen. Sie sehen den vollständigen Betrag, bevor Sie sich entscheiden, nicht danach.',
          en: 'At roughly 72 kilometres, Ulm lies outside the 50 km travel-included zone, so travel appears as its own item in the written quote. If the day runs across two places — the Rathaus and an evening venue — that is discussed beforehand and itemised in the same quote. You see the full amount before you decide, not after.',
          tr: 'Ulm, yaklaşık 72 kilometreyle 50 km’lik ücretsiz ulaşım bölgesinin dışında; bu yüzden ulaşım, yazılı teklifte ayrı bir kalem olarak yer alır. Gün iki ayrı mekânda geçiyorsa — Rathaus ve akşam mekânı — bu önceden konuşulur ve aynı teklifte gösterilir. Toplam tutarı karar vermeden önce görürsünüz, sonradan değil.',
        },
      },
      {
        question: {
          de: 'Wir heiraten standesamtlich im Ulmer Rathaus und feiern abends außerhalb – wie läuft das ab?',
          en: 'We are having the civil ceremony at the Ulm Rathaus and celebrating outside town in the evening — how does that work?',
          tr: 'Resmî nikâhı Ulm Rathaus’ta kıyıp akşam şehir dışında kutlayacağız — bu nasıl işliyor?',
        },
        answer: {
          de: 'Zwischen Trauung und Abendlocation liegt ein Transfer, und der wird eingeplant statt improvisiert: Wegzeit, Aufbau und Soundcheck werden im Vorgespräch so gelegt, dass die Technik steht, bevor die ersten Gäste eintreffen. Für Musik im Rathaus selbst gelten die Auflagen des Hauses – was dort erlaubt ist, fragen wir rechtzeitig vor dem Termin ab; meist genügt dafür eine kleine, schnell aufgebaute Anlage.',
          en: 'There is a transfer between ceremony and evening venue, and it gets planned rather than improvised: travel time, setup and soundcheck are placed in the planning call so the equipment is standing before the first guests arrive. Music inside the Rathaus follows the rules of the building — we check what is permitted there well before the date; usually a small, quickly assembled system is enough.',
          tr: 'Nikâh ile akşam mekânı arasında bir transfer var ve bu doğaçlama değil, planlı yürür: yol süresi, kurulum ve ses kontrolü ön görüşmede öyle yerleştirilir ki ilk misafirler gelmeden ekipman hazır olur. Rathaus içindeki müzik için binanın kendi kuralları geçerli — orada neye izin verildiğini tarihten önce sorup öğreniyoruz; genellikle küçük ve hızlı kurulan bir sistem yeterli oluyor.',
        },
      },
      {
        question: {
          de: 'Wird bei deutsch-türkischen Feiern in Ulm zweisprachig moderiert?',
          en: 'Is the hosting bilingual at German-Turkish celebrations in Ulm?',
          tr: 'Ulm’daki Alman-Türk düğünlerinde sunuculuk iki dilde mi yapılıyor?',
        },
        answer: {
          de: 'Ja. Ansagen und Moderation laufen auf Deutsch und Türkisch – an einem Tag, der über zwei Orte verteilt ist, hängt daran, dass beide Familien wissen, wann es weitergeht und wohin. Welche Sprache an welcher Stelle führt, wird im Vorgespräch festgelegt und nicht am Abend improvisiert.',
          en: 'Yes. Announcements and hosting run in German and Turkish — on a day split across two places, that is what keeps both families knowing when things move on and where to. Which language leads at which point is agreed in the planning call, not improvised on the night.',
          tr: 'Evet. Anonslar Almanca ve Türkçe yapılır. Günün iki ayrı mekâna yayıldığı düğünlerde iki ailenin de ne zaman nereye geçileceğini bilmesi gerekir. Hangi bölümde hangi dilin öne çıkacağı ön görüşmede kararlaştırılır, o akşam doğaçlama yapılmaz.',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Ulm. Trauung im historischen Rathaus, Feier außerhalb: Transfer und Aufbau stehen vorab im Zeitplan. Jetzt anfragen.',
      tr: 'Ulm düğün DJ’i. Tarihi Rathaus’ta nikâh, şehir dışında kutlama: transfer ve kurulum önceden zaman planında.',
      en: 'Wedding DJ in Ulm. Ceremony in the historic town hall, party elsewhere: transfer and set-up are timed in advance.',
    },
    updatedAt: '2026-12-31',
  },
  {
    /** Tier 2 — siehe „Batch August 2026" im Dateikopf. */
    slug: 'heidelberg',
    name: 'Heidelberg',
    region: 'Baden-Württemberg',
    distanceKm: 79,
    population: 155175,
    priority: 1,
    turkishCommunity: false,
    nearby: ['mannheim', 'karlsruhe', 'heilbronn'],
    travel: {
      included: false,
      note: {
        de: 'Heidelberg liegt mit rund 79 Kilometern außerhalb des anfahrtskostenfreien 50-km-Radius. Die Anfahrt wird als eigene Position im individuellen Angebot ausgewiesen – nachvollziehbar berechnet und ohne versteckten Aufschlag.',
        en: 'At roughly 79 kilometres, Heidelberg lies outside the 50 km travel-included radius. Travel is itemised as its own line in your individual quote — transparently calculated, with no hidden surcharge.',
        tr: 'Yaklaşık 79 kilometreyle Heidelberg, ücretsiz ulaşımın geçerli olduğu 50 km’lik yarıçapın dışında. Ulaşım, size özel teklifte ayrı bir kalem olarak ve hesabı görülebilir şekilde gösterilir — gizli ek ücret yok.',
      },
    },
    venues: [
      {
        name: 'Schloss Heidelberg',
        kind: 'schloss',
        note: {
          de: 'Standesamtliche Trauungen werden hier seit 2009 angeboten, in der Brunnenstube oder der Liselottestube (Quelle: Stadt Heidelberg). Beide Räume sind auf die Trauung ausgelegt, gefeiert wird üblicherweise andernorts. Keine Partner-Location, sondern eine bekannte Adresse zur Orientierung.',
          en: 'Civil ceremonies have been offered here since 2009, in the Brunnenstube or the Liselottestube (source: Stadt Heidelberg). Both rooms are laid out for the ceremony, with the celebration usually held elsewhere. Not a partner venue, just a well-known address listed for orientation.',
          tr: '2009’dan bu yana burada resmî nikâh kıyılıyor; Brunnenstube ya da Liselottestube salonlarında (kaynak: Stadt Heidelberg). Her iki oda da nikâh törenine göre düzenlenmiş, kutlama genellikle başka bir yerde yapılıyor. Ortaklık kurulan bir mekân değil, yönlendirme amaçlı bilinen bir adres.',
        },
      },
    ],
    intro: {
      de: 'Heidelberg ist eine international bekannte Stadt – das Schloss über der Altstadt, der Neckar darunter. Seit 2009 wird im Schloss auch standesamtlich geheiratet, in der Brunnenstube oder der Liselottestube. Beide Räume sind historisch und klein, ausgelegt auf die Trauung selbst; für die Abendfeier brauchen Sie in der Regel eine zweite Adresse. Ein Hochzeitstag an zwei Orten – in Heidelberg beginnt die Planung bei diesem Wechsel.',
      en: 'Heidelberg is an internationally known city – the castle above the old town, the Neckar below it. Civil ceremonies have been held at the castle since 2009, in the Brunnenstube or the Liselottestube. Both rooms are historic and small, laid out for the ceremony itself; for the evening you will normally need a second address. One wedding day, two venues – in Heidelberg, the planning starts with that split.',
      tr: 'Heidelberg uluslararası ölçekte tanınan bir şehir – eski şehrin üzerinde şato, altında Neckar nehri. 2009’dan bu yana şatoda resmî nikâh da kıyılıyor: Brunnenstube ya da Liselottestube salonlarında. Her iki oda da tarihi ve küçük, nikâh töreninin kendisine göre düzenlenmiş; akşam kutlaması için genellikle ikinci bir adres gerekir. Tek günde iki mekân – Heidelberg’de planlama bu geçişle başlıyor.',
    },
    angle: {
      de: 'Zwei Adressen an einem Tag heißen zwei Aufbauten, zwei Zeitfenster und einen Übergang, der sitzen muss. Kommen die Gäste zusätzlich aus mehreren Ländern, wird dreisprachige Moderation sehr konkret: Jeder Tisch weiß, was als Nächstes kommt – vor dem Einzug des Paares, vor dem Essen, vor der Takı-Zeremonie. Die Anfahrt steht als eigene Position im Angebot, nicht versteckt im Paketpreis.',
      en: 'Two addresses in one day means two setups, two time windows and a handover that has to land. If guests are also arriving from several countries, trilingual hosting becomes very concrete: every table knows what comes next – before the couple’s entrance, before dinner, before the takı ceremony. Travel is its own line in the quote, never buried in a package price.',
      tr: 'Tek günde iki adres demek; iki kurulum, iki zaman aralığı ve tam oturması gereken bir geçiş demek. Davetliler bir de birkaç farklı ülkeden geliyorsa, üç dilde sunuculuk çok somut bir şeye dönüşüyor: her masa sırada ne olduğunu biliyor – çiftin girişinden önce, yemekten önce, takı töreninden önce. Yol ise paket fiyatına gizlenmeden, teklifte ayrı bir kalem olarak yer alıyor.',
    },
    faq: [
      {
        question: {
          de: 'Trauung und Abendfeier finden bei uns an zwei verschiedenen Adressen statt – wie wird die Anfahrt dann berechnet?',
          en: 'Our ceremony and our evening reception are at two different addresses – how is travel calculated then?',
          tr: 'Nikâh ve akşam kutlaması bizde iki ayrı adreste – ulaşım o zaman nasıl hesaplanıyor?',
        },
        answer: {
          de: 'Heidelberg liegt mit rund 79 Kilometern Luftlinie außerhalb der anfahrtskostenfreien 50-km-Zone; die Anfahrt steht deshalb als eigene Position im schriftlichen Angebot. Sobald der Ablauf mit beiden Adressen feststeht, wird er dabei berücksichtigt – Sie sehen den Betrag, bevor Sie zusagen, nicht danach.',
          en: 'At roughly 79 kilometres in a straight line, Heidelberg is outside the 50 km travel-included zone, so travel appears as its own line in the written quote. Once the running order across both addresses is settled, it is taken into account there – you see the amount before you commit, not afterwards.',
          tr: 'Kuş uçuşu yaklaşık 79 kilometreyle Heidelberg, ücretsiz ulaşımın geçerli olduğu 50 km’lik bölgenin dışında; bu yüzden ulaşım, yazılı teklifte ayrı bir kalem olarak yer alıyor. İki adresli program netleştiğinde bu da hesaba katılıyor – tutarı karar vermeden önce görüyorsunuz, sonrasında değil.',
        },
      },
      {
        question: {
          de: 'Wir heiraten im Schloss Heidelberg und feiern abends woanders – wie läuft das ab?',
          en: 'We’re marrying at Schloss Heidelberg and celebrating elsewhere in the evening – how does that work?',
          tr: 'Nikâhı Schloss Heidelberg’de kıyıp akşam başka bir yerde kutluyoruz – bu nasıl yürüyor?',
        },
        answer: {
          de: 'Der eigentliche Aufbau passiert am Abend-Ort; für den Trauraum selbst wäre höchstens eine kleine Beschallung nötig – ob eigene Technik dort überhaupt erlaubt ist, fragen wir vorab bei der Location an. Aufbauzeiten, Zufahrt und der Übergang zwischen beiden Adressen werden im Vorgespräch mit beiden Häusern abgestimmt.',
          en: 'The actual rig goes up at the evening venue; the ceremony room itself would need a small PA at most – and whether outside equipment is permitted there is something we ask the venue beforehand. Setup windows, vehicle access and the handover between the two addresses are agreed with both houses during the planning call.',
          tr: 'Asıl kurulum akşam mekânında yapılıyor; nikâh salonu için en fazla küçük bir ses sistemi gerekir – ancak orada dışarıdan ekipman kullanımına izin verilip verilmediğini önceden mekâna soruyoruz. Kurulum saatleri, araç girişi ve iki adres arasındaki geçiş, ön görüşmede her iki mekânla birlikte netleştiriliyor.',
        },
      },
      {
        question: {
          de: 'Unsere Gäste kommen aus mehreren Ländern und kennen den Ablauf einer deutsch-türkischen Hochzeit nicht. Wie behalten sie den Faden?',
          en: 'Our guests come from several countries and don’t know the running order of a German-Turkish wedding. Can they follow?',
          tr: 'Davetlilerimiz birkaç farklı ülkeden geliyor ve Alman-Türk düğün akışını bilmiyor. Akışı nasıl takip edecekler?',
        },
        answer: {
          de: 'Über Ansagen, die vor dem jeweiligen Programmpunkt kommen und nicht mittendrin. Moderiert wird auf Deutsch, Türkisch und Englisch; welche Sprache wann führt, wird im Vorgespräch festgelegt, und die wichtigen Ansagen laufen kurz zweisprachig. So weiß auch der Tisch, der zum ersten Mal auf einer türkischen Hochzeit sitzt, was gleich passiert.',
          en: 'Through announcements that come before each part of the programme, not in the middle of it. Hosting runs in German, Turkish and English; which language leads at which point is agreed in the planning call, and the important announcements are made briefly in two languages. So even the table sitting at a Turkish wedding for the first time knows what is about to happen.',
          tr: 'Her program bölümünün ortasında değil, öncesinde yapılan anonslarla. Sunuculuk Almanca, Türkçe ve İngilizce yapılıyor; hangi bölümde hangi dilin öne çıkacağı ön görüşmede belirleniyor, önemli anonslar ise kısaca iki dilde tekrarlanıyor. Böylece ilk kez bir Türk düğününde oturan masa da birazdan ne olacağını biliyor.',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Heidelberg. Trauung in der Brunnenstube oder Liselottestube im Schloss, Feier an zweiter Adresse. Jetzt anfragen.',
      tr: 'Heidelberg düğün DJ’i. Şatodaki Brunnenstube ya da Liselottestube’de nikâh, ardından ikinci adreste kutlama.',
      en: 'Wedding DJ in Heidelberg. Ceremony in the castle’s Brunnenstube or Liselottestube, party at a second address. Enquire now.',
    },
    updatedAt: '2026-12-31',
  },
  {
    /** Tier 3 — siehe „Batch August 2026" im Dateikopf. */
    slug: 'baden-baden',
    name: 'Baden-Baden',
    region: 'Baden-Württemberg',
    distanceKm: 69,
    population: 56738,
    priority: 2,
    turkishCommunity: false,
    nearby: ['karlsruhe', 'pforzheim', 'offenburg', 'lahr'],
    travel: {
      included: false,
      note: {
        de: 'Baden-Baden liegt mit rund 69 Kilometern außerhalb des 50-km-Radius mit inklusiver Anfahrt. Die Anfahrt wird im individuellen Angebot offen ausgewiesen – kein versteckter Aufschlag.',
        en: 'At roughly 69 kilometres, Baden-Baden falls outside the 50 km travel-included radius. Travel is itemised openly in your individual quote — no hidden surcharge.',
        tr: 'Baden-Baden, yaklaşık 69 kilometreyle ücretsiz ulaşımın geçerli olduğu 50 km’lik yarıçapın dışında kalıyor. Ulaşım, size özel teklifte açıkça gösterilir — gizli ek ücret yok.',
      },
    },
    // TODO(kunde): keine Hochzeitslocation im Recherche-Pass verifiziert —
    // siehe docs/SEO-CITY-STRATEGY.md. Lieber leer als erfunden.
    venues: [],
    intro: {
      de: 'Baden-Baden ist eine Kurstadt von internationalem Ruf, und das prägt den Ort bis heute: die Lichtentaler Allee als parkartige Promenade, das Casino als Name, der weit über Deutschland hinaus bekannt ist. Für Hochzeiten in der Stadt ist DJ Veys buchbar, ob deutsch, türkisch oder gemischt gefeiert wird. Er legt auf und moderiert.',
      en: 'Baden-Baden is a spa town with an international reputation, and it still shows: the Lichtentaler Allee as a park-like promenade, the Casino as a name known far beyond Germany. You can book DJ Veys for weddings in the town, German, Turkish or mixed. He plays and hosts.',
      tr: 'Baden-Baden, uluslararası üne sahip bir kaplıca kenti ve bu, şehrin bugünkü havasında hâlâ hissediliyor: park gibi uzanan Lichtentaler Allee, Almanya’nın çok ötesinde tanınan bir isim olan Casino. Şehirdeki Alman, Türk ya da karma düğünler için DJ Veys’i ayarlayabilirsiniz; hem çalar hem sunar.',
    },
    angle: {
      de: 'Rund 69 Kilometer Luftlinie liegen jenseits der 50-km-Grenze – die Anfahrt steht deshalb offen im Angebot statt versteckt im Kleingedruckten. Für einen förmlichen Abend zählt die Moderation mehr als die Lautstärke. Dazu gehören kurze, ruhige Ansagen, ein Programm, das erklärt wird, und ein Ton, der die Gäste führt, ohne sie anzutreiben.',
      en: 'Roughly 69 kilometres in a straight line puts Baden-Baden past the 50 km line, so travel appears openly in the quote rather than buried in the small print. For a formal evening, hosting matters more than volume. That means short, calm announcements, a programme that gets explained, and a register that guides guests rather than pushing them.',
      tr: 'Kuş uçuşu yaklaşık 69 kilometre, 50 km sınırının ötesinde kalıyor; bu yüzden ulaşım küçük puntolara gizlenmeden teklifte açıkça yer alıyor. Akşamı resmi bir havada kurmak isterseniz ağırlık ses seviyesinden sunuculuğa kayar. Bunun için kısa ve sakin anonslar, açıklanan bir program ve davetlileri iterek değil yönlendirerek taşıyan bir ton gerekir.',
    },
    faq: [
      {
        question: {
          de: 'Baden-Baden klingt weit weg – wie viel Anfahrt kommt tatsächlich dazu?',
          en: 'Baden-Baden sounds far away — how much travel actually gets added?',
          tr: 'Baden-Baden uzak geliyor — gerçekte ne kadar ulaşım ekleniyor?',
        },
        answer: {
          de: 'Weniger, als der Ruf der Stadt vermuten lässt: Es sind rund 69 Kilometer Luftlinie – damit liegt Baden-Baden etwa 19 Kilometer jenseits der inklusiven 50-km-Zone. Die Anfahrt wird deshalb im schriftlichen Angebot offen ausgewiesen, bevor Sie sich entscheiden; nachträglich kommt nichts dazu.',
          en: 'Less than the town’s reputation suggests: it is roughly 69 kilometres as the crow flies, which puts Baden-Baden about 19 kilometres beyond the included 50 km zone. Travel is therefore itemised openly in the written quote before you decide; nothing is added afterwards.',
          tr: 'Şehrin ünü kadar uzak değil: kuş uçuşu yaklaşık 69 kilometre, yani Baden-Baden ücretsiz ulaşımın geçerli olduğu 50 km’lik bölgenin aşağı yukarı 19 kilometre ötesinde. Ulaşım bu yüzden, karar vermeden önce yazılı teklifte açıkça gösteriliyor; sonradan hiçbir şey eklenmiyor.',
        },
      },
      {
        question: {
          de: 'Ein Teil unserer Gäste reist aus dem Ausland an und kennt den Ablauf nicht. Wie wird das gelöst?',
          en: 'Some of our guests are travelling in from abroad and don’t know the running order. How is that handled?',
          tr: 'Davetlilerimizin bir kısmı yurt dışından geliyor ve akışı bilmiyor. Bu nasıl çözülüyor?',
        },
        answer: {
          de: 'Die Moderation erklärt die einzelnen Programmpunkte kurz in der Sprache, die im Saal gebraucht wird – Deutsch, Türkisch oder Englisch. Der Ablauf wird zudem so gelegt, dass die wichtigen Momente wie Einzug, Gelin Çıkarma und Eröffnungstanz nicht in die Zeit fallen, in der angereiste Gäste noch unterwegs oder schon auf dem Rückweg ins Hotel sind.',
          en: 'Hosting explains each part of the programme briefly in whichever language the room needs — German, Turkish or English. The running order is also timed so the moments that matter, like the entrance, the gelin çıkarma and the first dance, don’t land while travelling guests are still on their way or already heading back to the hotel.',
          tr: 'Sunum, her program bölümünü salonda ihtiyaç duyulan dilde kısaca açıklıyor — Almanca, Türkçe ya da İngilizce. Ayrıca akış, salona giriş, gelin çıkarma ve ilk dans gibi önemli anlar yolda olan ya da otele dönmüş davetlilerin kaçıracağı saatlere denk gelmeyecek şekilde planlanıyor.',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Baden-Baden für förmliche wie lockere Abende: ruhige Moderation auf Deutsch, Türkisch oder Englisch. Jetzt anfragen.',
      tr: 'Baden-Baden düğün DJ’i. Resmi ya da rahat bir akşam için Almanca, Türkçe ya da İngilizce sakin sunuculuk.',
      en: 'Wedding DJ in Baden-Baden for formal or relaxed evenings, with calm hosting in German, Turkish or English. Enquire now.',
    },
    updatedAt: '2026-12-31',
  },
  {
    /** Tier 3 — siehe „Batch August 2026" im Dateikopf. */
    slug: 'offenburg',
    name: 'Offenburg',
    region: 'Baden-Württemberg',
    distanceKm: 97,
    population: 62994,
    priority: 2,
    turkishCommunity: false,
    nearby: ['lahr', 'baden-baden', 'freiburg', 'karlsruhe'],
    travel: {
      included: false,
      note: {
        de: 'Offenburg liegt mit rund 97 Kilometern außerhalb des 50-km-Radius mit inklusiver Anfahrt. Die Strecke wird im individuellen Angebot offen ausgewiesen. Endet die Feier sehr spät, kann eine Übernachtung vor Ort die ruhigere Lösung sein als die Rückfahrt in der Nacht – sie steht dann ebenfalls als eigener Posten im Angebot.',
        en: 'At roughly 97 kilometres, Offenburg falls outside the 50 km travel-included radius. The distance is itemised openly in your individual quote. If the celebration ends very late, staying overnight nearby can be the calmer option than driving back through the night — and it appears as its own line in the quote as well.',
        tr: 'Offenburg, yaklaşık 97 kilometre ile ücretsiz ulaşımın geçerli olduğu 50 km’lik yarıçapın dışında kalıyor. Mesafe, size özel teklifte açıkça gösterilir. Kutlama çok geç bitiyorsa, gece yola çıkmak yerine bölgede konaklamak daha sakin bir çözüm olabilir – o da teklifte ayrı bir kalem olarak yer alır.',
      },
    },
    // TODO(kunde): keine Hochzeitslocation im Recherche-Pass verifiziert —
    // siehe docs/SEO-CITY-STRATEGY.md. Lieber leer als erfunden.
    venues: [],
    intro: {
      de: 'Offenburg liegt dort, wo die Rheinebene an den Schwarzwald stößt. Vor der Stadt beginnen die Rebhänge der Ortenau, dahinter steigt der Wald an, und nach Westen ist die französische Grenze nah, mit Straßburg dahinter. Für Ihre Planung heißt das: Als Ort kommt auch ein Weingut oder ein Landgasthof in Frage, und Gäste von der anderen Rheinseite sollten in der Planung mitgedacht werden. Beides ist zuerst eine Planungsfrage, keine Musikfrage.',
      en: 'Offenburg sits where the Rhine plain meets the Black Forest. The vineyards of the Ortenau begin just outside town, the forest rises behind them, and to the west the French border is close, with Strasbourg beyond it. For your planning that means a winery or a country inn is an option, and guests from the other side of the Rhine belong in the planning. Both are questions of planning first, not of music.',
      tr: 'Offenburg, Ren ovasının Karaorman eteklerinde son bulduğu noktada kurulu. Şehrin hemen dışında Ortenau’nun bağ yamaçları başlıyor, arkasında orman yükseliyor; batıda ise Fransa sınırı yakın, onun ötesinde de Strazburg var. Planınız için bu şu demek: kutlama için bağ evi ya da kırsal bir han da düşünülebilir; Ren’in öte yakasından gelen misafirler varsa plana katılmalı. İkisi de önce bir planlama meselesi, müzik meselesi değil.',
    },
    angle: {
      de: 'Rund 97 Kilometer bis Offenburg – außerhalb der inklusiven Zone, deshalb steht die Anfahrt offen im Angebot statt still im Preis. Auf dieser Strecke wird nichts vor Ort improvisiert: Strom auf der Weingut-Terrasse, Sperrzeit und Lärmschutz im Landgasthof, ein Plan B bei Regen. Gemischte Gästelisten bekommen dieselbe Ehrlichkeit vorab – moderiert wird auf Deutsch, Türkisch und Englisch, nicht auf Französisch.',
      en: 'Roughly 97 kilometres to Offenburg — outside the included zone, so travel is itemised openly in the quote instead of folded quietly into the price. At that distance nothing is left to improvise on site: power on the winery terrace, closing time and noise rules at the country inn, a plan B for rain. Mixed guest lists get the same honesty up front — hosting runs in German, Turkish and English, not in French.',
      tr: 'Offenburg’a yaklaşık 97 kilometre var, yani yolun dahil olduğu bölgenin dışında; bu yüzden yol teklifte ayrı yazılır. Bu mesafede hiçbir şey yerinde doğaçlamaya bırakılmaz: bağ evinin terasındaki elektrik, kırsal handa kapanış saati ve gürültü kuralları, yağmur için B planı. Davetli listesi karmaysa dili de baştan söyleyelim: sunuculuk Almanca, Türkçe ve İngilizce yapılır, Fransızca yapılmaz.',
    },
    faq: [
      {
        question: {
          de: 'Rechnen Sie für Offenburg eine Übernachtung mit ein, wenn wir bis in die Nacht feiern?',
          en: 'Do you factor in an overnight stay for Offenburg if we celebrate into the night?',
          tr: 'Gece geç saatlere kadar kutlama yaparsak Offenburg için konaklama da hesaba katılıyor mu?',
        },
        answer: {
          de: 'Nur wenn die Feier es verlangt. Die rund 97 Kilometer liegen außerhalb der 50-km-Inklusivstrecke und werden als eigener Posten im schriftlichen Angebot ausgewiesen. Eine Übernachtung kommt nur dazu, wenn Sie bis in die frühen Morgenstunden feiern wollen – und dann steht sie vorher im Angebot, nicht hinterher in der Rechnung.',
          en: 'Only if the celebration calls for it. The roughly 97 kilometres fall outside the 50 km included-travel range and are itemised as their own line in the written quote. An overnight stay is added only if you want to carry on into the early hours — and then it is in the quote beforehand, not on the invoice afterwards.',
          tr: 'Yalnızca kutlama gerektiriyorsa. Yaklaşık 97 kilometre, 50 km’lik ücretsiz ulaşım aralığının dışında kalıyor ve yazılı teklifte ayrı bir kalem olarak gösteriliyor. Konaklama ise ancak sabahın erken saatlerine kadar devam etmek isterseniz ekleniyor – o zaman da sonradan faturada değil, önceden teklifte yer alıyor.',
        },
      },
      {
        question: {
          de: 'Wir feiern in einem Weingut in der Ortenau oder in einem Landgasthof am Schwarzwaldrand – worauf kommt es dort an?',
          en: 'Our celebration is at a winery in the Ortenau or a country inn at the edge of the Black Forest — what matters there?',
          tr: 'Ortenau’da bir bağ evinde ya da Karaorman kenarındaki kırsal bir handa kutlama yapıyoruz — orada nelere dikkat ediliyor?',
        },
        answer: {
          de: 'Zuerst auf die Technik: Wie viel Leistung an der Terrasse anliegt und ob ein zweiter Stromkreis nötig ist, wird vorab direkt mit der Location geklärt. Dann auf zwei getrennte Zeitgrenzen – die Sperrzeit regelt, wann der Betrieb schließen muss, der Lärmschutz, ab wann draußen leiser gespielt werden muss. Beide gelten unabhängig voneinander. Bei Außenflächen gehört ein Regenplan von Anfang an dazu.',
          en: 'The technical side first: how much load the terrace can carry and whether a second circuit is needed are clarified directly with the venue in advance. Then two separate time limits — the statutory closing time governs when the premises have to shut, noise-protection rules govern from when the volume has to come down outdoors. The two apply independently of each other. For outdoor areas, a rain plan is part of the setup from the start.',
          tr: 'Önce teknik tarafa: terasta ne kadar güç bulunduğu ve ikinci bir hat gerekip gerekmediği önceden doğrudan mekânla netleştirilir. Sonra birbirinden ayrı iki zaman sınırına – yasal kapanış saati işletmenin ne zaman kapanması gerektiğini, gürültü koruma kuralları ise dışarıda sesin ne zaman kısılacağını belirler. İkisi birbirinden bağımsız geçerlidir. Açık alanlarda yağmur planı en baştan işin bir parçasıdır.',
        },
      },
      {
        question: {
          de: 'Ein Teil unserer Gäste kommt aus dem Elsass und spricht Französisch. Wie läuft die Moderation?',
          en: 'Some of our guests come from Alsace and speak French. How does the hosting work?',
          tr: 'Misafirlerimizin bir kısmı Alsas’tan geliyor ve Fransızca konuşuyor. Sunum nasıl yürüyor?',
        },
        answer: {
          de: 'Moderiert wird auf Deutsch, Türkisch und Englisch – Französisch gehört nicht dazu, und das gehört vorher gesagt statt am Abend bemerkt. In der Praxis laufen Ansagen für französischsprachige Gäste zusätzlich auf Englisch, und feste Programmpunkte wie Einzug oder Anschnitt werden vorab mit jemandem aus dem Familienkreis abgestimmt.',
          en: 'Hosting runs in German, Turkish and English — French is not part of it, and that is said beforehand rather than noticed on the night. In practice, announcements for French-speaking guests also run in English, and fixed moments such as the entrance or the cake are agreed in advance with someone from the family.',
          tr: 'Sunum Almanca, Türkçe ve İngilizce yapılır — Fransızca buna dahil değil ve bunun akşam fark edilmesindense önceden söylenmesi doğru olur. Uygulamada Fransızca konuşan misafirler için anonslar ayrıca İngilizce de yapılır; gelin ve damadın salona girişi ya da pasta kesimi gibi sabit program noktaları ise önceden aileden biriyle konuşulur.',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Offenburg, auch für Weingut oder Landgasthof in der Ortenau: Strom, Zeiten und Regenplan vorab. Jetzt anfragen.',
      tr: 'Offenburg düğün DJ’i. Ortenau’da bağ evi ya da kır hanında elektrik, saatler ve yağmur planı önceden netleşir.',
      en: 'Wedding DJ in Offenburg, also for wineries and country inns in the Ortenau: power, timings and a rain plan agreed early.',
    },
    updatedAt: '2026-12-31',
  },
  {
    /** Tier 2 — siehe „Batch August 2026" im Dateikopf. */
    slug: 'freiburg',
    name: 'Freiburg im Breisgau',
    region: 'Baden-Württemberg',
    // „im Breisgau" sprengt das Template (de 69 Zeichen); gesucht wird
    // ohnehin „hochzeits dj freiburg" — der Kurzname trägt die Abfrage,
    // Anzeigename und H1 behalten die amtliche Form.
    metaTitle: {
      de: 'Hochzeits-DJ Freiburg – DJ, Musiker & Moderator | DJ Veys',
      tr: "Düğün DJ'i Freiburg – DJ, müzisyen & sunucu | DJ Veys",
      en: 'Wedding DJ Freiburg – DJ, Musician & Host | DJ Veys',
    },
    distanceKm: 131,
    population: 236182,
    priority: 1,
    turkishCommunity: false,
    nearby: ['offenburg', 'lahr', 'baden-baden', 'karlsruhe'],
    travel: {
      included: false,
      note: {
        de: 'Mit rund 131 Kilometern liegt Freiburg weit außerhalb des 50-km-Radius mit inklusiver Anfahrt. Die Strecke wird im individuellen Angebot offen ausgewiesen; endet die Feier spät, ist eine Übernachtung oft die ehrlichere Lösung als eine Rückfahrt um vier Uhr morgens — auch sie steht dann im Angebot.',
        en: 'At roughly 131 kilometres, Freiburg is well outside the 50 km travel-included radius. The distance is itemised openly in your individual quote; if the celebration runs late, an overnight stay is often the more honest solution than a drive home at four in the morning — and that is itemised too.',
        tr: 'Freiburg, yaklaşık 131 kilometreyle ücretsiz ulaşımın geçerli olduğu 50 km’lik yarıçapın hayli dışında. Mesafe, size özel teklifte açıkça gösterilir; kutlama geç biterse konaklama çoğu zaman sabaha karşı dönüş yolundan daha dürüst bir çözümdür — o da teklifte ayrıca yer alır.',
      },
    },
    venues: [
      {
        name: 'Historisches Kaufhaus',
        kind: 'location',
        note: {
          de: 'Roter Bau mit gotischen Arkaden direkt am Münsterplatz.',
          en: 'A red building with Gothic arcades directly on Münsterplatz.',
          tr: 'Münsterplatz’ta duran, gotik kemerli kırmızı bir yapı.',
        },
      },
      {
        name: 'Schloss Ebnet',
        kind: 'schloss',
        note: {
          de: 'Bekannte Schloss-Location in Freiburg für Paare, die nicht mitten am Münsterplatz feiern möchten.',
          en: 'A well-known castle venue in Freiburg for couples who would rather not celebrate on Münsterplatz itself.',
          tr: 'Münsterplatz’ın tam ortasında kutlamak istemeyen çiftler için Freiburg’da bilinen bir şato mekânı.',
        },
      },
      {
        name: 'Alte Wache',
        kind: 'location',
        note: {
          de: 'Historisches Gebäude und eine der bekannten Adressen für Feiern in Freiburg – hier zur Orientierung genannt, nicht als Partner.',
          en: 'A historic building and one of the well-known addresses for celebrations in Freiburg – listed here for orientation, not as a partner venue.',
          tr: 'Tarihi bir yapı ve Freiburg’da kutlamalar için bilinen adreslerden biri – burada ortaklık olarak değil, yönlendirme amacıyla anılıyor.',
        },
      },
    ],
    intro: {
      de: 'Freiburg liegt im äußersten Südwesten, am Rand des Schwarzwalds – und damit weiter von Stuttgart entfernt als die meisten Städte in diesem Verzeichnis. Eine bekannte Hochzeitsadresse steht mitten in der Altstadt: das Historische Kaufhaus, ein roter Bau mit gotischen Arkaden direkt am Münsterplatz. Die standesamtliche Trauung findet im historischen Rathaus statt; wer abseits des Münsterplatzes feiern möchte, findet mit Schloss Ebnet eine zweite bekannte Adresse.',
      en: 'Freiburg sits in the far south-west of Germany, at the edge of the Black Forest – further from Stuttgart than most of the cities in this directory. A well-known wedding address stands in the middle of the old town: the Historisches Kaufhaus, a red building with Gothic arcades directly on Münsterplatz. Civil ceremonies take place in the historic Rathaus, and for couples who would rather not celebrate on the square itself, Schloss Ebnet is a second well-known address.',
      tr: 'Freiburg, Almanya’nın en güneybatı ucunda, Karaorman’ın kıyısında – Stuttgart’a bu listedeki şehirlerin çoğundan daha uzak. Bilinen bir düğün adresi tam eski şehrin ortasında: gotik kemerleriyle kırmızı bir yapı olan ve doğrudan Münsterplatz’ta duran Historisches Kaufhaus. Resmi nikâh tarihi Rathaus’ta kıyılıyor; Münsterplatz’ın dışında kutlamak isteyenler içinse Schloss Ebnet ikinci bilinen adres.',
    },
    angle: {
      de: 'Bei 131 Kilometern Luftlinie stellt sich die Frage anders: nicht, welcher DJ noch frei ist, sondern wofür sich der Weg lohnt. Wer aus Stuttgart anreist, muss etwas mitbringen, das hier nicht selbstverständlich ist – das DJ-Set, live gespielte Saz und Gitarre und die Moderation des Abends von derselben Person. Wer ausschließlich ein DJ-Set sucht, findet es näher. Auch das gehört zu einer ehrlichen Antwort.',
      en: 'At 131 kilometres in a straight line the question changes: not which DJ is still free, but what makes the journey worth it. Anyone coming from Stuttgart has to bring what is not standard here – the DJ set, saz and guitar played live, and hosting the evening from the same person. If you only need a DJ set, you will find one closer. An honest answer says that too.',
      tr: 'Kuş uçuşu 131 kilometrede soru başka türlü kuruluyor: mesele boş bir DJ bulmak değil, bu yolun neye değdiği. Stuttgart’tan gelen birinin, burada kendiliğinden bulunmayan bir şey getirmesi gerekiyor – DJ seti, canlı çalınan saz ve gitar ve akşamın sunuculuğu, hepsi aynı kişiden. Sadece bir DJ seti arıyorsanız daha yakında bulursunuz. Dürüst cevap bunu da söyler.',
    },
    faq: [
      {
        question: {
          de: 'Was passiert nach der Feier — Rückfahrt nach Stuttgart oder Übernachtung?',
          en: 'What happens after the party — the drive back to Stuttgart, or an overnight stay?',
          tr: 'Kutlamadan sonra ne oluyor — Stuttgart’a dönüş mü, konaklama mı?',
        },
        answer: {
          de: 'Beides ist möglich, und beides steht offen im Angebot. Freiburg liegt mit rund 131 Kilometern weit außerhalb der 50-km-Inklusivstrecke; endet die Feier tief in der Nacht, ist eine Übernachtung meist die ehrlichere Lösung als eine Rückfahrt um vier Uhr morgens. Anfahrt und, falls nötig, Übernachtung werden im schriftlichen Angebot einzeln ausgewiesen — bevor Sie sich festlegen.',
          en: 'Either works, and either is stated openly in the quote. At roughly 131 kilometres, Freiburg is far outside the 50 km included-travel range; if the celebration runs deep into the night, an overnight stay is usually the more honest solution than a drive home at four in the morning. Travel and, where needed, accommodation are itemised separately in the written quote — before you commit.',
          tr: 'İkisi de mümkün ve ikisi de teklifte açıkça yer alır. Freiburg, yaklaşık 131 kilometreyle ücretsiz ulaşımın geçerli olduğu 50 km aralığının epey dışında; kutlama gecenin geç saatlerine kadar sürerse, konaklama çoğu zaman sabaha karşı dönüş yolundan daha dürüst bir çözümdür. Ulaşım, gerekiyorsa konaklama da, siz karar vermeden önce yazılı teklifte ayrı ayrı gösterilir.',
        },
      },
      {
        question: {
          de: 'In Freiburg sind Sie nicht ortskundig — wie wird das aufgefangen?',
          en: 'You are not local to Freiburg — how is that made up for?',
          tr: 'Freiburg’u yerel biri gibi tanımıyorsunuz — bu nasıl telafi ediliyor?',
        },
        answer: {
          de: 'Indem nichts vorausgesetzt wird. Zufahrt, Anlieferzeiten und Lautstärkegrenzen unterscheiden sich von Location zu Location und werden vor der Zusage direkt mit Ihrer Location geklärt, statt am Hochzeitstag entdeckt zu werden. Die Anreise wird zudem früh genug angesetzt, dass Aufbau und Soundcheck nicht davon abhängen, wie der Verkehr an diesem Tag läuft.',
          en: 'By assuming nothing. Access, delivery windows and volume limits differ from venue to venue and are clarified directly with your venue before anything is confirmed, rather than discovered on the wedding day. Arrival is also scheduled early enough that setup and soundcheck do not depend on how the traffic runs that day.',
          tr: 'Hiçbir şeyi varsaymayarak. Giriş yolu, yükleme saatleri ve ses sınırları mekândan mekâna değişir; bunlar düğün günü keşfedilmek yerine, kesinleşmeden önce doğrudan sizin mekânınızla netleştirilir. Yola çıkış da, kurulum ve ses kontrolü o günkü trafiğe bağlı kalmayacak kadar erken planlanır.',
        },
      },
      {
        question: {
          de: 'In Freiburg gibt es genug DJs — warum einen aus Stuttgart buchen?',
          en: 'There are plenty of DJs in Freiburg — why book one from Stuttgart?',
          tr: 'Freiburg’da yeterince DJ var — neden Stuttgart’tan biri?',
        },
        answer: {
          de: 'Nur dann, wenn Sie mehr als ein DJ-Set wollen. Live gespielte Saz oder Gitarre an den Stellen, an denen es zählt, und die Moderation des Abends aus derselben Hand sind das, was die 131 Kilometer trägt. Für einen reinen DJ-Abend ist ein Anbieter vor Ort die vernünftigere Wahl — auch wenn diese Empfehlung gegen die eigene Buchung spricht.',
          en: 'Only if you want more than a DJ set. Saz or guitar played live at the moments that matter, and hosting the evening from the same person, are what carries the 131 kilometres. For a straightforward DJ evening, a provider based in Freiburg is the more sensible choice — even though that recommendation argues against the booking.',
          tr: 'Yalnızca DJ setinden fazlasını istiyorsanız. 131 kilometreyi değerli kılan, önemli anlarda canlı çalınan saz ya da gitar ile sunuculuğun aynı kişiden gelmesi. Sadece DJ istiyorsanız Freiburg’daki bir DJ daha mantıklı olabilir; bunu kendi rezervasyonumuz pahasına söylüyoruz.',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Freiburg mit live Saz, Gitarre und Moderation. Von Kaufhaus am Münsterplatz bis Schloss Ebnet. Jetzt anfragen.',
      tr: 'Freiburg düğün DJ’i: canlı saz, gitar ve sunuculuk. Münsterplatz’taki Kaufhaus’tan Schloss Ebnet’e. Tarihinizi sorun.',
      en: 'Wedding DJ in Freiburg with live saz, guitar and hosting, from the Kaufhaus on Münsterplatz to Schloss Ebnet. Enquire now.',
    },
    updatedAt: '2026-12-31',
  },
  {
    /** Tier 3 — siehe „Batch August 2026" im Dateikopf. */
    slug: 'konstanz',
    name: 'Konstanz',
    region: 'Baden-Württemberg',
    distanceKm: 124,
    population: 86845,
    priority: 2,
    turkishCommunity: false,
    nearby: ['friedrichshafen', 'villingen-schwenningen', 'ulm'],
    travel: {
      included: false,
      note: {
        de: 'Konstanz liegt mit rund 124 Kilometern deutlich außerhalb des 50-km-Radius mit inklusiver Anfahrt. Die Strecke wird offen im individuellen Angebot ausgewiesen; endet die Feier spät, gehört eine Übernachtung ehrlicherweise dazu und steht ebenfalls im Angebot – keine versteckten Aufschläge.',
        en: 'At around 124 kilometres, Konstanz is well outside the 50 km travel-included radius. The distance is itemised openly in your individual quote, and if the celebration ends late an overnight stay is the honest answer — it appears in the quote as well. No hidden surcharges.',
        tr: 'Yaklaşık 124 kilometreyle Konstanz, ücretsiz ulaşımın geçerli olduğu 50 km’lik yarıçapın epey dışında. Mesafe, size özel teklifte açıkça gösterilir; kutlama geç biterse konaklama dürüst çözümdür ve o da teklifte yer alır – gizli ek ücret yok.',
      },
    },
    venues: [
      {
        name: 'Neues Schloss Meersburg',
        kind: 'schloss',
        note: {
          de: 'Barocke Residenz der Konstanzer Fürstbischöfe mit Blick über den Bodensee – bekannt in der Region, liegt aber in Meersburg am gegenüberliegenden Ufer, nicht in Konstanz selbst.',
          en: 'A Baroque residence of the Konstanz prince-bishops overlooking the Bodensee — well known in the region, though it stands in Meersburg on the opposite bank, not in Konstanz itself.',
          tr: 'Konstanz prens-piskoposlarına ait, Bodensee manzaralı barok bir ikametgâh – bölgede tanınan bir yapı, ancak Konstanz’ın içinde değil, karşı kıyıdaki Meersburg’da bulunuyor.',
        },
      },
    ],
    intro: {
      de: 'Konstanz liegt am Bodensee, und die Grenze zur Schweiz verläuft mitten durch die Stadt. Bei Gästen von beiden Seiten lohnt ein Blick auf die Anreise. Der See erlaubt auch eine Feier am Ufer oder im Freien, mit dem Wasser im Blick. Gegenüber, in Meersburg, steht das Neue Schloss, einst barocke Residenz der Konstanzer Fürstbischöfe – nicht in Konstanz selbst, aber für Paare aus der Stadt in Reichweite.',
      en: 'Konstanz sits on the Bodensee, and the German-Swiss border runs straight through the city. If your guests come from both sides, check their routes. The lake also makes a celebration on the shore or outdoors possible, with the water in view. On the opposite bank, in Meersburg, stands the Neues Schloss, once a Baroque residence of the Konstanz prince-bishops – not in Konstanz itself, but within reach for couples from the city.',
      tr: 'Konstanz, Bodensee kıyısında; Almanya-İsviçre sınırı da şehrin tam ortasından geçiyor. Davetliler iki yakadan geliyorsa yol planına bakmakta yarar var. Göl, kıyıda ya da açık havada suya bakan bir kutlamaya da imkân veriyor. Karşı kıyıda, Meersburg’da, bir zamanlar Konstanz prens-piskoposlarına ait barok bir ikametgâh olan Neues Schloss duruyor – Konstanz’ın içinde değil, ama şehirdeki çiftler için ulaşılabilir mesafede.',
    },
    angle: {
      de: 'Am See ist die Technik die eigentliche Planungsarbeit: offenes Ufer, der Stromanschluss oft dutzende Meter entfernt im Gebäude, Wind vom Wasser und – wo Wohnbebauung ans Ufer grenzt – die Ruhezeiten der Gemeinde. Diese Fragen werden geklärt, bevor ein Termin zugesagt wird, Regenvariante inklusive. Dafür lohnen sich die 124 Kilometer: Angereist wird mit Puffer, damit Aufbau und Soundcheck längst stehen, wenn die ersten Gäste kommen. Die Strecke selbst steht offen im Angebot.',
      en: 'By the lake, the technical side is the real planning work: an open shore, power often dozens of metres away in the building, wind off the water, and quiet hours where housing borders the shore. That is settled before a date is confirmed, rain plan included. It is also what the 124 kilometres buy: arriving with a buffer, so setup and soundcheck are done before the first guests appear. The distance is itemised openly in the quote.',
      tr: 'Göl kenarında asıl planlama işi teknikte: açık bir kıyı, elektrik bağlantısı çoğu zaman binanın içinde onlarca metre uzakta, sudan gelen rüzgâr ve – kıyıda konut varsa – belediyenin sessizlik saatleri. Bu sorular tarih kesinleşmeden önce yanıtlanır; yağmur için B planı dahil. 124 kilometrenin karşılığı da bu: yola zaman payıyla çıkılır, ilk davetliler gelmeden kurulum ve ses kontrolü çoktan tamamlanır. Mesafe teklifte açıkça yazılır.',
    },
    faq: [
      {
        question: {
          de: 'Kommt bei der Entfernung nach Konstanz zur Anfahrt noch eine Übernachtung dazu?',
          en: 'Given the distance to Konstanz, does an overnight stay get added on top of the travel?',
          tr: 'Konstanz’ın uzaklığı düşünülünce, yol ücretine bir de konaklama ekleniyor mu?',
        },
        answer: {
          de: 'Wenn die Feier bis in die Nacht läuft, ja: 124 Kilometer direkt nach dem Abbau sind kein guter Abschluss eines Hochzeitstags. Fahrtstrecke und Übernachtung stehen dann als eigene Posten im schriftlichen Angebot, bevor Sie sich entscheiden. Ist die Übernachtung nicht nötig, taucht sie auch nicht auf.',
          en: 'If the celebration runs into the night, yes: 124 kilometres straight after packing down is no way to end a wedding day. The distance and the overnight stay then appear as separate lines in the written quote before you decide. If the overnight stay is not needed, it is not in there.',
          tr: 'Kutlama gece geç saatlere kadar sürüyorsa evet: toplama biter bitmez 124 kilometre yol, bir düğün gününün iyi bir kapanışı olmuyor. Yol mesafesi ve konaklama, siz karar vermeden önce yazılı teklifte ayrı kalemler olarak yer alır. Konaklama gerekmiyorsa teklifte de görünmez.',
        },
      },
      {
        question: {
          de: 'Wir feiern draußen am Seeufer – wie wird die Anlage dort aufgebaut?',
          en: 'We are celebrating outdoors on the lakeshore — how is the sound system set up there?',
          tr: 'Göl kıyısında açık havada kutlayacağız – ses sistemi orada nasıl kuruluyor?',
        },
        answer: {
          de: 'Anders als in einem Saal: statt zweier lauter Boxen Richtung Wasser stehen mehrere kleinere, leiser eingestellte Punkte entlang der Gästefläche – der Wind vom See dünnt den Ton sonst genau dort aus, wo moderiert wird. Vorab entschieden wird auch die Stromfrage: lange Zuleitung vom Gebäude oder leises Aggregat. Das steht im Angebot, nicht erst am Hochzeitstag.',
          en: 'Differently from a hall: instead of two loud speakers aimed at the water, several smaller, quieter points go along the guest area — otherwise the wind off the lake thins the sound exactly where the hosting happens. The power question is settled in advance too: a long cable run from the building, or a quiet generator. That belongs in the quote, not on the wedding day.',
          tr: 'Salondan farklı olarak: suya dönük iki güçlü hoparlör yerine, davetli alanı boyunca daha küçük ve daha kısık ayarlanmış birkaç nokta kurulur – yoksa gölden gelen rüzgâr sesi tam da konuşmaların yapıldığı yerde dağıtır. Elektrik sorusu da önceden karara bağlanır: binadan uzun bir hat mı çekilecek, yoksa sessiz bir jeneratör mü. Bu, düğün gününde değil, teklifte belli olur.',
        },
      },
      {
        question: {
          de: 'Unsere Location liegt in Meersburg am anderen Ufer – ist das ein Problem?',
          en: 'Our venue is in Meersburg on the other side of the lake — is that a problem?',
          tr: 'Mekânımız gölün karşı kıyısında, Meersburg’da – bu sorun olur mu?',
        },
        answer: {
          de: 'Nein, aber der Weg gehört in den Zeitplan: Rund um den Überlinger See zu fahren dauert deutlich länger als die Überfahrt mit der Autofähre Konstanz–Meersburg. Welche Variante gerechnet wird, steht vor dem Tag fest – mit Puffer, damit Aufbau und Soundcheck stehen, bevor die ersten Gäste da sind, auch die aus der Schweiz.',
          en: 'No, but the route belongs in the schedule: driving around the Überlinger See takes considerably longer than the Konstanz–Meersburg car ferry. Which option is planned for is settled before the day — with a buffer, so setup and soundcheck are done before the first guests arrive, including those coming from Switzerland.',
          tr: 'Hayır, ama ulaşım zaman planının bir parçası: Überlinger See’nin etrafından dolaşmak, Konstanz–Meersburg araba feribotuyla geçmekten belirgin şekilde uzun sürüyor. Hangi seçeneğin hesaplandığı günden önce bellidir – kurulum ve ses kontrolü, İsviçre’den gelenler dahil ilk davetliler gelmeden bitecek şekilde zaman payıyla.',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Konstanz und am Bodensee. Seeufer mit Wind, langen Stromwegen und Regenplan wird vorab geklärt. Jetzt anfragen.',
      tr: 'Konstanz ve Bodensee düğün DJ’i. Kıyıda rüzgâr, uzun elektrik hattı ve yağmur planı tarih kesinleşmeden konuşulur.',
      en: 'Wedding DJ in Konstanz on Lake Constance. Wind, long power runs and a rain plan for the shore are settled in advance.',
    },
    updatedAt: '2026-12-31',
  },
  {
    /** Tier 3 — siehe „Batch August 2026" im Dateikopf. */
    slug: 'friedrichshafen',
    name: 'Friedrichshafen',
    region: 'Baden-Württemberg',
    // Mit Zusatz 64 Zeichen (de) — Kurzform, Keyword vorn.
    metaTitle: {
      de: 'Hochzeits-DJ Friedrichshafen – DJ & Moderator | DJ Veys',
      tr: "Düğün DJ'i Friedrichshafen – DJ & sunucu | DJ Veys",
      en: 'Wedding DJ Friedrichshafen – DJ & Host | DJ Veys',
    },
    distanceKm: 127,
    population: 62798,
    priority: 2,
    turkishCommunity: false,
    nearby: ['konstanz', 'ulm'],
    travel: {
      included: false,
      note: {
        de: 'Friedrichshafen liegt mit rund 127 Kilometern Luftlinie deutlich außerhalb der anfahrtskostenfreien 50-km-Zone. Die Strecke wird im schriftlichen Angebot einzeln ausgewiesen – kein versteckter Aufschlag. Endet die Feier spät, ist eine Übernachtung meist die ehrlichere Lösung als die Rückfahrt mitten in der Nacht; auch sie steht dann offen im Angebot.',
        en: 'At around 127 kilometres, Friedrichshafen is well outside the 50 km travel-included zone. The distance is itemised separately in the written quote — no hidden surcharge. If the celebration runs late, an overnight stay is usually the more honest solution than driving back in the middle of the night; that too appears openly in the quote.',
        tr: 'Yaklaşık 127 kilometreyle Friedrichshafen, ücretsiz ulaşımın geçerli olduğu 50 km’lik bölgenin epey dışında. Mesafe, yazılı teklifte ayrı bir kalem olarak gösterilir — gizli ek ücret yok. Kutlama geç saatlere uzuyorsa, gece yarısı geri dönmek yerine bir gecelik konaklama genelde daha dürüst bir çözüm; o da teklifte açıkça yer alır.',
      },
    },
    // TODO(kunde): keine Hochzeitslocation im Recherche-Pass verifiziert —
    // siehe docs/SEO-CITY-STRATEGY.md. Lieber leer als erfunden.
    venues: [],
    intro: {
      de: 'Friedrichshafen liegt am Nordufer des Bodensees und verdankt seinen Ruf der Luftfahrt: Hier wurden die Zeppeline gebaut, das Zeppelin Museum hält diese Geschichte bis heute wach. Wer draußen am Wasser feiert, sollte Wind vom See und kühlere Nächte einplanen. Legen Sie auch fest, wann die Musik nach drinnen wechselt. Was am Ufer erlaubt ist, wird direkt mit dem Veranstaltungsort geklärt, nicht pauschal angenommen.',
      en: 'Friedrichshafen sits on the northern shore of Lake Constance and owes its reputation to aviation: the Zeppelins were built here, and the Zeppelin Museum keeps that history present. If you celebrate outdoors by the water, plan for wind off the lake and cooler nights. Decide too when the music moves indoors. What is permitted on the shore is settled directly with the venue, never assumed.',
      tr: 'Friedrichshafen, Bodensee’nin kuzey kıyısında yer alıyor ve ününü havacılığa borçlu: Zeppelinler burada üretildi, Zeppelin Museum bu tarihi bugün de canlı tutuyor. Su kenarında açık havada kutlayacaksanız gölden gelen rüzgârı ve serin geceleri hesaba katın. Müziğin ne zaman içeri alınacağını da belirleyin. Kıyıda nelere izin verildiği ise peşinen varsayılmaz, doğrudan mekânla netleştirilir.',
    },
    angle: {
      de: 'Friedrichshafen ist Messestadt und Seestadt zugleich. Gebucht werden können die Hochzeit am Samstag und der Firmenabend unter der Woche. Anlage, Aufbau und Person sind in beiden Fällen dieselben – wer im Vorgespräch am Tisch sitzt, steht abends auch am Pult. Was ein Abend am Wasser darüber hinaus verlangt, ist vor allem Planung: Aufbau mit Puffer und ein vereinbarter Zeitpunkt, an dem der Ton nach drinnen wechselt.',
      en: 'Friedrichshafen is a trade-fair town and a lakeside town at once. You can book a Saturday wedding or a midweek corporate evening. The rig, the setup and the person are the same in either case – whoever sits at the planning table also stands behind the booth that night. Beyond that, an evening by the water is mostly planning: setup with a buffer, and an agreed moment when the sound moves indoors.',
      tr: 'Friedrichshafen hem fuar hem göl kenti. Cumartesi düğün için de, hafta içi şirket akşamı için de ayarlanabilir. Her iki durumda da ses sistemi, kurulum ve kişi aynı – ön görüşmede masada oturan, akşam da kabinin başında duruyor. Su kenarındaki bir akşamın bunun ötesinde istediği şey ise planlama: pay bırakan bir kurulum ve sesin içeri alınacağı, önceden kararlaştırılmış bir saat.',
    },
    faq: [
      {
        question: {
          de: 'Kommt für Friedrichshafen eine Übernachtung dazu oder fahren Sie nach der Feier zurück nach Stuttgart?',
          en: 'Does Friedrichshafen mean an overnight stay, or do you drive back to Stuttgart after the celebration?',
          tr: 'Friedrichshafen için bir gecelik konaklama gerekiyor mu, yoksa kutlamadan sonra Stuttgart’a geri mi dönüyorsunuz?',
        },
        answer: {
          de: 'Beides ist möglich, und beides steht im schriftlichen Angebot. Die rund 127 Kilometer liegen außerhalb der 50-km-Inklusivzone, die Anfahrt wird deshalb als eigener Posten ausgewiesen. Endet der Abend spät, wird die Übernachtung gleich mitkalkuliert – Sie entscheiden vor der Zusage, nicht danach.',
          en: 'Either is possible, and both appear in the written quote. The roughly 127 kilometres fall outside the 50 km included zone, so travel is itemised as its own line. If the evening runs late, the overnight stay is costed in alongside it — you decide before you commit, not afterwards.',
          tr: 'İkisi de mümkün ve ikisi de yazılı teklifte yer alıyor. Yaklaşık 127 kilometre, ücretsiz ulaşımın geçerli olduğu 50 km’lik bölgenin dışında; bu yüzden ulaşım ayrı bir kalem olarak gösterilir. Akşam geç biterse konaklama da baştan hesaba katılır — kararı onay vermeden önce verirsiniz, sonradan değil.',
        },
      },
      {
        question: {
          de: 'Wie planen Sie in Friedrichshafen einen Abend, der draußen am See beginnt und drinnen weitergeht?',
          en: 'How do you plan an evening in Friedrichshafen that starts outdoors by the lake and continues indoors?',
          tr: 'Friedrichshafen’de göl kenarında başlayıp içeride devam eden bir akşamı nasıl planlıyorsunuz?',
        },
        answer: {
          de: 'Mit einer festen Uhrzeit statt mit Bauchgefühl. Über dem Wasser trägt der Schall weiter als im Saal, und der Wind vom See kann abends auffrischen – beides wird vorab mit der Location besprochen, samt der Frage, welche Auflagen dort gelten. Daraus entsteht ein Zeitpunkt für den Wechsel nach drinnen, den alle kennen, bevor der Abend anfängt.',
          en: 'With a fixed time rather than a gut feeling. Sound carries further over water than inside a hall, and the wind off the lake can pick up in the evening — both are discussed with the venue beforehand, along with the question of which rules apply there. Out of that comes an agreed time for the move indoors that everyone knows before the evening starts.',
          tr: 'İçgüdüyle değil, net bir saatle. Su üzerinde ses kapalı bir salondakinden daha uzağa taşınır ve gölden gelen rüzgâr akşama doğru sertleşebilir — ikisi de önceden mekânla konuşulur, orada hangi kuralların geçerli olduğu sorusuyla birlikte. Böylece içeri geçiş için, akşam başlamadan herkesin bildiği bir saat belirlenir.',
        },
      },
      {
        question: {
          de: 'Übernehmen Sie in Friedrichshafen auch Firmenfeiern und Abendveranstaltungen?',
          en: 'Do you also take on corporate parties and evening events in Friedrichshafen?',
          tr: 'Friedrichshafen’de şirket kutlamaları ve akşam etkinlikleri de üstleniyor musunuz?',
        },
        answer: {
          de: 'Ja. Ton- und Lichttechnik, Aufbau und Moderation sind dieselben wie bei einer Hochzeit, nur der Ablauf ist ein anderer – Begrüßung, Programmpunkte und Musik richten sich nach dem Zeitplan des Unternehmens. Fällt der Abend in eine Messewoche, wird der Aufbau so gelegt, dass er dem Tagesprogramm nicht in die Quere kommt.',
          en: 'Yes. The sound and lighting, the setup and the hosting are the same as at a wedding — only the running order differs, with the welcome, programme slots and music built around the company schedule. If the evening falls in a trade-fair week, setup is scheduled so it does not collide with the daytime programme.',
          tr: 'Evet. Ses ve ışık ekipmanı, kurulum ve sunuculuk bir düğündekiyle aynı; yalnızca akış farklı: karşılama, program başlıkları ve müzik şirketin zaman planına göre düzenlenir. Akşam bir fuar haftasına denk geliyorsa kurulum, gündüz programıyla çakışmayacak şekilde planlanır.',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Friedrichshafen. Abend am Bodensee mit festem Zeitpunkt für den Wechsel nach drinnen. Jetzt Termin anfragen.',
      tr: 'Friedrichshafen düğün DJ’i. Göl kenarında başlayan akşamda içeri geçiş saati önceden belirlenir. Tarihinizi sorun.',
      en: 'Wedding DJ in Friedrichshafen. For evenings by Lake Constance, the move indoors is timed in advance. Check your date.',
    },
    updatedAt: '2026-12-31',
  },
  {
    /**
     * Batch August 2026, Nachtrag (2026-08-16): vom Kunden ausdrücklich
     * angefragte Abdeckung — „auch wer in Villingen-Schwenningen sucht,
     * soll fündig werden". `distanceKm` per Haversine (48.0606, 8.4594),
     * dieselbe Rechnung wie beim übrigen Batch.
     */
    slug: 'villingen-schwenningen',
    name: 'Villingen-Schwenningen',
    region: 'Baden-Württemberg',
    // Der Doppelname sprengt das Titel-Template (de 71 Zeichen — Google
    // kappt bei ~60): kurzer Ersatz ohne den Zusatz, Keyword vorn.
    metaTitle: {
      de: 'Hochzeits-DJ Villingen-Schwenningen | DJ Veys',
      tr: "Düğün DJ'i Villingen-Schwenningen | DJ Veys",
      en: 'Wedding DJ Villingen-Schwenningen | DJ Veys',
    },
    distanceKm: 96,
    // TODO(kunde): Einwohnerzahl (~85–90 Tsd. laut Stadtverwaltung) vor
    // Veröffentlichung einer konkreten Zahl verifizieren — bis dahin null,
    // dieselbe Regel wie bei Böblingen.
    population: null,
    priority: 2,
    turkishCommunity: false,
    nearby: ['tuebingen', 'konstanz', 'freiburg', 'offenburg'],
    travel: {
      included: false,
      note: {
        de: 'Villingen-Schwenningen liegt mit rund 96 Kilometern Luftlinie außerhalb der anfahrtskostenfreien 50-km-Zone. Die Strecke über die A81 wird im schriftlichen Angebot als eigener Posten ausgewiesen. Bei Feiern bis in die frühen Morgenstunden steht eine Übernachtung ebenfalls vorab im Angebot – nicht hinterher auf der Rechnung.',
        en: 'At roughly 96 kilometres as the crow flies, Villingen-Schwenningen is outside the 50 km travel-included zone. The drive down the A81 is itemised as its own line in the written quote. For celebrations running into the early hours, an overnight stay is likewise quoted up front — not added to the invoice afterwards.',
        tr: 'Villingen-Schwenningen, kuş uçuşu yaklaşık 96 kilometreyle ücretsiz ulaşımın geçerli olduğu 50 km’lik bölgenin dışında. A81 üzerinden yol, yazılı teklifte ayrı bir kalem olarak gösterilir. Sabahın erken saatlerine uzayan kutlamalarda konaklama da önceden teklifte yer alır – sonradan faturada değil.',
      },
    },
    // TODO(kunde): keine Hochzeitslocation verifiziert — lieber leer als
    // erfunden, dieselbe Regel wie bei Offenburg und Friedrichshafen.
    venues: [],
    intro: {
      de: 'Villingen-Schwenningen ist eine Stadt mit zwei Kernen: das badische Villingen mit seiner mittelalterlichen Altstadt und das württembergische Schwenningen, das mit der Uhrenindustrie groß wurde – erst 1972 wurden beide eine Stadt. Auch die Gemeinden der Baar dazwischen kommen als Feierort in Frage. Die größte Stadt des Schwarzwald-Baar-Kreises liegt dabei auf gut 700 Metern – die Abende sind hier auch im Sommer spürbar kühler als im Neckartal.',
      en: 'Villingen-Schwenningen is a city with two centres: Villingen on the Baden side with its medieval old town, and Schwenningen on the Württemberg side, which grew up with the clock industry – the two only became one city in 1972. The Baar villages in between are an option for the celebration too. The largest city of the Schwarzwald-Baar district also sits at a good 700 metres – evenings here are noticeably cooler than in the Neckar valley, even in summer.',
      tr: 'Villingen-Schwenningen iki çekirdekli bir şehir: Baden tarafında ortaçağdan kalma eski merkeziyle Villingen, Württemberg tarafında ise saat sanayisiyle büyüyen Schwenningen – ikisi ancak 1972’de tek şehir oldu. Kutlama yeri olarak aradaki Baar beldeleri de düşünülebilir. Schwarzwald-Baar ilçesinin en büyük şehri üstelik 700 metrenin üzerinde kurulu – akşamlar burada yazın bile Neckar vadisinden hissedilir ölçüde serin geçiyor.',
    },
    angle: {
      de: 'Die erste Planungsfrage lautet hier oft: Villingen oder Schwenningen? Zwei Zentren, zwei Sorten Säle, dazwischen die Hallen der Baar-Gemeinden – welcher Raum es wird, ändert an Anlage, Aufbau und Person nichts, denn die Technik reist komplett mit und hängt nicht davon ab, was der Saal vor Ort hergibt. Die rund 96 Kilometer ab Stuttgart stehen offen im Angebot; geplant wird die Feier mit denselben Vorgesprächen wie eine im Kessel.',
      en: 'The first planning question here is often: Villingen or Schwenningen? Two centres, two kinds of hall, plus the venues of the Baar villages in between — whichever room it ends up being changes nothing about the rig, the setup or the person, because the equipment travels along in full and does not depend on what the hall happens to own. The roughly 96 kilometres from Stuttgart are itemised openly in the quote; the celebration is planned with the same preparatory calls as one in Stuttgart itself.',
      tr: 'Buradaki ilk planlama sorusu çoğu zaman şu: Villingen mi, Schwenningen mi? İki merkez, iki tür salon, arada da Baar beldelerinin düğün salonları – hangisi seçilirse seçilsin ses sistemi, kurulum ve kişi değişmez; çünkü ekipman eksiksiz birlikte gelir, salonun kendi imkânlarına bağlı kalmaz. Stuttgart’tan yaklaşık 96 kilometre teklifte açıkça yazılıdır; kutlama, Stuttgart’taki bir düğünle aynı ön görüşmelerle planlanır.',
    },
    faq: [
      {
        question: {
          de: 'Kommen Sie aus Stuttgart nach Villingen-Schwenningen – und was kostet die Anfahrt?',
          en: 'Do you come from Stuttgart to Villingen-Schwenningen – and what does the travel cost?',
          tr: 'Stuttgart’tan Villingen-Schwenningen’e geliyor musunuz – yol ücreti ne kadar tutuyor?',
        },
        answer: {
          de: 'Ja, die Strecke über die A81 gehört zum Einzugsgebiet. Die rund 96 Kilometer Luftlinie liegen außerhalb der 50-km-Inklusivzone, deshalb wird die Anfahrt im schriftlichen Angebot als eigener Posten ausgewiesen – vor der Zusage, nicht danach. Am Programm selbst ändert die Entfernung nichts.',
          en: 'Yes – the run down the A81 is part of the service area. The roughly 96 kilometres as the crow flies fall outside the 50 km included zone, so travel is itemised as its own line in the written quote – before you commit, not after. The distance changes nothing about the programme itself.',
          tr: 'Evet, A81 üzerinden bu güzergâh hizmet bölgesine dahil. Kuş uçuşu yaklaşık 96 kilometre, ücretsiz ulaşımın geçerli olduğu 50 km’lik bölgenin dışında kaldığı için yol, yazılı teklifte ayrı bir kalem olarak gösterilir – onay vermeden önce, sonradan değil. Mesafe programın kendisini değiştirmez.',
        },
      },
      {
        question: {
          de: 'Villingen oder Schwenningen – macht das für Technik und Ablauf einen Unterschied?',
          en: 'Villingen or Schwenningen – does it make a difference for the equipment and the running order?',
          tr: 'Villingen mi, Schwenningen mi – teknik ve akış açısından fark eder mi?',
        },
        answer: {
          de: 'Für die Feier selbst nicht, für die Vorbereitung schon. Die Anlage ist in beiden Stadtbezirken dieselbe, weil sie komplett mitgebracht wird. Was sich unterscheidet, sind die Räume: Altstadtnahe Säle in Villingen stellen andere Fragen an Zufahrt und Aufbauzeit als Hallen in Schwenningen oder in den Baar-Gemeinden. Das wird im Vorgespräch mit der Location geklärt – nicht am Abend selbst.',
          en: 'Not for the celebration itself, but yes for the preparation. The rig is the same in both districts, because it is brought along in full. What differs is the rooms: halls near Villingen’s old town ask different questions about access and setup time than venues in Schwenningen or the Baar villages. Exactly that is settled with the venue in the planning call – not on the night.',
          tr: 'Kutlamanın kendisi için değil, hazırlık için eder. Ses sistemi iki yakada da aynıdır, çünkü eksiksiz olarak birlikte getirilir. Farklılaşan şey mekânlar: Villingen’in eski şehrine yakın salonlar, giriş ve kurulum süresi konusunda Schwenningen’deki ya da Baar beldelerindeki salonlardan farklı sorular sorar. İşte tam bu, akşamın kendisinde değil, mekânla yapılan ön görüşmede netleştirilir.',
        },
      },
      {
        question: {
          de: 'Auf der Baar kann es früh im Jahr und spät im Herbst schneien – ändert das etwas an der Planung?',
          en: 'On the Baar plateau it can snow early and late in the year – does that change the planning?',
          tr: 'Baar platosunda yılın erken ve geç aylarında kar yağabiliyor – bu planlamayı değiştirir mi?',
        },
        answer: {
          de: 'An der Feier nichts, an der Anreise ja: Auf die Hochebene wird bei Schneegefahr mit größerem Zeitpuffer gefahren als ins Neckartal. Aufbau und Soundcheck sind ohnehin lange vor dem ersten Gast abgeschlossen – ein früherer Start ist eine Planungsnotiz, keine Zusatzkosten.',
          en: 'Nothing about the celebration, but yes about the journey: when snow is possible, the drive up to the plateau is scheduled with a bigger time buffer than a run into the Neckar valley. Setup and soundcheck are finished long before the first guest arrives anyway – an earlier start is a planning note, not an extra cost.',
          tr: 'Kutlamada hiçbir şeyi, yolculukta ise evet: Kar ihtimali varsa platoya Neckar vadisine göre daha büyük bir zaman payıyla yola çıkılır. Kurulum ve ses denemesi zaten ilk misafirden çok önce bitmiş olur – daha erken yola çıkmak bir planlama notudur, ek bir masraf değil.',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Villingen-Schwenningen und auf der Baar. Komplette Technik reist mit, Anreise mit Winterpuffer. Jetzt anfragen.',
      tr: 'Villingen-Schwenningen ve Baar düğün DJ’i. Ekipman eksiksiz gelir, kışın yol için zaman payı bırakılır.',
      en: 'Wedding DJ in Villingen-Schwenningen and the Baar. The full rig travels, with a winter time buffer for the drive.',
    },
    updatedAt: '2026-12-31',
  },
  {
    /**
     * Batch August 2026, Nachtrag (2026-08-16): vom Kunden ausdrücklich
     * angefragte Abdeckung — „auch wer in Lahr sucht, soll fündig werden".
     * Amtlich „Lahr/Schwarzwald"; Anzeigename bewusst kurz, der volle Name
     * steht in der Prosa. `distanceKm` per Haversine (48.3403, 7.8712).
     */
    slug: 'lahr',
    name: 'Lahr',
    region: 'Baden-Württemberg',
    distanceKm: 108,
    // TODO(kunde): Einwohnerzahl (~47–49 Tsd. laut Stadtverwaltung) vor
    // Veröffentlichung einer konkreten Zahl verifizieren — bis dahin null.
    population: null,
    priority: 2,
    turkishCommunity: false,
    nearby: ['offenburg', 'freiburg', 'baden-baden', 'karlsruhe'],
    travel: {
      included: false,
      note: {
        de: 'Lahr liegt mit rund 108 Kilometern Luftlinie außerhalb der anfahrtskostenfreien 50-km-Zone. Über die A5 ist die Stadt gut erreichbar; die Strecke wird im schriftlichen Angebot einzeln ausgewiesen. Endet die Feier spät, steht eine Übernachtung ebenfalls vorab im Angebot – kein Posten davon taucht erst auf der Rechnung auf.',
        en: 'At roughly 108 kilometres as the crow flies, Lahr is outside the 50 km travel-included zone. The city is easy to reach via the A5; the distance is itemised separately in the written quote. If the celebration ends late, an overnight stay is likewise quoted up front — none of it first appears on the invoice.',
        tr: 'Lahr, kuş uçuşu yaklaşık 108 kilometreyle ücretsiz ulaşımın geçerli olduğu 50 km’lik bölgenin dışında. A5 üzerinden şehre ulaşım kolay; mesafe yazılı teklifte ayrı olarak gösterilir. Kutlama geç bitiyorsa konaklama da önceden teklifte yer alır – hiçbir kalem ilk kez faturada ortaya çıkmaz.',
      },
    },
    // TODO(kunde): keine Hochzeitslocation verifiziert — lieber leer als
    // erfunden, dieselbe Regel wie bei Offenburg und Friedrichshafen.
    venues: [],
    intro: {
      de: 'Lahr – amtlich Lahr/Schwarzwald – liegt in der südlichen Ortenau zwischen Rheinebene und Schwarzwaldrand, direkt an der A5 zwischen Offenburg und Freiburg. Überregional bekannt ist die Stadt für die Chrysanthema, die den Herbst in ein Blumenfest verwandelt. Auch Hallen und Höfe der umliegenden Gemeinden zwischen Reben und Waldrand kommen in Frage.',
      en: 'Lahr – officially Lahr/Schwarzwald – sits in the southern Ortenau between the Rhine plain and the edge of the Black Forest, right on the A5 between Offenburg and Freiburg. Beyond the region the town is known for the Chrysanthema, which turns its autumn into a flower festival. Halls and courtyards in the surrounding villages between vineyards and forest edge are also an option.',
      tr: 'Lahr – resmî adıyla Lahr/Schwarzwald – güney Ortenau’da, Ren ovasıyla Karaorman eteği arasında, Offenburg ile Freiburg arasındaki A5 otoyolunun hemen üzerinde yer alıyor. Şehir, sonbaharı bir çiçek festivaline çeviren Chrysanthema ile bölge dışında da tanınıyor. Bağlarla orman kenarı arasındaki beldelerin salon ve avluları da düşünülebilir.',
    },
    angle: {
      de: 'Halle im Ortsteil, Winzerhof oder Bürgerhaus: Fragen Sie rund um Lahr zuerst, ob der Raum eine Anlage hat. Fehlt sie, ist das kein Problem. Ton, Licht und Mikrofone reisen komplett aus Stuttgart mit und werden auf den Raum eingemessen, statt zu hoffen, was vor Ort steht. Die Anfahrt steht als eigener Posten im Angebot – zusammen mit allem anderen, bevor Sie zusagen.',
      en: 'Village hall, winegrower’s courtyard or community house: around Lahr, ask first whether the room has a sound system. If not, that is no problem: sound, lighting and microphones travel along in full from Stuttgart and are tuned to the room, instead of hoping for whatever is on site. Travel appears as its own line in the quote – together with everything else, before you say yes.',
      tr: 'Belde salonu, bağcı avlusu ya da halk evi: Lahr çevresinde önce mekânda ses sistemi olup olmadığını sorun. Yoksa sorun değil: ses, ışık ve mikrofonlar Stuttgart’tan eksiksiz gelir ve mekâna göre ayarlanır; yerinde ne bulunacağına bel bağlanmaz. Yol da teklifte ayrı bir kalem olarak yazılıdır – onay vermeden önce, diğer her şeyle birlikte.',
    },
    faq: [
      {
        question: {
          de: 'Lohnt sich ein DJ aus Stuttgart für eine Feier in Lahr – oder wird die Anfahrt zu teuer?',
          en: 'Is a DJ from Stuttgart worth it for a celebration in Lahr — or does the travel get too expensive?',
          tr: 'Lahr’daki bir kutlama için Stuttgart’tan DJ getirmeye değer mi – yol masrafı çok mu tutar?',
        },
        answer: {
          de: 'Die Anfahrt ist eine klar bezifferte Position, kein Kostenrisiko: Die rund 108 Kilometer liegen außerhalb der 50-km-Inklusivzone und stehen als eigener Posten im schriftlichen Angebot, bei sehr späten Feiern zusammen mit einer Übernachtung. Was Sie dafür bekommen, ist an jedem Ort gleich – dieselbe Anlage, dieselbe Vorbereitung, dieselbe Person am Pult.',
          en: 'Travel is a clearly priced line item, not a cost risk: the roughly 108 kilometres fall outside the 50 km included zone and appear as their own position in the written quote — together with an overnight stay for very late celebrations. What you get for it is the same in every town: the same rig, the same preparation, the same person behind the booth.',
          tr: 'Yol, bir maliyet riski değil, net rakamla yazılmış bir kalemdir: yaklaşık 108 kilometre, 50 km’lik ücretsiz bölgenin dışında kalır ve yazılı teklifte ayrı bir kalem olarak yer alır – çok geç biten kutlamalarda konaklamayla birlikte. Karşılığında aldığınız şey her yerde aynıdır: aynı ses sistemi, aynı hazırlık, kabinin başında aynı kişi.',
        },
      },
      {
        question: {
          de: 'Unsere Halle im Umland hat keine eigene Technik – reicht Ihre Anlage für den Raum?',
          en: 'Our hall outside town has no equipment of its own — is your rig enough for the room?',
          tr: 'Çevre beldedeki salonumuzun kendi ses düzeni yok – sizin sisteminiz salona yeter mi?',
        },
        answer: {
          de: 'Dafür ist sie da. Ton, Licht und Funkmikrofone kommen komplett mit und werden auf Größe und Akustik des Raums abgestimmt – vom Bürgerhaus bis zur Weinguthalle. Vorab werden mit der Location nur zwei Dinge geklärt: Strom und Zufahrt. Eine Anlage vor Ort ist nie Voraussetzung.',
          en: 'That is what it is for. Sound, lighting and wireless microphones all come along and are matched to the size and acoustics of the room — from a community house to a winery hall. Only two things are clarified with the venue in advance: power and access. Equipment on site is never a requirement.',
          tr: 'Zaten bunun için var. Ses, ışık ve telsiz mikrofonlar eksiksiz gelir ve salonun büyüklüğüyle akustiğine göre ayarlanır – halk evinden bağ evi salonuna kadar. Mekânla önceden yalnızca iki şey netleştirilir: elektrik ve araç girişi. Mekânda hazır bir ses düzeni hiçbir zaman şart değildir.',
        },
      },
      {
        question: {
          de: 'Kommen Sie auch in die Gemeinden rund um Lahr – etwa Friesenheim, Seelbach oder Ettenheim?',
          en: 'Do you also come to the villages around Lahr — Friesenheim, Seelbach or Ettenheim, say?',
          tr: 'Lahr çevresindeki beldelere de geliyor musunuz – örneğin Friesenheim, Seelbach ya da Ettenheim’a?',
        },
        answer: {
          de: 'Ja – für die Anfahrt zählt die Strecke, nicht der Ortsname. Ob die Feier in Lahr selbst, in Friesenheim oder weiter Richtung Ettenheim stattfindet, verschiebt das Angebot um wenige Kilometer, mehr nicht. Geben Sie bei der Anfrage einfach den Ort der Location an, dann steht die genaue Strecke im Angebot.',
          en: 'Yes — for travel it is the distance that counts, not the place name. Whether the celebration is in Lahr itself, in Friesenheim or further towards Ettenheim shifts the quote by a few kilometres, nothing more. Just name the venue’s village in your enquiry and the exact distance appears in the quote.',
          tr: 'Evet – yol için önemli olan mesafedir, yer adı değil. Kutlamanın Lahr’ın kendisinde, Friesenheim’da ya da Ettenheim yönünde olması teklifi yalnızca birkaç kilometre oynatır, o kadar. Talebinizde mekânın bulunduğu beldeyi yazmanız yeterli; kesin mesafe teklifte yer alır.',
        },
      },
    ],
    metaDescription: {
      de: 'Hochzeits-DJ in Lahr und Umgebung. Ton, Licht und Funkmikrofone für Bürgerhaus, Winzerhof oder Ortsteilhalle. Jetzt anfragen.',
      tr: 'Lahr ve çevresi düğün DJ’i. Halk evi, bağcı avlusu ya da belde salonu için ses, ışık ve telsiz mikrofon birlikte gelir.',
      en: 'Wedding DJ in and around Lahr. Sound, lighting and wireless microphones for village halls and winery courtyards.',
    },
    updatedAt: '2026-12-31',
  },
];

export interface PublishedCity extends City {
  /**
   * Locales this specific city page actually ships real, translated prose
   * for — computed once here via `getReadyLocalesForCity()` so
   * `generateStaticParams`, hreflang and `src/app/sitemap.ts` (which imports
   * `cities` and reads `city.locales`) can never disagree with each other.
   * Never `[]`: German prose is mandatory, so every published city has at
   * least `['de']`.
   */
  locales: Locale[];
}

/**
 * THE published, page/sitemap-facing city list. Only `priority <= 2`
 * entries, each enriched with the locales it genuinely has prose for.
 *
 * `src/app/sitemap.ts` (SEO agent's file) imports this exact export and
 * expects `{ slug: string; locales?: Locale[] }[]` — defaulting to every
 * configured locale when `locales` is missing. Never remove the `locales`
 * field or widen it beyond `getReadyLocalesForCity()`'s result: that's
 * exactly how 33 non-existent city URLs (priority-3 cities × all locales,
 * and every city × ku/fr/es) ended up in the sitemap before this fix.
 */
export const cities: PublishedCity[] = allCityEntries
  .filter((c) => c.priority <= 2)
  .map((c) => ({ ...c, locales: getReadyLocalesForCity(c) }))
  .filter((c) => c.locales.length > 0);

/** Alias kept for readability at call sites — identical to `cities`. */
export function getAllCities(): PublishedCity[] {
  return cities;
}

export function getCityBySlug(slug: string): PublishedCity | undefined {
  return cities.find((c) => c.slug === slug);
}

/** Löst `city.nearby`-Slugs zu echten, ausgespielten Städten auf (max. `limit`). */
export function getNearbyCities(city: City, limit = 4): PublishedCity[] {
  return city.nearby
    .map((slug) => getCityBySlug(slug))
    .filter((c): c is PublishedCity => Boolean(c))
    .slice(0, limit);
}
