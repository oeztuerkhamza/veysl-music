import { localeTags, type Locale } from '@/i18n/routing';
import type { LocalFact } from './local-facts';

/**
 * Zielstädte der Türkisch-Nische: „Türkischer DJ {Stadt}" für die großen
 * Städte außerhalb der Kernregion — in Deutschland die sieben aus
 * `site.germanyCities`, im Ausland die Hauptstadt und eine weitere große
 * Stadt je Land aus `site.europeCountries`.
 * Route: `/tuerkischer-dj/[stadt]` (siehe `src/i18n/routing.ts`).
 *
 * ENTSCHEIDUNG DES BETREIBERS, 2026-10-16. Bis dahin galt das Gegenteil, und
 * zwar ausdrücklich dokumentiert: kein `/tuerkischer-dj/[stadt]`-Cluster
 * (routing.ts), keine europäischen Stadtseiten (docs/SEO-EUROPE-STRATEGY.md
 * §1), weil Seiten für Orte ohne belegbare lokale Substanz Doorway-Pages
 * wären. Der Betreiber will trotzdem, dass Menschen, die dort nach einem
 * türkischen DJ suchen, ihn finden. Dieses File setzt das um und hält die
 * Risiken so klein, wie es ehrlich geht:
 *
 *  - **Kein Track-Record, den es nicht gibt.** `verified` ist `true` für genau
 *    eine Stadt: Wien (`site.verifiedInternational`, Instagram-Highlight
 *    „Viyana"). Überall sonst heißt es „buchbar" und „wir reisen an", nie
 *    „regelmäßig gebucht", nie eine Referenz-Location, nie eine Zahl.
 *  - **Kein Lokal-Pack-Versprechen.** Das Markup trägt `areaServed: City`,
 *    die Texte sagen offen, dass DJ Veys in Stuttgart sitzt und anreist.
 *  - **Jede Seite hat eigenen Text.** `intro`, `route` und `faq` sind je Stadt
 *    geschrieben, nicht aus einer Vorlage mit getauschtem Namen erzeugt. Wo
 *    es keine nennenswerte türkische Community gibt (Rom, Madrid, Oslo …),
 *    steht das auch so da: Dort geht es um Destination Weddings und
 *    deutsch-türkische Paare mit Gästen, die einfliegen — nicht um eine
 *    Diaspora, die es nicht gibt.
 *  - **Nichts Nachprüfbares erfunden.** Stadtteile und Gemeinschaften nur,
 *    wo sie allgemein bekannt sind; sonst qualitativ. Keine Einwohnerzahlen,
 *    keine Prozentwerte. Sperrzeiten, Säle und Wege stehen nur in `local`,
 *    dort je mit nachgelesener Quelle und nie als Referenz.
 *  - **Abschaltbar.** `published: false` nimmt eine Stadt aus Sitemap,
 *    Static-Params und allen Links; `hasDestinationProse()` hält eine Stadt
 *    zurück, deren Texte zu dünn sind. Zeigt die Search Console „Gecrawlt –
 *    nicht indexiert" für viele dieser Seiten, ist das der Hebel.
 *
 * Nur de/tr/en (`TURKISH_DJ_SUPPORTED_LOCALES`): eine Nische, ein Schalter.
 */

export const DESTINATION_LOCALES = ['de', 'tr', 'en'] as const;
export type DestinationLocale = (typeof DESTINATION_LOCALES)[number];

export function isDestinationLocale(locale: Locale): locale is DestinationLocale {
  return (DESTINATION_LOCALES as readonly Locale[]).includes(locale);
}

export type L3 = Record<DestinationLocale, string>;

export type CountryKey = 'de' | 'at' | 'ch' | 'nl' | 'be' | 'lu' | 'fr' | 'it' | 'es' | 'dk' | 'se' | 'no';

export interface DestinationCountry {
  name: L3;
  /** Slug unter `/hochzeits-dj-europa/[land]`, wenn es dort eine Länderseite gibt. */
  regionSlug?: string;
}

export const destinationCountries: Record<CountryKey, DestinationCountry> = {
  de: { name: { de: 'Deutschland', tr: 'Almanya', en: 'Germany' } },
  at: { name: { de: 'Österreich', tr: 'Avusturya', en: 'Austria' }, regionSlug: 'oesterreich' },
  ch: { name: { de: 'Schweiz', tr: 'İsviçre', en: 'Switzerland' }, regionSlug: 'schweiz' },
  nl: { name: { de: 'Niederlande', tr: 'Hollanda', en: 'Netherlands' }, regionSlug: 'niederlande' },
  be: { name: { de: 'Belgien', tr: 'Belçika', en: 'Belgium' }, regionSlug: 'belgien' },
  lu: { name: { de: 'Luxemburg', tr: 'Lüksemburg', en: 'Luxembourg' } },
  fr: { name: { de: 'Frankreich', tr: 'Fransa', en: 'France' }, regionSlug: 'frankreich' },
  it: { name: { de: 'Italien', tr: 'İtalya', en: 'Italy' } },
  es: { name: { de: 'Spanien', tr: 'İspanya', en: 'Spain' } },
  dk: { name: { de: 'Dänemark', tr: 'Danimarka', en: 'Denmark' } },
  se: { name: { de: 'Schweden', tr: 'İsveç', en: 'Sweden' } },
  no: { name: { de: 'Norwegen', tr: 'Norveç', en: 'Norway' } },
};

/**
 * Wie die Anreise gedacht ist — steuert nur den gemeinsamen Absatz in den
 * Messages (`destination.travel.<class>`), nie eine Preisaussage:
 *  - `near`: Anreise am Veranstaltungstag ist realistisch.
 *  - `far`: eine Tagesreise mit dem Transporter, mit Übernachtung.
 *  - `flight`: Flug; Technik reist leicht mit oder wird vor Ort gemietet.
 */
export type TravelClass = 'near' | 'far' | 'flight';

export interface DestinationFaq {
  q: L3;
  a: L3;
}

export interface DestinationCity {
  /** Ein Slug für alle Sprachen, ASCII — `muenchen`, `zuerich`. */
  slug: string;
  name: L3;
  country: CountryKey;
  /** Hauptstadt des Landes? Steuert nur die Beschriftung. */
  capital: boolean;
  /** Luftlinie ab Stuttgart, auf 5 km gerundet (Haversine aus den Stadtkoordinaten). */
  distanceKm: number;
  travel: TravelClass;
  /** `true` nur für Wien — die einzige dieser Städte mit belegtem Auftritt. (Die Hochzeit in Hostivice bei Prag steht im CMS; eine Seite für Prag gibt es nicht.) */
  verified?: boolean;
  /** Nimmt die Stadt aus Sitemap, Static-Params und Links, ohne die Daten zu löschen. */
  published: boolean;
  intro: L3;
  route: L3;
  faq: DestinationFaq;
  /** Zweite stadteigene Frage. Fehlt sie, zeigt die Seite die Vorlage zu den Reisekosten. */
  faq2?: DestinationFaq;
  /** Geprüfte Angaben nur zu dieser Stadt, jede mit Quelle — siehe `local-facts.ts`. */
  local?: LocalFact[];
  /** Eigener Titel und eigene H1 für Städte, die eine ganze Landesnische tragen (z. B. Zürich für „türkischer DJ Schweiz"). */
  seo?: { title?: L3; description?: L3; h1?: L3 };
  /** Tag der letzten inhaltlichen Textänderung (`YYYY-MM-DD`), landet als `lastmod` in der Sitemap. */
  updatedAt?: string;
}

export const destinationCities: DestinationCity[] = [
  // ── Deutschland ───────────────────────────────────────────────────────────
  {
    slug: 'muenchen',
    name: { de: 'München', tr: 'Münih', en: 'Munich' },
    country: 'de',
    capital: false,
    distanceKm: 190,
    travel: 'near',
    published: true,
    intro: {
      de: 'Ja, Sie können DJ Veys für Hochzeit, Kına und Nişan in München buchen: als DJ, als Moderator und mit Live-Musik an Saz und Gitarre. Sitzen türkische und bayerische Gäste im selben Saal, sagt er jeden Programmpunkt auf Türkisch und Deutsch an, damit beide Seiten folgen können.',
      tr: 'Evet, Münih’teki düğün, kına ve nişanınız için DJ Veys’i tutabilirsiniz. DJ ve sunucu olarak geliyor, saz ve gitarı da canlı çalıyor. Salonda Türk ve Bavyeralı misafirler bir aradaysa programı Türkçe ve Almanca sunuyor, iki taraf da akışı takip edebiliyor.',
      en: 'Yes, DJ Veys takes bookings for weddings, Kına and Nişan in Munich: as DJ, as host and as a live musician on saz and guitar. If Turkish and Bavarian guests share the hall, he announces each part of the programme in Turkish and German so that both sides can follow.',
    },
    route: {
      de: 'Über die A8 sind es rund 220 Kilometer Straße, mit dem Auto ohne Stau knapp zweieinhalb Stunden. Der Transporter braucht länger. Die Anfahrt am Festtag ist trotzdem möglich. Nennen Sie uns, ab wann der Saal zum Aufbau offen ist.',
      tr: 'A8 üzerinden yol yaklaşık 220 kilometre, trafiksiz otomobille iki buçuk saate yakın. Ekipman aracı daha uzun sürede gelir. Yine de düğün günü yola çıkmak mümkün. Salonun kurulum için saat kaçta açıldığını bize bildirin.',
      en: 'It is about 220 kilometres by road on the A8, just under two and a half hours by car without traffic. The van takes longer. Travelling on the wedding day still works. Tell us when the hall opens for setting up.',
    },
    faq: {
      q: {
        de: 'Gibt es bei Ihnen türkische Live-Musik mit Davul und Zurna in München?',
        tr: 'Münih’te Türk canlı müzik ve davul zurna da oluyor mu?',
        en: 'Do you offer Turkish live music with davul and zurna in Munich?',
      },
      a: {
        de: 'Ja. DJ Veys spielt selbst Saz und Gitarre, etwa Türk Sanat Müziği zum Essen. Auf Wunsch kommt ein Orchester mit Bläsern dazu. Davul und Zurna für Gelin Alma oder den Einzug planen wir ebenfalls auf Wunsch ein. Sagen Sie in der Anfrage, an welchen Stellen des Tages Sie live hören möchten.',
        tr: 'Evet. DJ Veys sazı ve gitarı kendisi çalıyor, örneğin yemekte Türk Sanat Müziği. İsterseniz üflemeli çalgıların da olduğu bir orkestra eklenir. Gelin alma ya da salona giriş için davul zurna da talebe göre planlanır. Talebinizde günün hangi anlarında canlı müzik istediğinizi yazın.',
        en: 'Yes. DJ Veys plays saz and guitar himself, for example Türk Sanat Müziği during dinner. On request an orchestra with horns joins him. Davul and zurna for gelin alma, when the bride is collected, or for your entrance can also be arranged on request. Tell us in your enquiry which parts of the day you want live.',
      },
    },
    faq2: {
      q: {
        de: 'Bis wie viel Uhr dürfen wir in München feiern?',
        tr: 'Münih’te saat kaça kadar eğlenebiliriz?',
        en: 'How late can we party in Munich?',
      },
      a: {
        de: 'Die bayerische Sperrzeit für Gaststätten liegt zwischen 5 und 6 Uhr, Gemeinden können davon abweichen. Im Alltag entscheidet der Mietvertrag Ihres Saals. Feiern Sie privat oder draußen, gilt in München bei Haus- und Musiklärm Nachtruhe von 22 bis 7 Uhr.',
        tr: 'Bavyera’da restoran ve işletmeler için kapanış saati sabah 5 ile 6 arasıdır, belediyeler farklı kural koyabilir. Uygulamada salonun kira sözleşmesi belirleyicidir. Evde ya da açık havada kutluyorsanız, Münih’te müzik ve ev gürültüsü için gece sessizliği 22.00–07.00 arasındadır.',
        en: 'Bavaria’s closing period for licensed premises runs from 5 to 6 am, and municipalities may set their own. In practice your hall contract decides. For parties at home or outdoors, Munich sets a night rest for household and music noise from 10 pm to 7 am.',
      },
    },
    local: [
      {
        title: {
          de: 'Großer Ballsaal im Westin Grand',
          tr: 'Westin Grand’da büyük balo salonu',
          en: 'Large ballroom at the Westin Grand',
        },
        text: {
          de: 'Das Westin Grand Munich in der Arabellastraße nennt für seinen Ballsaal laut eigener Angabe bis zu 600 Bankettplätze, mit kombinierten Räumen bis zu 760. Fragen Sie dort, welche Regeln für Catering und externe Musik gelten.',
          tr: 'Arabellastraße’deki Westin Grand Munich, kendi sitesine göre balo salonunda yemekli düzende 600, birleştirilmiş salonlarda 760 kişiye kadar yer veriyor. Yemek hizmeti ve dışarıdan gelen müzik için kurallarını otele sorun.',
          en: 'According to its own site, the ballroom of the Westin Grand Munich on Arabellastraße seats up to 600 for a banquet, or 760 with combined rooms. Ask the hotel about its rules for catering and outside music.',
        },
        source: {
          label: 'The Westin Grand Munich',
          url: 'https://www.marriott.com/de/hotels/mucwi-the-westin-grand-munich/events/',
        },
      },
      {
        title: {
          de: 'Düğün Salonu in Oberschleißheim',
          tr: 'Oberschleißheim’da düğün salonu',
          en: 'Düğün Salonu in Oberschleißheim',
        },
        text: {
          de: 'Nördlich von München führt Esital in der Mittenheimer Straße in Oberschleißheim einen Saal mit Terrasse. Die Seite nennt auch Henna-Abende. Eine Gästezahl steht dort nicht, fragen Sie diese vor der Besichtigung an.',
          tr: 'Münih’in kuzeyinde, Oberschleißheim’daki Mittenheimer Straße’de Esital’in teraslı bir salonu var. Sitesinde kına gecesi de yer alıyor. Kişi sayısı yazmıyor, salonu görmeye gitmeden önce sorun.',
          en: 'North of Munich, Esital runs a hall with a terrace on Mittenheimer Straße in Oberschleißheim. Its site also lists henna evenings. It gives no guest number, so ask before you visit.',
        },
        source: { label: 'Esital Event', url: 'https://www.esitalevent.com/' },
      },
      {
        title: {
          de: 'Fußgängerzone: keine Trommeln',
          tr: 'Yaya bölgesinde davul yok',
          en: 'Pedestrian zone: no drums',
        },
        text: {
          de: 'Als Straßenmusik lässt München in der Fußgängerzone weder Schlaginstrumente noch Blechbläser oder Verstärker zu. Ob das für ein kurzes Gelin Alma an der Haustür gilt, ist dort nicht geregelt. Fragen Sie vorher bei der Stadt nach.',
          tr: 'Münih, yaya bölgesindeki sokak müziğinde vurmalı çalgılara, bakır üflemelilere ve amfiye izin vermiyor. Bunun kapı önündeki kısa bir gelin alma için de geçerli olup olmadığı belirtilmemiş. Önceden belediyeye sorun.',
          en: 'For street music in the pedestrian zone, Munich admits no percussion, brass instruments or amplifiers. It does not say whether this covers a short gelin alma at a front door. Ask the city beforehand.',
        },
        source: { label: 'Stadt München', url: 'https://stadt.muenchen.de/service/info/1063644/' },
      },
      {
        title: {
          de: 'Oktoberfest 2027 bei Hotels einplanen',
          tr: '2027 Oktoberfest ve oteller',
          en: 'Plan hotels around Oktoberfest 2027',
        },
        text: {
          de: 'Das Oktoberfest läuft vom 18. September bis 3. Oktober 2027. Liegt Ihr Termin in diesem Zeitraum, reservieren Sie Zimmer für Gäste aus der Türkei und von außerhalb früh.',
          tr: 'Oktoberfest 18 Eylül – 3 Ekim 2027 tarihleri arasında. Düğününüz bu günlere denk geliyorsa, Türkiye’den ve şehir dışından gelecek misafirlerin odalarını erkenden ayırtın.',
          en: 'Oktoberfest runs from 18 September to 3 October 2027. If your date falls in that period, book rooms early for guests coming from Turkey or out of town.',
        },
        source: { label: 'muenchen.de', url: 'https://www.muenchen.de/veranstaltungen/oktoberfest' },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer DJ für München mit Saz live, auf Wunsch Davul und Zurna. Dazu Säle, Regeln für Trommeln und der Oktoberfest-Termin 2027.',
        tr: 'Münih’te düğün için Türk DJ: canlı saz, isteğe göre davul zurna. Salonlar, sokakta davul kuralları ve 2027 Oktoberfest tarihleri.',
        en: 'Turkish DJ for Munich with live saz, davul and zurna on request. Plus halls, the rules on drums and the Oktoberfest dates for 2027.',
      },
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'frankfurt',
    name: { de: 'Frankfurt', tr: 'Frankfurt', en: 'Frankfurt' },
    country: 'de',
    capital: false,
    distanceKm: 155,
    travel: 'near',
    published: true,
    intro: {
      de: 'Ja, DJ Veys kommt für Hochzeit, Kına und Nişan nach Frankfurt und ins Rhein-Main-Gebiet. Er legt auf, moderiert und spielt Saz. Säle für türkische Feiern finden Sie auch außerhalb der Stadt, etwa in Maintal oder Rödermark. Nennen Sie deshalb in der Anfrage die genaue Adresse.',
      tr: 'Evet, DJ Veys düğün, kına ve nişan için Frankfurt’a ve Ren-Main bölgesine geliyor. DJ’lik ve sunuculuk yapıyor, sazı da canlı çalıyor. Şehir dışında da salon var, örneğin Maintal ve Rödermark’ta. Bu yüzden talebinizde salonun açık adresini yazın.',
      en: 'Yes, DJ Veys comes to Frankfurt and the Rhine-Main area for weddings, Kına and Nişan. He plays, hosts and performs on the saz. You will also find halls outside the city, for instance in Maintal or Rödermark. So give the exact address in your enquiry.',
    },
    route: {
      de: 'Die Strecke über A81, A6 und A5 ist rund 203 Kilometer lang, mit dem Auto ohne Stau gut zwei Stunden. Mit dem Transporter dauert es länger. Er kann am Festtag losfahren und vor Ihren Gästen aufbauen.',
      tr: 'A81, A6 ve A5 üzerinden yol yaklaşık 203 kilometre, trafiksiz otomobille iki saati biraz aşıyor. Ekipman aracıyla süre uzar. Düğün günü yola çıkıp misafirlerden önce kurulum yapılabilir.',
      en: 'The route on the A81, A6 and A5 is about 203 kilometres, a little over two hours by car without traffic. The van needs longer. It can leave on the wedding day and be set up before your guests arrive.',
    },
    faq: {
      q: {
        de: 'Können wir Kına und Hochzeit in Frankfurt zusammen anfragen?',
        tr: 'Frankfurt’ta kına ve düğün için tek talep gönderebilir miyiz?',
        en: 'Can we enquire about Kına and wedding in Frankfurt together?',
      },
      a: {
        de: 'Ja. Schreiben Sie beide Daten und beide Adressen in eine Anfrage. Jeder Termin wird einzeln geprüft. Liegen die Abende direkt hintereinander, klären wir, ob eine Übernachtung günstiger ist als zweimal die Fahrt.',
        tr: 'Evet. İki tarihi ve iki adresi tek talepte yazın. Her tarih ayrı kontrol edilir. İki akşam art arda geliyorsa, iki kez yol yapmak yerine konaklamanın daha uygun olup olmadığına bakarız.',
        en: 'Yes. Put both dates and both addresses into one enquiry. Each date is checked separately. If the two evenings are back to back, we look at whether one overnight stay costs less than driving twice.',
      },
    },
    faq2: {
      q: {
        de: 'Reicht die Anlage für 400 Gäste in einem großen Saal?',
        tr: '400 kişilik büyük bir salonda ses sistemi yeterli olur mu?',
        en: 'Is your equipment enough for 400 guests in a large hall?',
      },
      a: {
        de: 'Für Feiern ab 150 Gästen ist das Paket Prestige vorgesehen: mit beweglichen Scheinwerfern, Bühnennebel, Techniker vor Ort und einer Besichtigung des Saals. Auf Wunsch spielt zusätzlich ein Orchester mit Bläsern. Hat Ihr Saal eine eigene Anlage, klären wir vorher, was davon nutzbar ist.',
        tr: '150 kişinin üzerindeki davetler için Prestige paketi düşünülmüştür: hareketli ışıklar, sis, salonda teknisyen ve önceden salon keşfi. İsterseniz üflemelilerin olduğu bir orkestra da çalar. Salonun kendi ses sistemi varsa, neyin kullanılacağını önceden netleştiririz.',
        en: 'Above 150 guests the Prestige package applies, with moving lights, haze, a technician on site and a visit to the hall beforehand. On request an orchestra with horns plays as well. If your hall has its own system, we check in advance what can be used.',
      },
    },
    local: [
      {
        title: { de: 'Event Palace in Maintal', tr: 'Maintal’de Event Palace', en: 'Event Palace in Maintal' },
        text: {
          de: 'Der Event Palace in der Bruno-Dreßler-Straße in Maintal nennt laut eigener Angabe zwei Säle für 150 bis 500 Gäste und beschreibt sich als multikulturell. Fragen Sie nach, welcher Saal an Ihrem Datum frei ist.',
          tr: 'Maintal’de Bruno-Dreßler-Straße’deki Event Palace, kendi sitesine göre 150–500 kişilik iki salona sahip ve kendini çok kültürlü olarak tanıtıyor. Tarihinizde hangi salonun boş olduğunu sorun.',
          en: 'According to its own site, Event Palace on Bruno-Dreßler-Straße in Maintal has two halls for 150 to 500 guests and describes itself as multicultural. Ask which hall is free on your date.',
        },
        source: { label: 'Event Palace Maintal', url: 'https://www.event-palace.de/' },
      },
      {
        title: {
          de: 'Yıldız Events in Rödermark',
          tr: 'Rödermark’ta Yıldız Events',
          en: 'Yıldız Events in Rödermark',
        },
        text: {
          de: 'Yıldız Events in der Otzbergstraße in Rödermark gibt laut eigener Angabe Platz für 600 Personen an und nennt türkische Hochzeit, Kına und Trommler auf Wunsch. Klären Sie, ob eigene Musiker und ein externer DJ erlaubt sind.',
          tr: 'Rödermark’ta Otzbergstraße’deki Yıldız Events, kendi sitesine göre 600 kişi alıyor; Türk düğünü, kına ve isteğe bağlı davulcu da sayfada yer alıyor. Kendi müzisyeninize ve dışarıdan DJ’e izin verilip verilmediğini sorun.',
          en: 'According to its own site, Yıldız Events on Otzbergstraße in Rödermark holds 600 people and lists Turkish weddings, Kına and drummers on request. Check whether your own musicians and an outside DJ are allowed.',
        },
        source: { label: 'Yıldız Events', url: 'https://yildizevents.de/' },
      },
      {
        title: {
          de: 'Offenbach: samstags nur einmal im Monat',
          tr: 'Offenbach’ta ayda tek cumartesi',
          en: 'Offenbach: one Saturday a month',
        },
        text: {
          de: 'Wer in Offenbach wohnt: Das Standesamt traut freitags und am letzten Samstag im Monat. Weil es nur einen Samstag im Monat gibt, prüfen Sie den Traukalender früh.',
          tr: 'Offenbach’ta oturanlar için: Nikâh dairesi cuma günleri ve ayın son cumartesisi nikâh kıyıyor. Ayda tek cumartesi olduğu için takvime erken bakın.',
          en: 'If you live in Offenbach: the registry office marries couples on Fridays and on the last Saturday of the month. With only one Saturday a month, check the calendar early.',
        },
        source: {
          label: 'Stadt Offenbach',
          url: 'https://www.offenbach.de/buerger_innen/buerger-service/online-dienstleistungen/traukalender.php',
        },
      },
      {
        title: { de: 'Buchmesse im Oktober 2027', tr: 'Ekim 2027’de Kitap Fuarı', en: 'Book Fair in October 2027' },
        text: {
          de: 'Die Frankfurter Buchmesse läuft vom 6. bis 10. Oktober 2027. Feiern Sie in dieser Woche, reservieren Sie Hotelzimmer für auswärtige Gäste früh, am besten gleich nach der Saalzusage.',
          tr: 'Frankfurt Kitap Fuarı 6–10 Ekim 2027 tarihlerinde. Düğününüz o haftaya denk geliyorsa, şehir dışından gelecek misafirlerin otel odalarını salon netleşir netleşmez ayırtın.',
          en: 'Frankfurt Book Fair runs from 6 to 10 October 2027. If you celebrate that week, reserve hotel rooms for visiting guests as soon as your hall is confirmed.',
        },
        source: { label: 'Frankfurter Buchmesse', url: 'https://buchmesse.de/en/visit' },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer DJ für Frankfurt und Rhein-Main: Saz live, Säle in Maintal und Rödermark, Samstagstermine in Offenbach. Jetzt Datum prüfen.',
        tr: 'Frankfurt ve Ren-Main için Türk DJ: canlı saz, Maintal ve Rödermark salonları, Offenbach’ta cumartesi nikâhı. Tarihinizi sorun.',
        en: 'Turkish DJ for Frankfurt and Rhine-Main: live saz, halls in Maintal and Rödermark, Saturday weddings in Offenbach. Check your date.',
      },
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'nuernberg',
    name: { de: 'Nürnberg', tr: 'Nürnberg', en: 'Nuremberg' },
    country: 'de',
    capital: false,
    distanceKm: 155,
    travel: 'near',
    published: true,
    intro: {
      de: 'Ja, DJ Veys ist für Hochzeit, Kına und Nişan in Nürnberg buchbar, mit DJ-Set, Moderation und Saz live. In Nürnberg, Fürth und Erlangen lohnt der Blick über die Stadtgrenze, denn große Säle liegen auch in Fürth und Langenzenn. Halay, Roman Havası und deutsche Charts stimmt er vorher mit Ihnen ab.',
      tr: 'Evet, DJ Veys’i Nürnberg’deki düğün, kına ve nişanınız için tutabilirsiniz: DJ, sunuculuk ve canlı saz. Nürnberg, Fürth ve Erlangen çevresinde salon ararken şehir sınırının dışına da bakın; Fürth ve Langenzenn’de büyük salonlar var. Halay, Roman havası ve Almanca hitleri sizinle önceden planlıyor.',
      en: 'Yes, DJ Veys is available for Nuremberg weddings, Kına and Nişan, with DJ set, hosting and live saz. Around Nuremberg, Fürth and Erlangen, look beyond the city boundary, as there are large halls in Fürth and Langenzenn too. He plans Halay, Roman Havası and German charts with you beforehand.',
    },
    route: {
      de: 'Nach Nürnberg sind es über A81, A6 und A73 rund 210 Kilometer. Ein Auto braucht ohne Stau etwa zwei Stunden und zwanzig Minuten, der Transporter mehr. Bei einem frühen Gelin Alma besprechen wir, ob die Anreise am Vorabend sinnvoll ist.',
      tr: 'Nürnberg’e A81, A6 ve A73 üzerinden yaklaşık 210 kilometre. Otomobil trafiksiz iki saat yirmi dakikada varır, ekipman aracı daha geç. Gelin alma sabah erkense, bir akşam önceden gelmenin gerekip gerekmediğini konuşuruz.',
      en: 'Nuremberg is about 210 kilometres away on the A81, A6 and A73. A car needs around two hours twenty without traffic, the van more. If the bride is collected early, we discuss whether to travel the evening before.',
    },
    faq: {
      q: {
        de: 'Dürfen wir in Nürnberg nach 22 Uhr im Freien weiterfeiern?',
        tr: 'Nürnberg’de saat 22’den sonra açık havada eğlenmeye devam edebilir miyiz?',
        en: 'May we carry on outdoors in Nuremberg after 10 pm?',
      },
      a: {
        de: 'Ein generelles Feierverbot ab 22 Uhr gibt es laut Umweltamt nicht. Erheblich störenden Lärm müssen Sie aber vermeiden. Das Amt rät, laute Musik zu lassen und die Feier nach drinnen zu verlegen. Planen Sie für den späten Halay deshalb den Saal ein.',
        tr: 'Çevre dairesine göre 22.00’den sonra genel bir kutlama yasağı yok. Ancak ciddi rahatsızlık veren gürültüden kaçınmanız gerekiyor. Daire yüksek sesli müzik yerine kutlamayı içeri almanızı öneriyor. Geç saatteki halayı salonda planlayın.',
        en: 'According to the environmental office there is no general ban on celebrating after 10 pm. You must still avoid seriously disturbing noise. The office advises against loud music and suggests moving indoors. So plan the late Halay for the hall.',
      },
    },
    faq2: {
      q: {
        de: 'Können wir in Nürnberg an einem Samstag standesamtlich heiraten?',
        tr: 'Nürnberg’de cumartesi günü resmi nikâh mümkün mü?',
        en: 'Can we have a civil wedding in Nuremberg on a Saturday?',
      },
      a: {
        de: 'Ja, aber nur an wenigen Tagen. Im Bürgeramt Nord sind es 2027 der 10. April, 5. Juni, 3. Juli, 25. September, 16. Oktober und 11. Dezember. Neben Paar und Standesbeamtem passen 17 Personen ins Trauzimmer.',
        tr: 'Evet, ama yalnızca birkaç günde. 2027’de Bürgeramt Nord’da 10 Nisan, 5 Haziran, 3 Temmuz, 25 Eylül, 16 Ekim ve 11 Aralık. Nikâh odasına çift ve memur dışında 17 kişi sığıyor.',
        en: 'Yes, but only on a few days. At Bürgeramt Nord the 2027 dates are 10 April, 5 June, 3 July, 25 September, 16 October and 11 December. The room holds 17 people besides the couple and registrar.',
      },
    },
    local: [
      {
        title: {
          de: 'OFENWERK an der Klingenhofstraße',
          tr: 'Klingenhofstraße’de OFENWERK',
          en: 'OFENWERK on Klingenhofstraße',
        },
        text: {
          de: 'Das OFENWERK in Nürnberg nennt laut eigener Angabe bis zu 800 Gäste über alle Veranstaltungsarten und führt Hochzeiten an. Die Zahl für ein Essen mit Tanzfläche kann kleiner sein, fragen Sie danach.',
          tr: 'Nürnberg’deki OFENWERK, kendi sitesine göre tüm etkinlik türlerinde 800 kişiye kadar yer veriyor ve düğünü de sayıyor. Yemekli ve pistli düzende sayı daha düşük olabilir, sorun.',
          en: 'According to its own site, OFENWERK in Nuremberg takes up to 800 guests across all event types and lists weddings. The figure for a dinner with dance floor may be lower, so ask.',
        },
        source: { label: 'OFENWERK', url: 'https://www.ofenwerk.de/das-ofenwerk' },
      },
      {
        title: {
          de: 'First Class Event in Fürth',
          tr: 'Fürth’te First Class Event',
          en: 'First Class Event in Fürth',
        },
        text: {
          de: 'First Class Event & Hotel in der Hafenstraße in Fürth gibt laut eigener Angabe 100 bis 600 Gäste an. Da ein Hotel zum Haus gehört, lohnt die Frage nach Zimmern für Verwandte von weiter her.',
          tr: 'Fürth’te Hafenstraße’deki First Class Event & Hotel, kendi sitesine göre 100–600 kişiye yer veriyor. Bünyesinde otel de olduğu için uzaktan gelen akrabalar için oda sorun.',
          en: 'According to its own site, First Class Event & Hotel on Hafenstraße in Fürth takes 100 to 600 guests. As a hotel belongs to it, ask about rooms for relatives from further away.',
        },
        source: { label: 'First Class Event & Hotel', url: 'https://hotelfirstclass.de/hochzeit/' },
      },
      {
        title: {
          de: 'Straßenmusik nur ohne Trommeln',
          tr: 'Sokak müziğinde davul yok',
          en: 'Street music: no drums',
        },
        text: {
          de: 'Die Stadt Nürnberg lässt Trommeln und andere laute Instrumente als Straßenmusik nicht zu. Ob das ein kurzes Gelin Alma vor der Haustür betrifft, ist nicht festgelegt. Fragen Sie vorher beim Ordnungsamt.',
          tr: 'Nürnberg, sokak müziğinde davul ve diğer yüksek sesli çalgılara izin vermiyor. Bunun ev önündeki kısa bir gelin almayı kapsayıp kapsamadığı belirlenmiş değil. Önceden Ordnungsamt’a danışın.',
          en: 'Nuremberg does not admit drums or other loud instruments as street music. Whether this affects a short gelin alma at the front door is not laid down. Ask the public order office first.',
        },
        source: {
          label: 'Stadt Nürnberg',
          url: 'https://www.nuernberg.de/imperia/md/liegenschaftsamt/dokumente/la_4/merkblattstrassenmusikdeutsch.pdf',
        },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer DJ für Nürnberg und Fürth mit Saz live. Säle bis 800 Gäste laut Betreiber, Samstagstrauungen 2027 und Regeln für Davul.',
        tr: 'Nürnberg ve Fürth için canlı sazlı Türk DJ. İşletmeye göre 800 kişilik salon, 2027 cumartesi nikâhları ve davul kuralları.',
        en: 'Turkish DJ for Nuremberg and Fürth with live saz. Halls for up to 800 by their own account, 2027 Saturday weddings, drum rules.',
      },
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'koeln',
    name: { de: 'Köln', tr: 'Köln', en: 'Cologne' },
    country: 'de',
    capital: false,
    distanceKm: 290,
    travel: 'far',
    published: true,
    intro: {
      de: 'Ja, DJ Veys kommt für Ihre Hochzeit, Kına oder Nişan nach Köln, als DJ, Moderator und Live-Musiker. Im Raum Köln gibt es Säle, die ausdrücklich türkische Hochzeiten nennen, etwa in Ossendorf oder in Wesseling. Nennen Sie uns in der Anfrage die Adresse des Saals und die Gästezahl.',
      tr: 'Evet, DJ Veys düğün, kına ya da nişanınız için DJ, sunucu ve canlı müzisyen olarak Köln’e geliyor. Köln çevresinde Türk düğününü açıkça yazan salonlar var, örneğin Ossendorf ve Wesseling’de. Talebinizde salonun adresini ve misafir sayısını yazın.',
      en: 'Yes, DJ Veys comes to Cologne for your wedding, Kına or Nişan as DJ, host and live musician. Around Cologne some halls name Turkish weddings outright, for instance in Ossendorf and Wesseling. Give the hall address and the number of guests in your enquiry.',
    },
    route: {
      de: 'Die berechnete Route führt über A81, A6, A5, A67 und A3: rund 366 Kilometer, mit dem Auto ohne Stau knapp vier Stunden. Der Transporter braucht länger. Eine Übernachtung nach der Feier gehört deshalb zur Planung.',
      tr: 'Hesaplanan güzergâh A81, A6, A5, A67 ve A3 üzerinden yaklaşık 366 kilometre, trafiksiz otomobille dört saate yakın. Ekipman aracı daha uzun sürede varır. Bu yüzden düğün sonrası konaklama plana dahildir.',
      en: 'The calculated route uses the A81, A6, A5, A67 and A3: about 366 kilometres. A car manages it in just under four hours on clear roads. The van takes longer, so an overnight stay after the party is part of the plan.',
    },
    faq: {
      q: {
        de: 'Spielen Sie in Köln auch auf Feiern mit 300 Gästen und mehr?',
        tr: 'Köln’de 300 ve üzeri misafirli düğünlerde de çalıyor musunuz?',
        en: 'Do you play Cologne weddings with 300 guests or more?',
      },
      a: {
        de: 'Ja. Dafür ist das Paket Prestige gedacht, mit Techniker vor Ort und vorheriger Besichtigung. Die drei hier genannten Säle geben auf ihren Seiten keine Höchstzahl an. Lassen Sie sich die Personenzahl vom Vermieter schriftlich bestätigen, bevor Sie einladen.',
        tr: 'Evet. Prestige paketi bunun için: salonda teknisyen ve önceden keşif. Bu sayfada adı geçen üç salon, sitelerinde en fazla kaç kişi aldığını yazmıyor. Davetiye göndermeden önce kişi sayısını salon sahibinden yazılı olarak alın.',
        en: 'Yes. The Prestige package is meant for that, with a technician on site and a visit beforehand. The three halls named on this page state no maximum on their sites. Get the number of guests confirmed in writing by the venue before you invite.',
      },
    },
    faq2: {
      q: {
        de: 'Können Davul und Zurna beim Gelin Alma in Köln spielen?',
        tr: 'Köln’de gelin almada davul zurna çalabilir mi?',
        en: 'Can davul and zurna play when we collect the bride in Cologne?',
      },
      a: {
        de: 'Auf Wunsch planen wir Davul und Zurna ein. Die Kölner Regeln für Straßenmusik nennen Trommeln nicht, verbieten aber Verstärker. Eine eigene Regel für das Abholen der Braut haben wir nicht gefunden. Fragen Sie vorher beim Ordnungsamt und informieren Sie die Nachbarn.',
        tr: 'Talep ederseniz davul zurna planlanır. Köln’ün sokak müziği kuralları davuldan söz etmiyor, amfiyi ise yasaklıyor. Gelin alma için özel bir kural bulamadık. Önceden Ordnungsamt’a sorun ve komşulara haber verin.',
        en: 'We arrange davul and zurna on request. Cologne’s rules for street music do not mention drums but ban amplifiers. We found no specific rule for collecting the bride. Ask the public order office and tell your neighbours.',
      },
    },
    local: [
      {
        title: {
          de: 'Ezgi Center an der Stolberger Straße',
          tr: 'Stolberger Straße’de Ezgi Center',
          en: 'Ezgi Center on Stolberger Straße',
        },
        text: {
          de: 'Das Ezgi Center in der Stolberger Straße nennt Düğün, Nişan und Kına, rund 1.800 Quadratmeter und laut eigener Angabe Feiern ab 150 Gästen. Kleinere Gesellschaften sollten das vorher klären.',
          tr: 'Stolberger Straße’deki Ezgi Center düğün, nişan ve kına için yaklaşık 1.800 metrekare sunuyor; kendi sitesine göre en az 150 kişilik davetler alıyor. Daha küçük davetler önceden sormalı.',
          en: 'Ezgi Center on Stolberger Straße lists Düğün, Nişan and Kına, about 1,800 square metres and, according to its own site, parties from 150 guests. Smaller groups should ask first.',
        },
        source: { label: 'Ezgi Center', url: 'https://www.ezgicenter.de/' },
      },
      {
        title: { de: 'K&K Event in Wesseling', tr: 'Wesseling’de K&K Event', en: 'K&K Event in Wesseling' },
        text: {
          de: 'Südlich von Köln gibt K&K Event in der Herseler Straße in Wesseling an, regelmäßig türkische Hochzeiten auszurichten. Eine Höchstzahl an Gästen nennt die Seite nicht.',
          tr: 'Köln’ün güneyinde, Wesseling’de Herseler Straße’deki K&K Event, düzenli olarak Türk düğünleri yaptığını yazıyor. Sitede en fazla kişi sayısı belirtilmiyor.',
          en: 'South of Cologne, K&K Event on Herseler Straße in Wesseling says it hosts Turkish weddings on a regular basis. Its site states no maximum number of guests.',
        },
        source: { label: 'K&K Event', url: 'https://www.kundk-event.de/' },
      },
      {
        title: {
          de: 'Standesamt Köln: Anstoßen nur draußen',
          tr: 'Köln nikâhı: ikram yalnız dışarıda',
          en: 'Cologne registry: toasts outside only',
        },
        text: {
          de: 'In den städtischen Trauorten sind Getränke und Essen nicht erlaubt. Vor dem Haus dürfen Sie anstoßen, aber ohne Musikanlage. Konfetti und Blumen zu werfen ist untersagt. Je nach Raum passen 30 bis 80 Personen hinein, Kinder und Trauzeugen mitgezählt.',
          tr: 'Belediyenin nikâh binalarında yiyecek içecek ikramı yasak. Bina önünde kadeh kaldırabilirsiniz, ama ses sistemi olmadan. Konfeti ve çiçek atılmıyor. Salona göre 30 ile 80 kişi alınıyor; çocuklar ve şahitler dahil.',
          en: 'Food and drinks are not allowed inside the city’s wedding venues. You may raise a glass outside the building, but without a sound system. Throwing confetti or flowers is banned. Rooms hold 30 to 80 people, including children and witnesses.',
        },
        source: { label: 'Stadt Köln', url: 'https://www.stadt-koeln.de/artikel/06191/index.html' },
      },
      {
        title: {
          de: 'Vitrin Cologne in Ossendorf',
          tr: 'Ossendorf’ta Vitrin Cologne',
          en: 'Vitrin Cologne in Ossendorf',
        },
        text: {
          de: 'Vitrin Cologne in der Von-Hünefeld-Straße nennt türkische Hochzeiten auf seiner Seite. Eine Höchstzahl an Gästen fehlt dort. Fragen Sie bei der Besichtigung, wo DJ-Pult und Tanzfläche stehen können.',
          tr: 'Von-Hünefeld-Straße’deki Vitrin Cologne, sitesinde Türk düğünlerinden söz ediyor. En fazla kişi sayısı yazmıyor. Salonu gezerken DJ masası ile dans pistinin nereye kurulacağını sorun.',
          en: 'Vitrin Cologne on Von-Hünefeld-Straße mentions Turkish weddings on its site. No maximum guest number is given. When you visit, ask where the DJ desk and dance floor can go.',
        },
        source: { label: 'Vitrin Cologne', url: 'https://vitrin-cologne.de/veranstaltungen/hochzeit/' },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer DJ für Köln und Umland: Säle in Ossendorf und Wesseling, Regeln im Kölner Standesamt, Saz live. Datum prüfen lassen.',
        tr: 'Köln ve çevresi için Türk DJ: Ossendorf ve Wesseling salonları, Köln nikâh dairesi kuralları, canlı saz. Tarihinizi sorun.',
        en: 'Turkish DJ for Cologne: halls in Ossendorf and Wesseling, the rules at Cologne’s registry office and live saz. Check your date.',
      },
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'duesseldorf',
    name: { de: 'Düsseldorf', tr: 'Düsseldorf', en: 'Düsseldorf' },
    country: 'de',
    capital: false,
    distanceKm: 320,
    travel: 'far',
    published: true,
    intro: {
      de: 'Ja, DJ Veys ist für türkische und deutsch-türkische Hochzeiten in Düsseldorf buchbar, auch für Kına und Nişan. Große Säle finden Sie auch in Nachbarstädten wie Ratingen oder Mülheim an der Ruhr. Schreiben Sie Saal und Gästezahl in die Anfrage, danach richten sich Technik und Paket.',
      tr: 'Evet, DJ Veys Düsseldorf’taki Türk ve Alman-Türk düğünlerine, kına ve nişana geliyor. Ratingen ve Mülheim an der Ruhr gibi komşu şehirlerde de büyük salonlar var. Talebinizde salonu ve misafir sayısını yazın, ses sistemi ve paket buna göre belirlenir.',
      en: 'Yes, Turkish and German-Turkish couples in Düsseldorf can hire DJ Veys, also for Kına or Nişan. You will also find large halls in neighbouring towns such as Ratingen or Mülheim an der Ruhr. Name the hall and the number of guests in your enquiry, as equipment and package depend on them.',
    },
    route: {
      de: 'Von Stuttgart sind es über die Autobahn rund 405 Kilometer, mit dem Auto ohne Stau etwa viereinviertel Stunden. Ein beladener Transporter ist länger unterwegs. Wir planen die Anreise deshalb früh am Morgen oder am Vorabend und eine Übernachtung nach der Feier.',
      tr: 'Stuttgart’tan otoyolla yaklaşık 405 kilometre, trafiksiz otomobille dört saat on beş dakika kadar. Yüklü araç daha uzun sürer. Bu yüzden yola sabah erken ya da bir akşam önce çıkmayı ve düğün sonrası konaklamayı planlıyoruz.',
      en: 'It is about 405 kilometres by motorway from Stuttgart, and a car needs roughly four and a quarter hours if nothing is jammed. A loaded van takes longer. So we plan to leave early in the morning or the evening before, and to stay overnight after the party.',
    },
    faq: {
      q: {
        de: 'Gibt es in Düsseldorf Samstagstermine für das Standesamt?',
        tr: 'Düsseldorf’ta cumartesi nikâhı mümkün mü?',
        en: 'Are there Saturday registry office dates in Düsseldorf?',
      },
      a: {
        de: 'Ja. Getraut wird an ein bis drei Samstagen im Monat von 9.15 bis 13 Uhr, die Gebühr nennt die Stadt mit 150 Euro. Die Termine für 2027 und 2028 sind schon veröffentlicht. Gleichen Sie den Trautermin früh mit Saal und DJ ab.',
        tr: 'Evet. Ayda bir ila üç cumartesi 9.15–13.00 arasında nikâh kıyılıyor, belediye ücreti 150 euro olarak veriyor. 2027 ve 2028 tarihleri yayımlandı. Nikâh tarihini salon ve DJ ile erkenden netleştirin.',
        en: 'Yes. Weddings are held on one to three Saturdays a month from 9.15 am to 1 pm, and the city states a fee of 150 euros. Dates for 2027 and 2028 are published. Match the date with your hall and DJ early on.',
      },
    },
    faq2: {
      q: {
        de: 'Wie laut dürfen wir in Düsseldorf nach 22 Uhr feiern?',
        tr: 'Düsseldorf’ta saat 22’den sonra ne kadar sesli kutlayabiliriz?',
        en: 'How loud can we be in Düsseldorf after 10 pm?',
      },
      a: {
        de: 'Von 22 bis 6 Uhr gilt Nachtruhe. Die Stadt schreibt, dass es kein Recht auf eine Party und keine jährliche Ausnahme gibt. Auch eine Ankündigung bei den Nachbarn ändert daran nichts. Für eine lange Nacht brauchen Sie deshalb einen Saal, dessen Vertrag die Uhrzeit abdeckt.',
        tr: '22.00–06.00 arası gece sessizliği geçerli. Belediye, parti yapma hakkı ya da yılda bir istisna olmadığını açıkça yazıyor. Komşulara haber vermek de bunu değiştirmiyor. Uzun bir gece için sözleşmesi o saati kapsayan bir salon gerekiyor.',
        en: 'Night rest applies from 10 pm to 6 am. The city states that there is no right to a party and no yearly exception. Telling the neighbours does not change that. For a long night you need a hall whose contract covers the hours.',
      },
    },
    local: [
      {
        title: { de: 'AHI Location in Ratingen', tr: 'Ratingen’de AHI Location', en: 'AHI Location in Ratingen' },
        text: {
          de: 'Die AHI Location in der Kaiserswerther Straße in Ratingen nennt laut eigener Angabe Hochzeiten ab 150 Gästen, mehrere hundert sind möglich, auf 1.458 Quadratmetern. Sie wirbt mit Offenheit für alle Kulturen.',
          tr: 'Ratingen’de Kaiserswerther Straße’deki AHI Location, kendi sitesine göre 1.458 metrekarede 150 kişiden birkaç yüz kişiye kadar düğün yapıyor. Tüm kültürlere açık olduğunu belirtiyor.',
          en: 'According to its own site, AHI Location on Kaiserswerther Straße in Ratingen hosts weddings from 150 to several hundred guests on 1,458 square metres. It says it welcomes all cultures.',
        },
        source: { label: 'AHI Location', url: 'https://ahi-location.com/de/private-feiern/hochzeiten' },
      },
      {
        title: {
          de: 'JADE in Mülheim an der Ruhr',
          tr: 'Mülheim an der Ruhr’da JADE',
          en: 'JADE in Mülheim an der Ruhr',
        },
        text: {
          de: 'Die JADE Eventlocation in der Saalestraße in Mülheim an der Ruhr gibt laut eigener Angabe 100 bis 400 Gäste an. Der türkischen Hochzeit widmet sie eine eigene Seite.',
          tr: 'Mülheim an der Ruhr’da Saalestraße’deki JADE Eventlocation, kendi sitesine göre 100–400 kişilik ve Türk düğününe ayrı bir sayfa ayırıyor.',
          en: 'According to its own site, JADE Eventlocation on Saalestraße in Mülheim an der Ruhr takes 100 to 400 guests and has a separate page on Turkish weddings.',
        },
        source: {
          label: 'JADE Eventlocation',
          url: 'https://jadesaal.de/interkulturelle-hochzeiten/tuerkische-hochzeit/',
        },
      },
      {
        title: {
          de: 'Trommelverbot für Straßenmusik',
          tr: 'Sokak müziğinde davul yasağı',
          en: 'Drum ban for street music',
        },
        text: {
          de: 'Düsseldorf verbietet Trommeln und Verstärker für Straßenmusik, auch auf öffentlich zugänglichem Privatgelände, das zur Straße wirkt. Ob ein Gelin Alma darunter fällt, ist nicht festgelegt. Klären Sie das vorab mit dem Ordnungsamt.',
          tr: 'Düsseldorf sokak müziğinde davul ve amfiyi yasaklıyor; sokağa ses veren, herkese açık özel alanlar da buna dahil. Gelin almanın kapsama girip girmediği belirlenmemiş. Önceden Ordnungsamt ile konuşun.',
          en: 'Düsseldorf bans drums and amplifiers for street music, including on publicly accessible private land that affects the street. Whether a gelin alma counts is not laid down. Check with the public order office.',
        },
        source: {
          label: 'Stadt Düsseldorf',
          url: 'https://www.duesseldorf.de/fileadmin/Amt32/ordnungsamt/OSD/32_Flyer_Strassenmusiker_web_bf.pdf',
        },
      },
      {
        title: {
          de: 'Trauorte für 5 bis 40 Personen',
          tr: '5 ile 40 kişilik nikâh salonları',
          en: 'Wedding rooms for 5 to 40 people',
        },
        text: {
          de: 'Die Gästezahl reicht je nach Trauort von 5 im Rathaus Gerresheim bis 40 im Stadtfenster, Kinder ab einem Jahr zählen mit. Auf Konfetti und Reis bittet die Stadt zu verzichten. Blütenblätter und Seifenblasen vor dem Haus sind willkommen.',
          tr: 'Misafir sayısı nikâh yerine göre Gerresheim belediye binasında 5, Stadtfenster’de 40 kişiye kadar; bir yaşından büyük çocuklar da sayılıyor. Belediye konfeti ve pirinç atılmamasını rica ediyor. Bina önünde çiçek yaprağı ve sabun baloncuğu serbest.',
          en: 'Guest numbers range from 5 at Gerresheim town hall to 40 at the Stadtfenster, counting children from age one. The city asks guests not to throw confetti or rice. Petals and soap bubbles outside the building are welcome.',
        },
        source: { label: 'Standesamt Düsseldorf', url: 'https://www.duesseldorf.de/standesamt/heirat/fragen' },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer DJ für Düsseldorf: Säle in Ratingen und Mülheim, Samstagstrauungen 2027, Trommelregeln und Saz live. Termin anfragen.',
        tr: 'Düsseldorf için Türk DJ: Ratingen ve Mülheim salonları, 2027 cumartesi nikâhları, davul kuralları ve canlı saz. Tarih sorun.',
        en: 'Turkish DJ for Düsseldorf: halls in Ratingen and Mülheim, Saturday registry dates for 2027, drum rules and live saz. Enquire now.',
      },
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'hamburg',
    name: { de: 'Hamburg', tr: 'Hamburg', en: 'Hamburg' },
    country: 'de',
    capital: false,
    distanceKm: 535,
    travel: 'far',
    published: true,
    intro: {
      de: 'Ja, Sie können DJ Veys für Ihre türkische Hochzeit in Hamburg buchen: DJ, Moderation und türkische Live-Musik mit Saz und Gitarre. Weil der Weg aus Stuttgart weit ist, lohnt es sich, Kına und Hochzeit auf zwei aufeinanderfolgende Tage zu legen. Fragen Sie beide Termine gemeinsam an.',
      tr: 'Evet, DJ Veys Hamburg’daki Türk düğününüze geliyor: DJ, sunuculuk, saz ve gitarla Türk canlı müzik. Stuttgart’tan yol uzun olduğu için kına ile düğünü art arda iki güne koymak mantıklı. İki tarihi tek talepte gönderin.',
      en: 'Yes, you can book DJ Veys for your Turkish wedding in Hamburg: DJ, host and Turkish live music on saz and guitar. As the journey from Stuttgart is long, it makes sense to hold Kına and wedding on two consecutive days. Send both dates in one enquiry.',
    },
    route: {
      de: 'Rund 668 Kilometer Straße liegen zwischen Stuttgart und Hamburg, ein Auto braucht ohne Stau gut sechseinhalb Stunden. Mit dem Transporter ist das ein ganzer Reisetag. Er fährt deshalb am Vortag. Fällt Ihre Feier auf einen Freitag, nennen Sie das bitte gleich in der Anfrage.',
      tr: 'Stuttgart ile Hamburg arası karayoluyla yaklaşık 668 kilometre; trafiksiz otomobille altı buçuk saatten fazla. Ekipman aracıyla tam bir yol günü demek. Bu yüzden bir gün önceden yola çıkılır. Düğününüz cumaya denk geliyorsa bunu talebinizde belirtin.',
      en: 'There are about 668 kilometres of road between Stuttgart and Hamburg, which a car covers in a little over six and a half hours at best. In the van that is a full day. So it leaves the day before. If your wedding falls on a Friday, please say so in your enquiry.',
    },
    faq: {
      q: {
        de: 'Wer spielt türkische Live-Musik auf unserer Hochzeit in Hamburg?',
        tr: 'Hamburg’daki düğünümüzde Türk canlı müziği kim çalacak?',
        en: 'Who plays Turkish live music at our Hamburg wedding?',
      },
      a: {
        de: 'DJ Veys selbst, an Saz und Gitarre. So wechselt der Abend ohne zweiten Dienstleister zwischen Live-Stücken und DJ-Set. Auf Wunsch kommt ein Orchester mit Bläsern dazu, auf Wunsch auch Davul und Zurna. Bei dieser Entfernung sollten Sie die Besetzung früh festlegen.',
        tr: 'DJ Veys’in kendisi, saz ve gitarla. Böylece akşam ikinci bir ekip olmadan canlı parçalar ile DJ seti arasında geçiyor. İsterseniz üflemeli orkestra, isterseniz davul zurna eklenir. Bu mesafede kadroyu erken belirlemek gerekir.',
        en: 'DJ Veys himself, on saz and guitar. That way the evening moves between live songs and DJ set without a second supplier. An orchestra with horns or davul and zurna can be added on request. At this distance, settle the line-up early.',
      },
    },
    faq2: {
      q: {
        de: 'Sind Davul und Zurna in Hamburg vor der Haustür erlaubt?',
        tr: 'Hamburg’da kapı önünde davul zurna serbest mi?',
        en: 'Are davul and zurna allowed at the front door in Hamburg?',
      },
      a: {
        de: 'Eine eigene Regel für das Abholen der Braut haben wir nicht gefunden. In Wohngebieten sind Instrumente von 21 bis 7 Uhr nur ohne erhebliche Störung zulässig. Legen Sie das Gelin Alma deshalb auf den Tag, informieren Sie die Nachbarn und fragen Sie im Zweifel das Bezirksamt.',
        tr: 'Gelin alma için özel bir kural bulamadık. Konut bölgelerinde 21.00–07.00 arasında çalgılar ancak ciddi rahatsızlık vermiyorsa serbest. Gelin almayı gündüze koyun, komşulara haber verin, emin değilseniz Bezirksamt’a sorun.',
        en: 'We found no specific rule for collecting the bride. In residential areas, instruments are only permitted between 9 pm and 7 am without serious disturbance. Collect the bride in daytime, tell the neighbours and ask the district office if unsure.',
      },
    },
    local: [
      {
        title: {
          de: 'Elite Eventhall in Bergedorf',
          tr: 'Bergedorf’ta Elite Eventhall',
          en: 'Elite Eventhall in Bergedorf',
        },
        text: {
          de: 'Die Elite Eventhall am Wilhelm-Iwan-Ring in Bergedorf nennt laut eigener Angabe zwei Säle: einen bis 1.000 und einen bis 300 Gäste. Türkische Hochzeiten erwähnt die Seite nicht ausdrücklich.',
          tr: 'Bergedorf’ta Wilhelm-Iwan-Ring’deki Elite Eventhall, kendi sitesine göre iki salona sahip: biri 1.000, diğeri 300 kişiye kadar. Sitede Türk düğünü ayrıca anılmıyor.',
          en: 'According to its own site, Elite Eventhall on Wilhelm-Iwan-Ring in Bergedorf has two halls, one for up to 1,000 guests and one for up to 300. It does not mention Turkish weddings.',
        },
        source: { label: 'Elite Eventhall', url: 'https://www.eliteeventhall.de/hochzeiten' },
      },
      {
        title: {
          de: 'Grand Palais an der Osterrade',
          tr: 'Osterrade’de Grand Palais',
          en: 'Grand Palais on Osterrade',
        },
        text: {
          de: 'Das Grand Palais Hamburg in der Straße Osterrade nennt die türkische Hochzeit ausdrücklich. Eine Gästezahl steht nicht auf der Seite, lassen Sie sich diese für Ihre Tischordnung nennen.',
          tr: 'Osterrade’deki Grand Palais Hamburg, Türk düğününü açıkça anıyor. Sitede kişi sayısı yazmıyor; masa düzeninize göre kaç kişi aldığını sorun.',
          en: 'Grand Palais Hamburg on Osterrade names Turkish weddings outright. Its site gives no guest number, so ask what fits your seating plan.',
        },
        source: { label: 'Grand Palais Hamburg', url: 'https://grandpalais-hamburg.de/hochzeit/' },
      },
      {
        title: {
          de: 'Bezirk Mitte: Rathausmarkt tabu',
          tr: 'Mitte: Rathausmarkt yasak bölge',
          en: 'Mitte: Rathausmarkt off limits',
        },
        text: {
          de: 'Im Bezirk Mitte sind große Trommeln und Blechbläser als Straßenmusik ausgeschlossen, der Rathausmarkt ist ganz tabu. In anderen Bezirken fragen Sie das dortige Bezirksamt. Für Fotos mit Davul und Zurna wählen Sie den Ort daher vorher.',
          tr: 'Mitte ilçesinde büyük davul ve bakır üflemeliler sokak müziğinde yasak; Rathausmarkt tamamen kapalı. Diğer ilçelerde oradaki Bezirksamt’a sorun. Davul zurnalı çekim yapacaksanız yeri önceden seçin.',
          en: 'In the Mitte district, large drums and brass are excluded from street music, and Rathausmarkt is off limits altogether. In other districts, ask the local district office. Choose your spot for davul photos in advance.',
        },
        source: {
          label: 'Bezirksamt Hamburg-Mitte',
          url: 'https://dokumente.hamburg.de/resource/blob/1158130/9ee214dd942c6b1a9b41342f16d0e636/merkblatt-strassenmusik-data.pdf',
        },
      },
      {
        title: {
          de: 'Sperrzeit nur unter der Woche',
          tr: 'Kapanış saati yalnız hafta içi',
          en: 'Closing hour on weeknights only',
        },
        text: {
          de: 'Von Sonntag- bis Donnerstagnacht gilt 5 bis 6 Uhr Sperrzeit, am Wochenende keine. Für Musik im Freien gilt dagegen jede Nacht von 24 bis 6 Uhr eine Sperre. Planen Sie Programmpunkte draußen also vor Mitternacht.',
          tr: 'Pazar ile perşembe arasındaki gecelerde 05.00–06.00 kapanış saati var, hafta sonu yok. Açık havada müzik ise her gece 24.00–06.00 arasında yasak. Dışarıdaki program noktalarını gece yarısından önceye alın.',
          en: 'From Sunday to Thursday nights premises close from 5 to 6 am, at weekends not at all. Outdoor music, however, is barred every night from midnight to 6 am. Schedule anything outside before then.',
        },
        source: { label: 'hamburg.de', url: 'https://www.hamburg.de/service/info/111327303/n0/' },
      },
    ],
    seo: {
      description: {
        de: 'Türkische Hochzeit in Hamburg: DJ mit türkischer Live-Musik an Saz und Gitarre. Säle, Davul-Regeln und Feiern ohne Sperrzeit am Wochenende.',
        tr: 'Hamburg’da Türk düğünü: saz ve gitarla Türk canlı müzik yapan DJ. Salonlar, davul kuralları ve hafta sonu kapanış saati.',
        en: 'Turkish wedding in Hamburg: DJ with Turkish live music on saz and guitar. Halls, drum rules and weekend nights without a closing hour.',
      },
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'berlin',
    name: { de: 'Berlin', tr: 'Berlin', en: 'Berlin' },
    country: 'de',
    capital: true,
    distanceKm: 510,
    travel: 'far',
    published: true,
    intro: {
      de: 'Ja, DJ Veys reist für türkische und deutsch-türkische Hochzeiten nach Berlin, auch für Kına und Nişan. Berliner Säle reichen bis in vierstellige Gästezahlen, die Trauräume in Neukölln dagegen nur bis 24 Personen. Planen Sie deshalb Standesamt und Feier als zwei getrennte Termine mit eigener Gästeliste.',
      tr: 'Evet, DJ Veys Türk ve Alman-Türk düğünleri, kına ve nişan için Berlin’e geliyor. Berlin’de binin üzerinde kişi alan salonlar var, Neukölln’deki nikâh odaları ise en fazla 24 kişilik. Bu yüzden nikâhı ve düğünü ayrı davetli listeleriyle iki ayrı program olarak planlayın.',
      en: 'Yes, DJ Veys travels to Berlin for Turkish and German-Turkish weddings, and for Kına or Nişan. Berlin halls go up to four-figure guest numbers, while the registry rooms in Neukölln take 24 people at most. So plan the civil ceremony and the party as two events with separate guest lists.',
    },
    route: {
      de: 'Die Straße nach Berlin ist rund 633 Kilometer lang, mit dem Auto ohne Stau etwa sechseinhalb Stunden. Der Transporter mit Ton und Licht braucht länger und fährt am Vortag. Für Kına am Freitag und Hochzeit am Samstag bleibt er in der Stadt.',
      tr: 'Berlin’e karayolu yaklaşık 633 kilometre, trafiksiz otomobille altı buçuk saat kadar. Ses ve ışık yüklü araç daha uzun sürer ve bir gün önceden yola çıkar. Cuma kına, cumartesi düğün varsa ekip şehirde kalır.',
      en: 'The road to Berlin is about 633 kilometres, or around six and a half hours of pure driving for a car. The van with sound and light takes longer and leaves the day before. For Kına on Friday and the wedding on Saturday it stays in town.',
    },
    faq: {
      q: {
        de: 'Dürfen wir in Berlin einmal im Jahr laut feiern?',
        tr: 'Berlin’de yılda bir kez yüksek sesle kutlama hakkımız var mı?',
        en: 'Are we allowed one loud party a year in Berlin?',
      },
      a: {
        de: 'Nein, diese Ausnahme gibt es laut Land Berlin nicht. Von 22 bis 6 Uhr ist Nachtruhe, an Sonn- und Feiertagen gilt ganztägig Ruheschutz. Ein Fest im Hof oder Garten sollten Sie entsprechend früh legen und den lauten Teil in einen gemieteten Saal verlegen.',
        tr: 'Hayır, Berlin eyaletine göre böyle bir istisna yok. 22.00–06.00 arası gece sessizliği, pazar ve tatil günlerinde ise tüm gün gürültü koruması geçerli. Avlu ya da bahçe eğlencesini erken tutun, sesli kısmı kiralık salona alın.',
        en: 'No, according to the state of Berlin there is no such exception. Night rest runs from 10 pm to 6 am, and Sundays and public holidays are protected all day. Keep a courtyard or garden party early and move the loud part into a hired hall.',
      },
    },
    faq2: {
      q: {
        de: 'Was spielen Sie, wenn die Hälfte der Gäste kein Türkisch spricht?',
        tr: 'Misafirlerin yarısı Türkçe bilmiyorsa nasıl ilerliyorsunuz?',
        en: 'What do you play if half our guests speak no Turkish?',
      },
      a: {
        de: 'Halay, Arabesk und Türk-Pop wechseln mit deutschen und internationalen Charts. Bräuche wie Takı Merasimi erklärt DJ Veys kurz auf Deutsch oder Englisch, damit alle wissen, was passiert. Schicken Sie uns von beiden Seiten ein paar Pflichttitel und Ihre Tabu-Lieder.',
        tr: 'Halay, arabesk ve Türkçe pop, Almanca ve uluslararası hitlerle sırayla çalınır. DJ Veys takı merasimi gibi âdetleri Almanca ya da İngilizce kısaca anlatıyor, herkes ne olduğunu anlıyor. İki taraftan vazgeçilmez birkaç şarkıyı ve istemediklerinizi gönderin.',
        en: 'Halay, Arabesk and Turkish pop alternate with German and international charts. DJ Veys briefly explains customs such as the gift ceremony in German or English, so everyone knows what is happening. Send us a few must-plays from both sides and the songs you do not want.',
      },
    },
    local: [
      {
        title: {
          de: 'Golden Event an der Drontheimer Straße',
          tr: 'Drontheimer Straße’de Golden Event',
          en: 'Golden Event on Drontheimer Straße',
        },
        text: {
          de: 'Golden Event Berlin in der Drontheimer Straße nennt laut eigener Angabe zwei Säle für 100 bis 600 und für 600 bis 900 Gäste. Die Seite führt auch Henna-Nacht und Gebetsraum auf.',
          tr: 'Drontheimer Straße’deki Golden Event Berlin, kendi sitesine göre 100–600 ve 600–900 kişilik iki salona sahip. Sitede kına gecesi ve mescit de yer alıyor.',
          en: 'According to its own site, Golden Event Berlin on Drontheimer Straße has two halls, for 100 to 600 and for 600 to 900 guests. It also lists henna nights and a prayer room.',
        },
        source: { label: 'Golden Event Berlin', url: 'https://www.goldenevent-berlin.de/' },
      },
      {
        title: { de: 'WECC am Westhafen', tr: 'Westhafen’da WECC', en: 'WECC at Westhafen' },
        text: {
          de: 'Das WECC in der Westhafenstraße gibt laut eigener Angabe für Hochzeiten einen großen Saal mit 550 bis 1.200 und einen kleinen mit 250 bis 500 Plätzen an. Fragen Sie nach Vorgaben für Catering und Musik.',
          tr: 'Westhafenstraße’deki WECC, kendi sitesine göre düğünler için 550–1.200 kişilik büyük ve 250–500 kişilik küçük bir salon sunuyor. Yemek ve müzik koşullarını sorun.',
          en: 'According to its own site, WECC on Westhafenstraße offers weddings a large hall for 550 to 1,200 and a small one for 250 to 500. Ask about its terms for catering and music.',
        },
        source: { label: 'WECC Westhafen', url: 'https://wecc.de/en/weddings/' },
      },
      {
        title: {
          de: 'Neukölln: höchstens 24 im Trauraum',
          tr: 'Neukölln’de nikâh odası 24 kişilik',
          en: 'Neukölln: 24 people at most',
        },
        text: {
          de: 'Beide Trauräume des Standesamts Neukölln fassen höchstens 24 Personen. Trauungen außerhalb der üblichen Öffnungszeiten kosten 80 Euro, als übliche Tage nennt die Seite nur Werktage.',
          tr: 'Neukölln nikâh dairesinin iki odası da en fazla 24 kişi alıyor. Normal mesai dışındaki nikâhlar 80 euro; sayfada olağan günler olarak yalnız hafta içi geçiyor.',
          en: 'Both wedding rooms at Neukölln registry office hold 24 people at most. Ceremonies outside normal opening hours cost 80 euros, and the page lists only weekdays as regular days.',
        },
        source: {
          label: 'Standesamt Neukölln',
          url: 'https://www.berlin.de/ba-neukoelln/politik-und-verwaltung/aemter/amt-fuer-buergerdienste/standesamt/eheschliessung-221727.php',
        },
      },
      {
        title: {
          de: 'Steglitz-Zehlendorf: Abstand halten',
          tr: 'Steglitz-Zehlendorf’ta mesafe',
          en: 'Steglitz-Zehlendorf: keep your distance',
        },
        text: {
          de: 'Straßenmusik ist im Bezirk werktags von 6 bis 22 Uhr ohne Erlaubnis möglich, aber mindestens 20 Meter von Wohnhäusern entfernt. Ein Gelin Alma direkt an der Haustür deckt diese Regel also nicht ab.',
          tr: 'Bu ilçede sokak müziği hafta içi 06.00–22.00 arasında izinsiz yapılabiliyor, ama konutlardan en az 20 metre uzakta. Yani kapı dibindeki bir gelin alma bu kurala dayandırılamaz.',
          en: 'In this district street music needs no permit on working days from 6 am to 10 pm, but must stay at least 20 metres from homes. So the rule does not cover a gelin alma right at the door.',
        },
        source: {
          label: 'Bezirksamt Steglitz-Zehlendorf',
          url: 'https://www.berlin.de/ba-steglitz-zehlendorf/politik-und-verwaltung/aemter/umwelt-und-naturschutzamt/laerm-luft-und-licht/artikel.1449626.php',
        },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer DJ für Berlin: Säle bis 1.200 Plätze laut Betreiber, Regeln zur Nachtruhe und im Standesamt Neukölln, Saz live dazu.',
        tr: 'Berlin için Türk DJ: işletmeye göre 1.200 kişilik salonlar, gece sessizliği ve Neukölln nikâh kuralları, ayrıca canlı saz.',
        en: 'Turkish DJ for Berlin: halls for up to 1,200 by their own account, night rest rules, Neukölln registry office and live saz.',
      },
    },
    updatedAt: '2026-12-31',
  },

  // ── Österreich ────────────────────────────────────────────────────────────
  {
    slug: 'wien',
    name: { de: 'Wien', tr: 'Viyana', en: 'Vienna' },
    country: 'at',
    capital: true,
    distanceKm: 535,
    travel: 'far',
    verified: true,
    published: true,
    intro: {
      de: 'Ja, DJ Veys kommt für Hochzeit, Kına und Nişan nach Wien, und er hat hier schon gespielt. Eine private Familienfeier fällt nicht unter das Wiener Veranstaltungsgesetz und dessen 100-Dezibel-Grenze. Entscheidend sind deshalb der Vertrag mit dem Saal, dessen Sperrstunde und die Nachbarn.',
      tr: 'Evet, DJ Veys düğün, kına ve nişan için Viyana’ya geliyor, burada daha önce de çaldı. Özel aile kutlamaları Viyana Etkinlik Yasası’na ve oradaki 100 desibel sınırına tabi değil. Bu yüzden belirleyici olan salon sözleşmesi, kapanış saati ve komşular.',
      en: 'Yes, DJ Veys travels to Vienna for weddings, henna nights and engagements, and he has played here before. A private family party does not fall under the Vienna Events Act or its 100-decibel limit. What matters is your venue contract, its closing time and the neighbours.',
    },
    route: {
      de: 'Die Straße von Stuttgart nach Wien ist rund 625 km lang, ohne Verkehr etwa 6 Stunden 35. Mit dem Transporter und der eigenen Anlage dauert es länger. Zoll fällt innerhalb der EU nicht an.',
      tr: 'Stuttgart’tan Viyana’ya karayolu yaklaşık 625 km, trafik yoksa otomobille 6 saat 35 dakika. Kendi ses sistemini taşıyan ekipman aracıyla daha uzun sürer. AB içinde gümrük işlemi yok.',
      en: 'The road from Stuttgart to Vienna is about 625 km, around 6 hours 35 without traffic. With his own system in the van it takes longer. Within the EU there is no customs procedure.',
    },
    faq: {
      q: {
        de: 'Haben Sie schon einmal in Wien gespielt?',
        tr: 'Daha önce Viyana’da çaldınız mı?',
        en: 'Have you played in Vienna before?',
      },
      a: {
        de: 'Ja. DJ Veys hat in Wien gespielt, zu sehen im Instagram-Highlight „Viyana“. Schauen Sie es sich vor dem Vorgespräch an. Dann können Sie gezielt sagen, was Sie für Ihre Feier genauso oder anders möchten.',
        tr: 'Evet. DJ Veys Viyana’da çaldı, Instagram’da öne çıkanlardaki “Viyana” bölümünde görebilirsiniz. Ön görüşmeden önce bir bakın. Böylece düğününüzde neyin benzer, neyin farklı olmasını istediğinizi net söyleyebilirsiniz.',
        en: 'Yes. DJ Veys has played in Vienna, and you can see it in the Instagram highlight “Viyana”. Watch it before the planning call. Then you can say exactly what you would like the same or different at your wedding.',
      },
    },
    faq2: {
      q: {
        de: 'Bis wann dürfen wir in Wien feiern?',
        tr: 'Viyana’da saat kaça kadar kutlayabiliriz?',
        en: 'How late can we celebrate in Vienna?',
      },
      a: {
        de: 'In Restaurant, Gasthaus oder Hotel gilt als Rahmen 2 Uhr, in Bars 4 Uhr, in Diskotheken 6 Uhr. Für eine gemietete Halle ohne Gastbetrieb haben wir keine Regel geprüft. Fragen Sie den Saal nach der Uhrzeit, zu der die Musik enden muss.',
        tr: 'Restoran, lokanta ve otelde genel sınır 02.00, barda 04.00, diskoda 06.00. İşletmesiz kiralanan salonlar için bir kuralı doğrulamadık. Salona müziğin saat kaçta bitmesi gerektiğini sorun.',
        en: 'Restaurants, inns and hotels work to a 2 am frame, bars to 4 am and clubs to 6 am. We have not verified a rule for a hired hall without catering licence. Ask the venue what time the music has to stop.',
      },
    },
    local: [
      {
        title: {
          de: 'Private Feier: keine gesetzliche 100-dB-Grenze',
          tr: 'Özel davette yasal 100 dB sınırı yok',
          en: 'Private party: no statutory 100 dB cap',
        },
        text: {
          de: 'Das Wiener Veranstaltungsgesetz 2020 gilt für öffentliche Veranstaltungen. Familienfeiern zählen nicht dazu. Eine Pegelgrenze kann trotzdem im Saalvertrag stehen, und auf Nachbarn ist weiter Rücksicht zu nehmen.',
          tr: '2020 tarihli Viyana Etkinlik Yasası halka açık etkinlikler içindir, aile kutlamaları bunun dışındadır. Yine de salon sözleşmesinde ses sınırı olabilir ve komşulara saygı gerekir.',
          en: 'The Vienna Events Act 2020 covers public events, and family celebrations are not among them. Your hall contract may still set a level limit, and neighbours still need consideration.',
        },
        source: {
          label: 'RIS: Veranstaltungsgesetz',
          url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=LrW&Gesetzesnummer=20000607',
        },
      },
      {
        title: {
          de: 'Samstags trauen nur als Traumhochzeit',
          tr: 'Cumartesi nikâhı yalnızca Traumhochzeit ile',
          en: 'Saturday weddings: special programme only',
        },
        text: {
          de: 'Die Wiener Standesämter trauen Montag bis Freitag. Samstags gibt es nur die „Traumhochzeit“ um 10, 12 oder 14 Uhr, laut Stadt für 995 Euro ohne Beilagen. Am 24. und 31. Dezember finden keine statt.',
          tr: 'Viyana evlendirme daireleri pazartesiden cumaya nikâh kıyıyor. Cumartesi yalnızca “Traumhochzeit” var, saat 10, 12 veya 14’te, belediyeye göre ekler hariç 995 avro. 24 ve 31 Aralık’ta yapılmıyor.',
          en: 'Vienna’s registry offices marry from Monday to Friday. On Saturdays there is only the “Traumhochzeit” programme at 10 am, noon or 2 pm, 995 euros excluding document fees, according to the city. None on 24 or 31 December.',
        },
        source: {
          label: 'Stadt Wien',
          url: 'https://www.wien.gv.at/zusammenleben/traumhochzeit-reservierung-kosten',
        },
      },
      {
        title: {
          de: 'Dolmetscher bei Anmeldung und Trauung',
          tr: 'Başvuru ve nikâhta tercüman',
          en: 'Interpreter for notice and ceremony',
        },
        text: {
          de: 'Wer nicht genügend Deutsch spricht, braucht laut Stadt Wien bei der Anmeldung zur Eheschließung und bei der Trauung einen geeigneten Dolmetscher. Denken Sie daran, wenn ein Partner frisch aus der Türkei kommt.',
          tr: 'Viyana Belediyesi’ne göre yeterince Almanca bilmeyenler hem evlilik başvurusunda hem nikâhta uygun bir tercüman getirmeli. Eşlerden biri Türkiye’den yeni geldiyse bunu unutmayın.',
          en: 'According to the city, anyone without enough German needs a suitable interpreter both when giving notice and at the ceremony. Remember this if one partner has recently arrived from Turkey.',
        },
        source: { label: 'Stadt Wien', url: 'https://www.wien.gv.at/amtswege/eheschliessung-anmeldung' },
      },
      {
        title: {
          de: 'Saal mit Henna-Abend im 22. Bezirk',
          tr: '22. bölgede kına gecesine de uygun salon',
          en: '22nd district hall with henna nights',
        },
        text: {
          de: 'Laut eigener Seite hat der Hochzeitssaal in der Niedermoserstraße 20 zwei Räume für 270 und 88 Gäste. Er richtet sich an verschiedene Kulturen und nennt ausdrücklich den Henna-Abend.',
          tr: 'Niedermoserstraße 20’deki Hochzeitssaal, kendi sitesine göre 270 ve 88 kişilik iki salona sahip. Farklı kültürlere hitap ediyor ve kına gecesini açıkça anıyor.',
          en: 'According to its own site, the Hochzeitssaal at Niedermoserstraße 20 has two rooms for 270 and 88 guests. It addresses different cultures and expressly mentions henna nights.',
        },
        source: { label: 'Hochzeitssaal Wien', url: 'https://hochzeitsaal.at/' },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer Hochzeits-DJ für Wien, hier schon aufgetreten. Halay, Saz und Kına, dazu Sperrstunde, Trauung am Samstag und Dolmetscher beim Standesamt.',
        tr: 'Viyana’da daha önce çalmış Türk DJ: halay, saz, kına. Kapanış saati, cumartesi nikâhı ve nikâhta tercüman hakkında bilgi.',
        en: 'Turkish wedding DJ for Vienna, where he has already played. Halay, saz and henna night, plus closing times, Saturday ceremonies and registry interpreters.',
      },
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'graz',
    name: { de: 'Graz', tr: 'Graz', en: 'Graz' },
    country: 'at',
    capital: false,
    distanceKm: 505,
    travel: 'far',
    published: true,
    intro: {
      de: 'Ja, Sie können DJ Veys für Hochzeit, Kına oder Nişan in Graz buchen, mit Halay, Arabesk, türkischem Pop und Saz live. Gut zu wissen für die Planung: Im Gasthaus endet der Abend grundsätzlich um 2 Uhr. Von Faschingssamstag bis Aschermittwoch und zu Silvester gibt es keine Sperrstunde.',
      tr: 'Evet, DJ Veys Graz’da düğün, kına ve nişan için de rezervasyona açık. Programda halay, arabesk, Türkçe pop ve canlı saz var. Planlarken bilin: lokantada akşam kural olarak 02.00’de biter. Karnaval cumartesisinden Kül Çarşambası’na kadar ve yılbaşı gecesinde kapanış saati yoktur.',
      en: 'Yes, DJ Veys takes bookings in Graz for weddings, henna nights and engagements, with halay, Arabesk, Turkish pop and live saz. Worth knowing early: at an inn the evening generally ends at 2 am. From Carnival Saturday to Ash Wednesday and on New Year’s Eve there is no closing hour.',
    },
    route: {
      de: 'Bis Graz sind es auf der Straße rund 626 km, ohne Verkehr knapp sieben Stunden. Mit beladenem Transporter wird daraus ein langer Fahrtag. Ton und Licht kommen mit oder werden in der Steiermark gemietet.',
      tr: 'Graz’a karayolu yaklaşık 626 km, trafik yoksa otomobille yedi saate yakın. Yüklü ekipman aracıyla uzun bir yol günü olur. Ses ve ışık ya beraber gelir ya da Steiermark’ta kiralanır.',
      en: 'Graz is about 626 km by road, just under seven hours without traffic. In a loaded van that is a long day of driving. Sound and light come along or are hired in Styria.',
    },
    faq: {
      q: {
        de: 'Reicht ein Abend in Graz für das ganze Programm?',
        tr: 'Graz’da tek akşam bütün programa yeter mi?',
        en: 'Is one evening in Graz enough for the whole programme?',
      },
      a: {
        de: 'Ja, wenn die Uhrzeiten vorher stehen. Nennen Sie uns das Ende laut Saalvertrag. Dann legen wir von dort rückwärts fest, wann Einzug, Takı, Torte und Halay kommen, damit nichts Wichtiges in die letzte halbe Stunde rutscht.',
        tr: 'Evet, saatler önceden belliyse. Salon sözleşmesindeki bitiş saatini söyleyin. Girişin, takı merasiminin, pastanın ve halayın zamanını oradan geriye doğru belirleyelim; önemli hiçbir şey son yarım saate kalmasın.',
        en: 'Yes, if the times are fixed beforehand. Tell us the end time in your venue contract. We then work backwards to place the entrance, the gold ceremony, the cake and halay, so nothing important slips into the last half hour.',
      },
    },
    faq2: {
      q: {
        de: 'Welche Musik läuft bei der Trauung im Rathaus?',
        tr: 'Belediye binasındaki nikâhta hangi müzik çalıyor?',
        en: 'What music plays at the town hall ceremony?',
      },
      a: {
        de: 'Sie können drei Lieder wählen, etwa für Einzug, Ringwechsel und Auszug. Eigene Wünsche geben Sie dem Standesamt auf einem USB-Stick. Sagen Sie uns die Titel, damit wir sie abends nur dann wiederholen, wenn Sie das möchten.',
        tr: 'Giriş, yüzük takma ve çıkış için örneğin üç şarkı seçebilirsiniz. Kendi isteklerinizi evlendirme dairesine USB bellekle verirsiniz. Seçtiklerinizi bize de söyleyin; akşam yalnızca isterseniz tekrar çalalım.',
        en: 'You can choose three songs, for example for the entrance, the rings and the exit. Hand your own choices to the registry office on a USB stick. Tell us the titles so we only repeat them in the evening if you want that.',
      },
    },
    local: [
      {
        title: {
          de: 'Sperrstunde: Gasthaus 2 Uhr, Bar 5 Uhr',
          tr: 'Kapanış: lokanta 02.00, bar 05.00',
          en: 'Closing: inns 2 am, bars 5 am',
        },
        text: {
          de: 'Die steirische Regelung nennt für Gasthaus und Restaurant 2 Uhr, für Café, Bar und Disco 5 Uhr. Von Faschingssamstag bis Aschermittwoch und zu Silvester entfällt sie.',
          tr: 'Steiermark düzenlemesine göre lokanta ve restoran için 02.00, kafe, bar ve disko için 05.00 geçerli. Karnaval cumartesisinden Kül Çarşambası’na kadar ve yılbaşı gecesinde uygulanmaz.',
          en: 'The Styrian rules set 2 am for inns and restaurants and 5 am for cafés, bars and clubs. It does not apply from Carnival Saturday to Ash Wednesday or on New Year’s Eve.',
        },
        source: {
          label: 'RIS: Sperrzeiten Steiermark',
          url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=LrStmk&Gesetzesnummer=20000263',
        },
      },
      {
        title: {
          de: 'Standesamt: Dolmetscher ohne Verwandtschaft',
          tr: 'Nikâhta akraba tercüman olamaz',
          en: 'Registry: no relative as interpreter',
        },
        text: {
          de: 'Wer nicht ausreichend Deutsch spricht, braucht zur Trauung eine dolmetschende Person. Sie muss volljährig sein, darf nicht mit Ihnen verwandt oder verschwägert sein und nicht zugleich Trauzeuge sein.',
          tr: 'Yeterince Almanca bilmiyorsanız nikâh için tercüman gerekir. Tercüman reşit olmalı, sizinle kan ya da evlilik yoluyla akraba olmamalı ve aynı anda şahitlik yapmamalı.',
          en: 'Without enough German you need an interpreter at the ceremony. That person must be an adult, must not be related to you by blood or marriage and cannot also act as a witness.',
        },
        source: {
          label: 'Stadt Graz',
          url: 'https://www.graz.at/cms/dokumente/10025374_7744337/a01f68d0/Informationsblatt%20TRAUUNGSSAAL.pdf',
        },
      },
      {
        title: {
          de: 'Rathaus: höchstens drei Autos parken',
          tr: 'Belediye önünde üç araca izin var',
          en: 'Town hall: three cars allowed',
        },
        text: {
          de: 'Für die Trauung dürfen höchstens drei Fahrzeuge beim Rathaus parken. Die Kennzeichen schicken Sie dem Standesamt spätestens drei Tage vorher. Planen Sie den Hochzeitskonvoi entsprechend. Reis und Blumen streuen ist nicht erlaubt.',
          tr: 'Nikâh süresince belediye binası çevresine en fazla üç araç park edebilir. Plakaları en geç üç gün önce evlendirme dairesine gönderin ve gelin konvoyunu ona göre planlayın. Pirinç ve çiçek atmak yasak.',
          en: 'No more than three vehicles may park by the town hall during your ceremony. Send the number plates to the registry office at least three days ahead and plan the wedding convoy around this. Throwing rice or flowers is not allowed.',
        },
        source: {
          label: 'Stadt Graz: Trauungssaal',
          url: 'https://www.graz.at/cms/dokumente/10025374_7744337/a01f68d0/Informationsblatt%20TRAUUNGSSAAL.pdf',
        },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer Hochzeits-DJ für Graz: Halay, Saz und Kına. Dazu Sperrstunde in der Steiermark, Dolmetscher beim Standesamt und Autos am Rathaus.',
        tr: 'Graz için Türk düğün DJ’i: halay, saz, kına. Ayrıca Steiermark’ta kapanış saati, nikâhta tercüman ve belediye önündeki araçlar.',
        en: 'Planning a Turkish wedding in Graz: halay and live saz, Styrian closing hours, registry interpreters and cars at the town hall.',
      },
    },
    updatedAt: '2026-12-31',
  },

  // ── Schweiz ───────────────────────────────────────────────────────────────
  {
    slug: 'bern',
    name: { de: 'Bern', tr: 'Bern', en: 'Bern' },
    country: 'ch',
    capital: true,
    distanceKm: 240,
    travel: 'far',
    published: true,
    intro: {
      de: 'Ja, DJ Veys ist für türkische und deutsch-türkische Hochzeiten in Bern buchbar, auch für Kına und Nişan. Der Kanton macht es Brautpaaren leicht: Für eine Hochzeit mit persönlich eingeladenen Gästen braucht ein Gastgewerbebetrieb keine Überzeitbewilligung. Rücksicht auf die Nachbarn bleibt Pflicht.',
      tr: 'Evet, Bern’deki Türk ve Alman-Türk düğünleri, kına ve nişan için DJ Veys’i ayırtabilirsiniz. Kanton çiftlerin işini kolaylaştırıyor: davetlilerin kişisel olarak çağrıldığı bir düğün için işletmenin ek saat izni alması gerekmiyor. Komşulara özen göstermek yine şart.',
      en: 'Yes, DJ Veys is available in Bern for Turkish and German-Turkish weddings, henna nights and engagements. The canton makes it easy for couples: a licensed venue needs no late-hours permit for a wedding with personally invited guests. Consideration for neighbours still applies.',
    },
    route: {
      de: 'Von Stuttgart nach Bern führen rund 294 Straßenkilometer, ohne Verkehr etwa 3 Stunden 45. Für die mitgebrachte Anlage ist eine vorübergehende Einfuhr in die Schweiz nötig, üblich per Carnet ATA. Die Steckdosen dort sind Typ J.',
      tr: 'Stuttgart ile Bern arası karayoluyla yaklaşık 294 km, trafik yoksa otomobille 3 saat 45 dakika. Getirilen ses sistemi için İsviçre’ye geçici ithalat gerekir, genellikle ATA Karnesi’yle. Oradaki prizler J tipidir.',
      en: 'Bern is about 294 road kilometres from Stuttgart, roughly 3 hours 45 without traffic. Equipment brought along needs a temporary import into Switzerland, usually by ATA Carnet. Sockets there are type J.',
    },
    faq: {
      q: {
        de: 'Wer ist für die Lautstärke verantwortlich?',
        tr: 'Ses seviyesinden kim sorumlu?',
        en: 'Who is responsible for the volume?',
      },
      a: {
        de: 'Nach der Schallverordnung der Veranstalter, bei einer privaten Hochzeit also in der Regel Sie oder wen Sie damit beauftragen. Klären Sie früh mit dem Saal, wer eine nötige Meldung einreicht und wer den Pegel misst. Sagen Sie uns, wie laut der Tanzteil werden soll.',
        tr: 'Ses yönetmeliğine göre organizatör; özel bir düğünde bu genellikle siz ya da görevlendirdiğiniz kişidir. Gerekirse bildirimi kimin yapacağını ve seviyeyi kimin ölçeceğini salonla erkenden netleştirin. Dans bölümünün ne kadar yüksek olmasını istediğinizi bize söyleyin.',
        en: 'Under the sound ordinance it is the organiser, which at a private wedding usually means you or whoever you appoint. Agree early with the venue who files any notification and who measures the level. Tell us how loud you want the dancing to be.',
      },
    },
    faq2: {
      q: {
        de: 'Moderieren Sie auch auf Berndeutsch?',
        tr: 'Bern Almancasıyla da sunuculuk yapıyor musunuz?',
        en: 'Do you also host in Bernese German?',
      },
      a: {
        de: 'Nein. DJ Veys moderiert auf Hochdeutsch, Türkisch und Englisch. Wenn Freunde aus Bern lieber Mundart hören, kann ein Trauzeuge einzelne Ansagen oder die Rede übernehmen. Das stimmen wir vorher in den Ablauf ein.',
        tr: 'Hayır. DJ Veys standart Almanca, Türkçe ve İngilizce sunuculuk yapıyor. Bernli arkadaşlarınız kendi ağızlarını duymak isterse bir sağdıç birkaç anonsu ya da konuşmayı üstlenebilir. Bunu akışa önceden koyarız.',
        en: 'No. DJ Veys hosts in standard German, Turkish and English. If friends from Bern would like to hear dialect, a best man or maid of honour can take a few announcements or the speech. We fit that into the running order beforehand.',
      },
    },
    local: [
      {
        title: {
          de: 'Hochzeit: keine Überzeitbewilligung nötig',
          tr: 'Düğün için ek saat izni gerekmez',
          en: 'Weddings need no late-hours permit',
        },
        text: {
          de: 'Gastgewerbebetriebe schließen sonst spätestens um 0.30 Uhr. Familienanlässe wie Hochzeiten mit persönlich eingeladenen Gästen sind davon nach Artikel 15 ausgenommen. Die Pflicht zur Rücksicht auf die Nachbarschaft bleibt.',
          tr: 'İşletmeler normalde en geç 00.30’da kapanır. Davetlilerin kişisel olarak çağrıldığı düğün gibi aile kutlamaları 15. madde uyarınca bundan muaftır. Komşuları rahatsız etmeme yükümlülüğü sürer.',
          en: 'Licensed premises otherwise close by 12.30 am. Under article 15, family occasions such as weddings with personally invited guests are exempt. The duty to avoid disturbing the neighbourhood remains.',
        },
        source: { label: 'Gastgewerbegesetz Kanton Bern', url: 'https://be.lexwork.naz.ch/de/dta/935.11.pdf' },
      },
      {
        title: {
          de: 'Ab 96 dB(A) über drei Stunden: Ruhezone',
          tr: '3 saati aşan 96 dB(A): dinlenme alanı',
          en: 'Above 96 dB(A) for 3 hours: quiet zone',
        },
        text: {
          de: 'Die Schweizer Schallverordnung gilt auch privat. Läuft Musik länger als drei Stunden mit mehr als 96 dB(A) im Stundenmittel, braucht es eine Ausgleichszone und eine Pegelaufzeichnung. Schon über 93 dB(A) muss die Feier gemeldet werden.',
          tr: 'İsviçre’nin ses yönetmeliği özel davetlerde de geçerli. Saatlik ortalaması 96 dB(A) üstündeki müzik üç saati aşarsa dinlenme alanı ve seviye kaydı gerekir. 93 dB(A) üstünde ise davet ayrıca bildirilmelidir.',
          en: 'The Swiss sound ordinance applies to private events too. Music above an hourly average of 96 dB(A) for more than three hours requires a quiet zone and level recording. Above 93 dB(A) the event must also be notified.',
        },
        source: {
          label: 'Bundesamt für Gesundheit',
          url: 'https://www.bag.admin.ch/dam/de/sd-web/YE91ECm2uBte/V-NISSG_Vollzugshilfe%20Schall_%20DE.pdf',
        },
      },
      {
        title: {
          de: 'Saal-Idee: Kursaal an der Kornhausstrasse',
          tr: 'Salon fikri: Kursaal Bern',
          en: 'A venue to look at: Kursaal Bern',
        },
        text: {
          de: 'Der Kursaal Bern an der Kornhausstrasse bietet laut eigener Seite Hochzeiten an. Eine Gästezahl steht dort nicht. Fragen Sie nach Saalgröße, Endzeit und ob ein eigener DJ spielen darf.',
          tr: 'Kornhausstrasse’deki Kursaal Bern kendi sitesine göre düğün kabul ediyor. Sitede kişi sayısı yazmıyor. Salon büyüklüğünü, bitiş saatini ve dışarıdan DJ getirip getiremeyeceğinizi sorun.',
          en: 'According to its own site, the Kursaal Bern on Kornhausstrasse hosts weddings. The page gives no guest number. Ask about room size, end time and whether you may bring your own DJ.',
        },
        source: { label: 'Kursaal Bern', url: 'https://kursaal-bern.ch/en/plan/event-formats/weddings' },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer Hochzeits-DJ für Bern: Halay, Saz, Kına. Warum Hochzeiten im Kanton keine Überzeitbewilligung brauchen und was bei der Lautstärke gilt.',
        tr: 'Bern’de halay, saz ve kına. Kantonda düğünlerin neden ek saat izni istemediği ve ses seviyesinde neyin geçerli olduğu.',
        en: 'Halay, saz and henna night in Bern. Why weddings in the canton need no late-hours permit, and which volume rules apply.',
      },
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'zuerich',
    name: { de: 'Zürich', tr: 'Zürih', en: 'Zurich' },
    country: 'ch',
    capital: false,
    distanceKm: 165,
    travel: 'near',
    published: true,
    intro: {
      de: 'Ja, Sie können DJ Veys für Ihre Hochzeit, Kına oder Nişan in Zürich und der Deutschschweiz buchen. Er legt Halay, Arabesk, türkischen Pop und internationale Hits auf und spielt Saz live. Planen Sie früh die Lautstärke: In der Schweiz gilt für verstärkte Musik eine Bundesverordnung, auch bei privaten Feiern.',
      tr: 'Evet, Zürih’te ve Almanca konuşulan İsviçre’de düğün, kına ya da nişanınız için DJ Veys’i ayırtabilirsiniz. Halay, arabesk, Türkçe pop ve yabancı hitler çalıyor, canlı saz da var. Ses seviyesini erken planlayın: İsviçre’de hoparlörden verilen müzik için federal bir yönetmelik geçerli, özel davetlerde de.',
      en: 'Yes, you can book DJ Veys for your wedding, henna night or engagement in Zurich and German-speaking Switzerland. He plays halay, Arabesk, Turkish pop and international hits, with live saz. Plan the volume early: a Swiss federal ordinance covers amplified music, at private parties too.',
    },
    route: {
      de: 'Auf der Straße sind es von Stuttgart rund 219 km, ohne Verkehr etwa 2 Stunden 40. Seine Anlage kommt im Transporter mit und wird dafür vorübergehend in die Schweiz eingeführt, üblich mit Carnet ATA. Schweizer Steckdosen sind Typ J, Schuko-Stecker brauchen einen Adapter.',
      tr: 'Stuttgart’tan Zürih’e karayolu yaklaşık 219 km, trafik yoksa otomobille 2 saat 40 dakika. Ses sistemi ekipman aracıyla gelir ve İsviçre’ye geçici ithalatla girer, genellikle ATA Karnesi’yle. İsviçre prizleri J tipidir, Schuko fişler için adaptör gerekir.',
      en: 'By road it is about 219 km from Stuttgart, roughly 2 hours 40 without traffic. His system travels by van and enters Switzerland as a temporary import, usually with an ATA Carnet. Swiss sockets are type J, so German plugs need an adapter.',
    },
    faq: {
      q: {
        de: 'Gibt es beim Zoll etwas zu beachten?',
        tr: 'Gümrükte dikkat edilmesi gereken bir şey var mı?',
        en: 'Is there anything to know about customs?',
      },
      a: {
        de: 'Ja, für mitgebrachte Technik. Sie wird vorübergehend eingeführt und wieder ausgeführt, üblich mit einem Carnet ATA. Wird Ton und Licht in der Schweiz gemietet, entfällt das. Welcher Weg zu Ihrer Feier passt, klären Sie mit DJ Veys vor der Zusage.',
        tr: 'Evet, Almanya’dan getirilen ekipman için. Geçici olarak ithal edilip geri çıkarılır, genellikle ATA Karnesi’yle. Ses ve ışık İsviçre’de kiralanırsa buna gerek kalmaz. Düğününüz için hangisinin uygun olduğunu onay vermeden önce DJ Veys ile netleştirin.',
        en: 'Yes, for equipment brought from Germany. It is imported temporarily and taken out again, usually with an ATA Carnet. If sound and light are hired in Switzerland, this falls away. Settle with DJ Veys which way suits your wedding before you commit.',
      },
    },
    faq2: {
      q: {
        de: 'Wie lange dürfen wir in Zürich feiern?',
        tr: 'Zürih’te saat kaça kadar kutlayabiliriz?',
        en: 'How late can we party in Zurich?',
      },
      a: {
        de: 'Das entscheidet die Bewilligung Ihres Saals. Fragen Sie vor der Unterschrift, bis wann er an Ihrem Datum offen sein darf und bis wann Musik laufen darf. Beide Uhrzeiten gehören in den Vertrag. Danach richten wir Takı, Torte und Halay aus.',
        tr: 'Bunu salonun izni belirler. İmzadan önce sizin tarihinizde salonun kaça kadar açık olabileceğini ve müziğin kaça kadar çalabileceğini sorun. İki saat de sözleşmeye yazılsın. Takı, pasta ve halayı ona göre yerleştiririz.',
        en: 'The venue’s permit decides. Before you sign, ask how late it may stay open on your date and how late music may play. Both times belong in the contract. We then place the gold ceremony, the cake and halay around them.',
      },
    },
    local: [
      {
        title: {
          de: 'Lautstärke: ab 93 dB(A) Meldepflicht',
          tr: 'Ses: 93 dB(A) üstü bildirilmeli',
          en: 'Volume: notify above 93 dB(A)',
        },
        text: {
          de: 'Liegt das Stundenmittel verstärkter Musik über 93 dB(A), muss der Veranstalter die Feier 14 Tage vorher melden, den Pegel messen und Gehörschutz gratis abgeben. Mehr als 100 dB(A) im Stundenmittel sind nicht erlaubt.',
          tr: 'Yükseltilmiş müziğin saatlik ortalaması 93 dB(A) üzerindeyse, organizatör daveti 14 gün önceden bildirmeli, seviyeyi ölçmeli ve ücretsiz kulak koruyucu dağıtmalı. Saatlik ortalamada 100 dB(A) üstü yasaktır.',
          en: 'If amplified music averages more than 93 dB(A) over an hour, the organiser must notify the event 14 days ahead, monitor the level and hand out free ear protection. An hourly average above 100 dB(A) is not allowed.',
        },
        source: {
          label: 'Bundesamt für Gesundheit',
          url: 'https://www.bag.admin.ch/dam/de/sd-web/YE91ECm2uBte/V-NISSG_Vollzugshilfe%20Schall_%20DE.pdf',
        },
      },
      {
        title: {
          de: 'Die Meldung ist keine Bewilligung',
          tr: 'Bildirim, izin yerine geçmez',
          en: 'Notification is not a permit',
        },
        text: {
          de: 'Der Kanton Zürich weist darauf hin, dass die Schallmeldung eine Bewilligung nicht ersetzt. Klären Sie mit dem Saal, wer die Meldung einreicht und ob für Ihren Anlass zusätzlich eine Bewilligung nötig ist.',
          tr: 'Zürih Kantonu, ses bildiriminin izin yerine geçmediğini belirtiyor. Bildirimi kimin yapacağını ve davetiniz için ayrıca izin gerekip gerekmediğini salonla netleştirin.',
          en: 'The canton of Zurich points out that the sound notification does not replace a permit. Agree with the venue who files it and whether your event needs a permit as well.',
        },
        source: { label: 'Kanton Zürich', url: 'https://www.zh.ch/de/umwelt-tiere/laerm-schall/schall-laser.html' },
      },
      {
        title: {
          de: 'Gaststätten: geschlossen von 24 bis 5 Uhr',
          tr: 'İşletmeler 24.00–05.00 arası kapalı',
          en: 'Licensed premises close at midnight',
        },
        text: {
          de: 'Das Verwaltungsgericht gibt 2019 die Regel des Gastgewerbegesetzes wieder: Gastwirtschaften sind von 24 bis 5 Uhr geschlossen, Ausnahmen werden bewilligt. Für Ihren Abend zählt, was der Saal tatsächlich bewilligt hat.',
          tr: 'İdare Mahkemesi 2019 tarihli kararında yasadaki kuralı aktarıyor: işletmeler 24.00 ile 05.00 arasında kapalıdır, istisnalar izne bağlıdır. Sizin akşamınız için salonun gerçekte aldığı izin geçerlidir.',
          en: 'A 2019 ruling of the administrative court restates the hospitality law: licensed premises are closed from midnight to 5 am, with exceptions by permit. What counts for your evening is the permit the venue actually holds.',
        },
        source: {
          label: 'Verwaltungsgericht Zürich',
          url: 'https://entscheidsuche.ch/docs/ZH_Verwaltungsgericht/ZH_VG_001_-VB-2019-00268_18-12-2019.html',
        },
      },
      {
        title: {
          de: 'Große Feier: Stadthalle Dietikon',
          tr: 'Kalabalık davet: Stadthalle Dietikon',
          en: 'Large party: Stadthalle Dietikon',
        },
        text: {
          de: 'Für große Familien lohnt ein Blick nach Dietikon bei Zürich. Die Stadthalle an der Fondlistrasse nennt laut eigener Angabe 870 Plätze beim Bankett. Ob und zu welchen Bedingungen sie Hochzeiten annimmt, erfragen Sie dort.',
          tr: 'Geniş aileler Zürih yakınındaki Dietikon’a bakabilir. Fondlistrasse’deki Stadthalle, kendi sitesine göre ziyafet düzeninde 870 kişi alıyor. Düğün kabul edip etmediğini ve koşulları salona sorun.',
          en: 'Large families can look at Dietikon near Zurich. According to its own site, the Stadthalle on Fondlistrasse seats 870 for a banquet. Ask the hall whether it takes weddings and on what terms.',
        },
        source: { label: 'Stadthalle Dietikon', url: 'https://www.stadthalle-dietikon.ch/' },
      },
    ],
    seo: {
      title: {
        de: 'Türkischer DJ Zürich & Schweiz: Hochzeit & Kına | DJ Veys',
        tr: 'Zürih ve İsviçre Türk DJ: Düğün & Kına | DJ Veys',
        en: 'Turkish DJ Zurich & Switzerland: Weddings | DJ Veys',
      },
      h1: {
        de: 'Türkischer DJ für Zürich und die Schweiz',
        tr: 'Zürih ve İsviçre için Türk DJ',
        en: 'Turkish DJ for Zurich and Switzerland',
      },
      description: {
        de: 'Türkischer Hochzeits-DJ für Zürich und die Schweiz: Halay, Saz live, Kına. Mit Hinweisen zur Schweizer Lautstärkeregel und zum Zoll für die Technik.',
        tr: 'Zürih ve İsviçre’deki çiftler için halay, canlı saz ve kına. İsviçre’nin ses kuralı ile ekipmanın gümrüğü hakkında net bilgiler.',
        en: 'Halay, live saz and henna night for couples in Zurich and German-speaking Switzerland, with the Swiss volume rule and equipment customs explained.',
      },
    },
    updatedAt: '2026-12-31',
  },

  // ── Niederlande ───────────────────────────────────────────────────────────
  {
    slug: 'amsterdam',
    name: { de: 'Amsterdam', tr: 'Amsterdam', en: 'Amsterdam' },
    country: 'nl',
    capital: true,
    distanceKm: 500,
    travel: 'far',
    published: true,
    intro: {
      de: 'Ja, DJ Veys kommt für türkische Hochzeiten, Kına und Verlobung nach Amsterdam, mit Halay, türkischem Pop und internationalen Hits. Säle für sehr unterschiedliche Größen gibt es in der Stadt und am Flughafen. Die Endzeit hängt an der Genehmigung des Saals, fragen Sie sie früh ab.',
      tr: 'Evet, DJ Veys Amsterdam’daki Türk düğünleri, kına ve nişan için geliyor: halay, Türkçe pop ve yabancı hitler. Şehirde ve havalimanı yakınında farklı büyüklükte salonlar var. Bitiş saati salonun iznine bağlı, bunu erkenden sorun.',
      en: 'Yes, DJ Veys travels to Amsterdam for Turkish weddings, henna nights and engagements, with halay, Turkish pop and international hits. There are halls of very different sizes in the city and near the airport. The end time depends on the venue’s permit, so ask early.',
    },
    route: {
      de: 'Rund 617 km Straße liegen zwischen Stuttgart und Amsterdam, ohne Verkehr etwa 6 Stunden 35. Rechnen Sie für den Transporter mit mindestens sieben Stunden. Die Anlage reist darin mit, Zoll gibt es keinen.',
      tr: 'Stuttgart ile Amsterdam arası karayoluyla yaklaşık 617 km, trafik yoksa otomobille 6 saat 35 dakika. Ekipman aracı için en az yedi saat hesaplayın. Ses sistemi onunla gelir, gümrük yoktur.',
      en: 'About 617 km of road lie between Stuttgart and Amsterdam, around 6 hours 35 without traffic. Allow at least seven hours for the van. The system travels in it, with no customs.',
    },
    faq: {
      q: {
        de: 'Moderieren Sie auch auf Niederländisch?',
        tr: 'Felemenkçe sunuculuk da yapıyor musunuz?',
        en: 'Do you host in Dutch as well?',
      },
      a: {
        de: 'Nein, auf Niederländisch moderiert DJ Veys nicht. Wenn viele Gäste nur Niederländisch sprechen, bitten Sie eine Freundin oder einen Cousin, die wichtigsten Ansagen zu übersetzen. Halay, Charts und die Einladung zur Tanzfläche versteht man auch so.',
        tr: 'Hayır, DJ Veys Felemenkçe sunuculuk yapmıyor. Misafirlerin çoğu yalnızca Felemenkçe konuşuyorsa bir arkadaşınızdan ya da kuzeninizden önemli anonsları çevirmesini isteyin. Halayı ve hitleri herkes anlar.',
        en: 'No, DJ Veys does not host in Dutch. If many guests speak only Dutch, ask a friend or cousin to translate the main announcements. Halay, chart hits and an open dance floor need no translation.',
      },
    },
    faq2: {
      q: {
        de: 'Bis wann darf die Hochzeit in Amsterdam laufen?',
        tr: 'Amsterdam’da düğün kaça kadar sürebilir?',
        en: 'How late can a wedding run in Amsterdam?',
      },
      a: {
        de: 'Das legt die Genehmigung des jeweiligen Saals fest. Verlangen Sie die Endzeit für Ihr Datum schriftlich, bevor Sie buchen. Nennen Sie uns die Uhrzeit, dann planen wir den letzten Halay darauf hin.',
        tr: 'Bunu her salonun kendi izni belirliyor. Salonu tutmadan önce sizin tarihiniz için bitiş saatini yazılı isteyin. Saati bize söyleyin; son halayı ona göre planlayalım.',
        en: 'That depends on the licence of the venue. Ask for the end time on your date in writing before you book. Tell us the time and we plan the last halay around it.',
      },
    },
    local: [
      {
        title: {
          de: 'Noord: alkoholfreier Saal mit Halal-Küche',
          tr: 'Noord’da alkolsüz, helal mutfaklı salon',
          en: 'Noord: alcohol-free hall, halal food',
        },
        text: {
          de: 'Partycentrum Noord auf der NDSM-Werft nennt laut eigener Seite zwei Säle für je 80 bis 220 Gäste, zusammen bis 350, alkoholfrei und mit Halal-Catering. Interessant, wenn die Feier in getrennten Räumen laufen soll.',
          tr: 'NDSM tersanesindeki Partycentrum Noord, kendi sitesine göre 80–220 kişilik iki salon, toplam 350 kişi, alkolsüz ortam ve helal catering sunuyor. Ayrı salonlu bir düzen isteyenler için dikkate değer.',
          en: 'According to its own site, Partycentrum Noord on the NDSM wharf has two halls for 80 to 220 guests each, up to 350 in total, alcohol-free with halal catering. Useful if you want separate rooms.',
        },
        source: {
          label: 'Partycentrum Noord',
          url: 'https://www.partycentrum-noord.nl/blog/turkse-bruiloft-in-amsterdam-noord-mogelijkheden/',
        },
      },
      {
        title: {
          de: 'Aalsmeerderbrug: bis 1.000 Gäste',
          tr: 'Aalsmeerderbrug: 1.000 kişiye kadar',
          en: 'Aalsmeerderbrug: up to 1,000 guests',
        },
        text: {
          de: 'Arendshoeve in Aalsmeerderbrug hat eine eigene Seite zur türkischen Hochzeit und nennt bis zu 1.000 Personen, exklusive Nutzung und kostenlose Parkplätze für Gäste.',
          tr: 'Aalsmeerderbrug’daki Arendshoeve’nin Türk düğünlerine özel bir sayfası var; 1.000 kişiye kadar, mekânın yalnız size ait olmasını ve misafirler için ücretsiz otoparkı belirtiyor.',
          en: 'Arendshoeve in Aalsmeerderbrug has its own page on Turkish weddings and states room for up to 1,000 people, exclusive use and free parking for guests.',
        },
        source: { label: 'Arendshoeve', url: 'https://www.arendshoeve.com/turkse-bruiloft/' },
      },
      {
        title: {
          de: 'Skypalace: 100 bis 500 Gäste',
          tr: 'Skypalace: 100–500 kişilik',
          en: 'Skypalace: 100 to 500 guests',
        },
        text: {
          de: 'Der Skypalace an der Jan Rebelstraat gibt auf seiner Hochzeitsseite eine Kapazität von 100 bis 500 Gästen an. Klären Sie dort Endzeit, Lautstärke und ob ein externer DJ spielen darf.',
          tr: 'Jan Rebelstraat’taki Skypalace düğün sayfasında 100 ile 500 misafir kapasitesi belirtiyor. Bitiş saatini, ses sınırını ve dışarıdan DJ getirilip getirilemeyeceğini sorun.',
          en: 'Skypalace on Jan Rebelstraat states a capacity of 100 to 500 guests on its wedding page. Ask about the end time, volume limits and whether an outside DJ may play.',
        },
        source: { label: 'Skypalace', url: 'https://skypalace.nl/bruiloft/' },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer Hochzeits-DJ für Amsterdam: Halay und Saz live, Säle von Noord bis Aalsmeerderbrug mit Kapazitäten und Fragen, die Sie dem Saal stellen.',
        tr: 'Amsterdam için Türk düğün DJ’i: halay ve canlı saz. Noord’dan Aalsmeerderbrug’a salonlar, kapasiteler ve salona sormanız gerekenler.',
        en: 'Turkish wedding DJ for Amsterdam: halay and live saz, halls from Noord to Aalsmeerderbrug with capacities, and what to ask the venue.',
      },
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'rotterdam',
    name: { de: 'Rotterdam', tr: 'Rotterdam', en: 'Rotterdam' },
    country: 'nl',
    capital: false,
    distanceKm: 485,
    travel: 'far',
    published: true,
    intro: {
      de: 'Ja, Sie können DJ Veys für Ihre türkische oder kurdische Hochzeit in Rotterdam buchen, auch für die Kına. Die Stadt hat Säle für mehrere hundert Gäste, die sich ausdrücklich an türkische Feiern wenden. Achten Sie auf die Endzeit: Ein Saal kann deutlich früher schließen als gedacht.',
      tr: 'Evet, Rotterdam’daki Türk ya da Kürt düğününüz ve kına geceniz için DJ Veys’i ayırtabilirsiniz. Şehirde Türk düğünlerine açıkça hitap eden, birkaç yüz kişilik salonlar var. Bitiş saatine dikkat edin: salon sandığınızdan erken kapanabilir.',
      en: 'Yes, you can have DJ Veys for Turkish and Kurdish weddings and henna nights in Rotterdam. The city has halls for several hundred guests that address Turkish weddings directly. Check the end time: a venue may close much earlier than you expect.',
    },
    route: {
      de: 'Nach Rotterdam sind es rund 611 Straßenkilometer, ohne Verkehr etwa 6 Stunden 40. Mit dem Transporter sollten Sie mindestens sieben Stunden rechnen. Ton und Licht bringt DJ Veys mit oder sie werden vor Ort gemietet.',
      tr: 'Rotterdam’a karayolu yaklaşık 611 km, trafik yoksa otomobille 6 saat 40 dakika. Ekipman aracıyla en az yedi saat hesaplayın. Ses ve ışığı DJ Veys getirir ya da yerinde kiralanır.',
      en: 'Rotterdam is about 611 road kilometres away, roughly 6 hours 40 without traffic. Count on at least seven hours by van. DJ Veys brings sound and light or they are hired locally.',
    },
    faq: {
      q: {
        de: 'Wie spät darf in Rotterdam gefeiert werden?',
        tr: 'Rotterdam’da kaça kadar eğlenilebilir?',
        en: 'How late can we celebrate in Rotterdam?',
      },
      a: {
        de: 'Abendlokale schließen innen regulär um 1 Uhr, Freitag und Samstag um 3 Uhr. Säle setzen oft engere Zeiten. Diamond Plaza etwa beendet Feiern sonntags bis donnerstags um 0 Uhr, freitags und samstags um 1 Uhr.',
        tr: 'Akşam işletmeleri içeride normalde 01.00’de, cuma ve cumartesi 03.00’te kapanır. Salonlar çoğu kez daha erken bitirir. Örneğin Diamond Plaza pazar–perşembe 00.00’da, cuma ve cumartesi 01.00’de kapatıyor.',
        en: 'Evening venues normally close indoors at 1 am, and at 3 am on Friday and Saturday. Halls often set tighter hours. Diamond Plaza, for one, ends parties at midnight Sunday to Thursday and at 1 am on Friday and Saturday.',
      },
    },
    faq2: {
      q: {
        de: 'Spielen Sie für türkische und kurdische Gäste zusammen?',
        tr: 'Türk ve Kürt misafirler aynı düğündeyse de çalıyor musunuz?',
        en: 'Do you play for Turkish and Kurdish guests together?',
      },
      a: {
        de: 'Ja. Kurdisches Repertoire gehört auf Wunsch in den Abend, moderiert wird aber nicht auf Kurdisch. Nennen Sie uns im Vorgespräch die Titel und Halay-Arten beider Familien, dann wechseln die Blöcke ohne lange Pausen.',
        tr: 'Evet. İsterseniz Kürtçe repertuvar da akışta yer alır, ancak Kürtçe sunuculuk yapılmıyor. Ön görüşmede iki ailenin şarkılarını ve halay çeşitlerini söyleyin, bölümler arası geçiş uzun ara vermeden olsun.',
        en: 'Yes. Kurdish repertoire is part of the evening on request, though there is no hosting in Kurdish. Give us both families’ songs and halay styles in the planning call, so the sets change without long gaps.',
      },
    },
    local: [
      {
        title: {
          de: 'Diamond Plaza: zwei Säle, klare Regeln',
          tr: 'Diamond Plaza: iki salon, net kurallar',
          en: 'Diamond Plaza: two halls, clear rules',
        },
        text: {
          de: 'Laut eigener Seite sitzen in der Dynamostraat 650 und 200 Gäste in zwei Sälen mit eigenem Eingang. Zum Schutz der Nachbarn sind Hupen und Feuerwerk unerwünscht. Planen Sie den Konvoi entsprechend.',
          tr: 'Kendi sitesine göre Dynamostraat’taki iki salonda 650 ve 200 misafir oturuyor, girişleri ayrı. Komşular için korna ve havai fişek istenmiyor. Konvoyu buna göre planlayın.',
          en: 'According to its own site, two halls on Dynamostraat seat 650 and 200 guests, each with its own entrance. To respect the neighbours, honking and fireworks are not wanted. Plan the convoy accordingly.',
        },
        source: { label: 'Diamond Plaza', url: 'https://diamond-plaza.nl/' },
      },
      {
        title: {
          de: 'The Crown: Platz für 700 Personen',
          tr: 'The Crown: 700 kişilik',
          en: 'The Crown: room for 700',
        },
        text: {
          de: 'The Crown am Schuttevaerweg nennt auf seiner Seite zur türkischen Hochzeit eine Kapazität von 700 Personen und einen eigenen Empfangsraum, in dem die Gäste vor dem Saal begrüßt werden.',
          tr: 'Schuttevaerweg’deki The Crown, Türk düğünü sayfasında 700 kişilik kapasite ve misafirlerin salona geçmeden karşılandığı ayrı bir karşılama alanı belirtiyor.',
          en: 'The Crown on Schuttevaerweg states on its Turkish wedding page a capacity of 700 and a separate reception area where guests are welcomed before entering the hall.',
        },
        source: { label: 'The Crown Rotterdam', url: 'https://thecrown.nl/turkse-bruiloft/' },
      },
      {
        title: {
          de: 'Trauung: Dolmetscher selbst stellen',
          tr: 'Nikâhta tercümanı siz getirirsiniz',
          en: 'Ceremony: bring your own interpreter',
        },
        text: {
          de: 'Die Gemeinde traut auf Niederländisch, Englisch, Französisch und Deutsch. Für andere Sprachen bringen Sie einen vereidigten Dolmetscher mit, auf eigene Kosten. Die Kopie seines Ausweises muss spätestens einen Monat vorher eingehen.',
          tr: 'Belediye Felemenkçe, İngilizce, Fransızca ve Almanca nikâh kıyıyor. Başka diller için yeminli tercümanı kendiniz getirir ve ücretini ödersiniz. Tercüman kartının kopyası en geç bir ay önce gönderilmeli.',
          en: 'The municipality marries in Dutch, English, French and German. For other languages you bring a sworn interpreter at your own cost. A copy of the interpreter’s pass must arrive at least one month before the ceremony.',
        },
        source: {
          label: 'Gemeente Rotterdam',
          url: 'https://www.rotterdam.nl/trouwen-en-geregistreerd-partnerschap',
        },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer Hochzeits-DJ für Rotterdam: Halay und kurdische Titel, Säle bis 700 Gäste, Endzeiten und Dolmetscher bei der Trauung.',
        tr: 'Rotterdam için Türk düğün DJ’i: halay ve Kürtçe parçalar, 700 kişilik salonlar, bitiş saatleri ve nikâhta tercüman.',
        en: 'Turkish wedding DJ for Rotterdam: halay and Kurdish songs, halls up to 700 guests, closing times and interpreters at the ceremony.',
      },
    },
    updatedAt: '2026-12-31',
  },

  // ── Belgien ───────────────────────────────────────────────────────────────
  {
    slug: 'bruessel',
    name: { de: 'Brüssel', tr: 'Brüksel', en: 'Brussels' },
    country: 'be',
    capital: true,
    distanceKm: 415,
    travel: 'far',
    published: true,
    intro: {
      de: 'Ja, DJ Veys ist für türkische Hochzeiten, Kına und Nişan in Brüssel buchbar, mit Halay, Saz und internationalen Hits. Moderiert wird nicht auf Französisch oder Niederländisch. Brüssel hat eine Besonderheit für Anreisende: Die ganze Region ist Umweltzone, auch ausländische Autos müssen registriert sein.',
      tr: 'Evet, Brüksel’deki Türk düğünü, kına ve nişan için DJ Veys’i ayırtabilirsiniz: halay, saz ve yabancı hitler. Fransızca ya da Felemenkçe sunuculuk yapılmıyor. Dışarıdan gelenler dikkat: tüm Brüksel bölgesi düşük emisyon bölgesi, yabancı plakalar kayıtlı olmalı.',
      en: 'Yes, a Brussels couple can have DJ Veys for the wedding, henna night or engagement, with halay, saz and international hits. He does not host in French or Dutch. Guests arriving by car should know that the whole region is a low emission zone and foreign vehicles must be registered.',
    },
    route: {
      de: 'Die Fahrt von Stuttgart nach Brüssel misst rund 556 km und dauert ohne Verkehr knapp sechs Stunden. Der Transporter braucht länger. Weil er in die Umweltzone fährt, gehört auch sein Kennzeichen vorher registriert, sofern er einfahren darf.',
      tr: 'Stuttgart’tan Brüksel’e yol yaklaşık 556 km, trafik yoksa otomobille altı saate yakın. Ekipman aracı daha uzun sürer. Düşük emisyon bölgesine gireceği için, girişe uygunsa plakasının da önceden kaydedilmesi gerekir.',
      en: 'The drive from Stuttgart to Brussels is about 556 km and takes just under six hours without traffic. The van needs longer. As it enters the low emission zone, its plate has to be registered beforehand, provided it may enter at all.',
    },
    faq: {
      q: {
        de: 'Und wenn viele Gäste Französisch sprechen?',
        tr: 'Misafirlerin çoğu Fransızca konuşuyorsa ne olur?',
        en: 'What if many guests speak French?',
      },
      a: {
        de: 'Die Musik funktioniert trotzdem. Ansagen kommen auf Türkisch, Deutsch oder Englisch. Für die französischsprachige Seite kann jemand aus der Familie Einzug, Takı und Torte kurz übersetzen. Sagen Sie uns vorher, wer das übernimmt, dann planen wir ein zweites Mikrofon ein.',
        tr: 'Müzik yine işler. Anonslar Türkçe, Almanca ya da İngilizce yapılır. Fransızca konuşan taraf için aileden biri giriş, takı ve pastayı kısaca çevirebilir. Kimin yapacağını önceden söyleyin, ikinci mikrofonu planlayalım.',
        en: 'The music works all the same. Announcements come in Turkish, German or English. For French-speaking guests, a relative can briefly translate the entrance, the gold ceremony and the cake. Tell us who it is and we will plan a second microphone.',
      },
    },
    faq2: {
      q: {
        de: 'Was sollten wir den Saal in Brüssel fragen?',
        tr: 'Brüksel’de salona neler sormalıyız?',
        en: 'What should we ask a Brussels venue?',
      },
      a: {
        de: 'Fragen Sie nach der Endzeit, nach einem Pegelbegrenzer und danach, ob der Saal als öffentlich zugänglicher Betrieb unter die Schallregeln der Region fällt. Fragen Sie auch, wo der Transporter halten und ausladen darf.',
        tr: 'Bitiş saatini, ses sınırlayıcı olup olmadığını ve salonun halka açık işletme olarak bölgenin ses kurallarına girip girmediğini sorun. Ekipman aracının nerede durup yük indirebileceğini de öğrenin.',
        en: 'Ask for the end time, whether there is a sound limiter and whether the hall counts as a publicly accessible venue under the region’s sound rules. Also ask where the van may stop and unload.',
      },
    },
    local: [
      {
        title: {
          de: 'Umweltzone: ausländische Autos anmelden',
          tr: 'Emisyon bölgesi: yabancı plaka kaydı',
          en: 'Low emission zone: register foreign cars',
        },
        text: {
          de: 'Die Zone umfasst alle 19 Gemeinden, die Ringstraße R0 ist ausgenommen. Seit 2026 dürfen Euro-5-Diesel und Euro-2-Benziner nicht mehr hinein. Wer mit ausländischem Kennzeichen noch hineindarf, muss sich vor der Einfahrt kostenlos registrieren.',
          tr: 'Bölge 19 belediyenin tamamını kapsar, R0 çevre yolu hariçtir. 2026’dan beri Euro 5 dizel ve Euro 2 benzinli araçlar giremiyor. Girişe uygun yabancı plakalar önceden ücretsiz kaydedilmeli.',
          en: 'The zone covers all 19 municipalities, except the R0 ring road. Since 2026, Euro 5 diesels and Euro 2 petrol cars are banned. Permitted vehicles with foreign plates must be registered free of charge before entering.',
        },
        source: {
          label: 'ADAC',
          url: 'https://www.adac.de/verkehr/recht/verkehrsvorschriften-ausland/umweltzonen-belgien/',
        },
      },
      {
        title: {
          de: 'Saalmusik: über 85 dB(A) mit Auflagen',
          tr: 'Salonda 85 dB(A) üstü şartlı',
          en: 'Venue sound: conditions above 85 dB(A)',
        },
        text: {
          de: 'Öffentlich zugängliche Betriebe dürfen ohne Auflagen bis 85 dB(A) spielen. Darüber müssen sie informieren, ab höheren Stufen auch Gehörschutz und eine Ruhezone bieten. Ob das für Ihren gemieteten Saal gilt, fragen Sie ihn.',
          tr: 'Halka açık işletmeler 85 dB(A)’ya kadar şartsız müzik çalabilir. Üstünde bilgilendirme, daha yüksek seviyelerde kulak koruyucu ve dinlenme alanı gerekir. Kiraladığınız salonun buna girip girmediğini sorun.',
          en: 'Venues open to the public may play up to 85 dB(A) without conditions. Above that they must inform guests, and at higher levels offer ear protection and a quiet area. Ask your hired hall whether this applies to it.',
        },
        source: {
          label: 'Bruxelles Environnement',
          url: 'https://environnement.brussels/citoyen/reglementation-et-inspection/obligations-et-autorisations/son-amplifie-electroniquement',
        },
      },
      {
        title: {
          de: 'Schaerbeek traut auch samstags',
          tr: 'Schaerbeek cumartesi de nikâh kıyıyor',
          en: 'Schaerbeek also marries on Saturdays',
        },
        text: {
          de: 'In Schaerbeek finden Trauungen mittwochs, freitags und samstags vormittags statt. Mittwoch und Freitag sind gratis, der Samstag kostet 250 Euro, mit Musik 280 Euro.',
          tr: 'Schaerbeek’te nikâhlar çarşamba, cuma ve cumartesi sabahları kıyılıyor. Çarşamba ve cuma ücretsiz, cumartesi 250 avro, müzikli 280 avro.',
          en: 'In Schaerbeek, ceremonies take place on Wednesday, Friday and Saturday mornings. Wednesday and Friday are free, Saturday costs 250 euros, or 280 euros with music.',
        },
        source: { label: 'Commune de Schaerbeek', url: 'https://www.1030.be/fr/demarche/declaration-mariage' },
      },
      {
        title: {
          de: 'Vereidigter Übersetzer beim Jawort',
          tr: 'Nikâhta yeminli tercüman şartı',
          en: 'Sworn translator at the ceremony',
        },
        text: {
          de: 'Spricht einer von Ihnen weder Französisch noch Niederländisch, ist laut Gemeinde Schaerbeek bei der Trauung ein vereidigter Übersetzer Pflicht. Kümmern Sie sich früh darum, besonders wenn ein Partner in Deutschland oder der Türkei lebt.',
          tr: 'Schaerbeek Belediyesi’ne göre eşlerden biri Fransızca ya da Felemenkçe bilmiyorsa nikâhta yeminli tercüman zorunludur. Özellikle eşlerden biri Almanya’da ya da Türkiye’de yaşıyorsa erken ayarlayın.',
          en: 'According to the Schaerbeek council, if one of you speaks neither French nor Dutch, a sworn translator is compulsory at the ceremony. Arrange this early, especially if one partner lives in Germany or Turkey.',
        },
        source: {
          label: 'Schaerbeek: Sprachen',
          url: 'https://www.1030.be/fr/nieuws/la-commune-vous-accueille-desormais-aussi-anglais',
        },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer Hochzeits-DJ für Brüssel: Halay und Saz. Mit Umweltzone für Gäste mit Auto, Schallregeln für Säle und Trauung in Schaerbeek.',
        tr: 'Brüksel için Türk düğün DJ’i: halay ve saz. Arabalı misafirler için emisyon bölgesi, salonların ses kuralı ve Schaerbeek’te nikâh.',
        en: 'Halay and saz in Brussels, with the low emission zone for drivers, venue sound rules and ceremonies in Schaerbeek.',
      },
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'antwerpen',
    name: { de: 'Antwerpen', tr: 'Anvers', en: 'Antwerp' },
    country: 'be',
    capital: false,
    distanceKm: 435,
    travel: 'far',
    published: true,
    intro: {
      de: 'Ja, DJ Veys kommt für türkische und deutsch-türkische Hochzeiten, Kına und Nişan nach Antwerpen. Er bringt Halay, türkischen Pop, internationale Hits und Saz live mit. Kommen Gäste mit dem Auto aus Deutschland, weisen Sie in der Einladung auf die Umweltzone in der Innenstadt und links der Schelde hin.',
      tr: 'Evet, DJ Veys Anvers’teki Türk ve Alman-Türk düğünleri, kına ve nişan için geliyor: halay, Türkçe pop, yabancı hitler ve canlı saz. Almanya’dan arabayla misafir bekliyorsanız, şehir merkezi ve Schelde’nin sol kıyısındaki düşük emisyon bölgesini davetiyede belirtin.',
      en: 'Yes, DJ Veys travels to Antwerp for Turkish and German-Turkish weddings, henna nights and engagements, bringing halay, Turkish pop, international hits and live saz. If guests are driving over from Germany, mention the low emission zone in the centre and on the left bank in your invitation.',
    },
    route: {
      de: 'Antwerpen liegt von Stuttgart rund 551 Straßenkilometer entfernt, ohne Verkehr etwa 5 Stunden 45. Mit Anlage im Transporter dauert es länger. Liegt der Saal in der Umweltzone, wird auch dieses Fahrzeug registriert.',
      tr: 'Anvers, Stuttgart’tan karayoluyla yaklaşık 551 km, trafik yoksa otomobille 5 saat 45 dakika. Sistemi taşıyan araç için daha fazla süre gerekir. Salon emisyon bölgesindeyse bu araç da kaydedilir.',
      en: 'Antwerp is about 551 road kilometres from Stuttgart, roughly 5 hours 45 without traffic. Driving the equipment over takes longer. If the venue lies inside the low emission zone, that vehicle is registered too.',
    },
    faq: {
      q: {
        de: 'Gibt es eine Moderation auf Niederländisch?',
        tr: 'Felemenkçe sunuculuk var mı?',
        en: 'Is there hosting in Dutch?',
      },
      a: {
        de: 'Nein, DJ Veys moderiert nicht auf Niederländisch. Gehört ein flämischer Teil zur Feier, legen Sie vorher fest, welche Momente jemand aus der Familie übersetzt, etwa die Begrüßung und das Anschneiden der Torte.',
        tr: 'Hayır, DJ Veys Felemenkçe sunuculuk yapmıyor. Flaman misafirleriniz varsa, karşılama ve pasta kesimi gibi hangi anları aileden birinin çevireceğini önceden belirleyin.',
        en: 'No, DJ Veys does not host in Dutch. If part of your party is Flemish, decide in advance which moments a relative will translate, such as the welcome and the cutting of the cake.',
      },
    },
    faq2: {
      q: {
        de: 'Worauf achten wir beim Saal in Antwerpen?',
        tr: 'Anvers’te salon tutarken nelere bakmalıyız?',
        en: 'What should we check when hiring a hall?',
      },
      a: {
        de: 'Klären Sie vor der Unterschrift die Endzeit, einen möglichen Pegelbegrenzer, den Ladeweg für die Anlage und ob die Adresse in der Umweltzone liegt. Fragen Sie auch, ob Davul und Zurna im Saal spielen dürfen.',
        tr: 'İmzadan önce bitiş saatini, ses sınırlayıcıyı, sistemin nereden taşınacağını ve adresin emisyon bölgesinde olup olmadığını netleştirin. Davul zurnanın salonda çalıp çalamayacağını da sorun.',
        en: 'Before signing, settle the end time, any sound limiter, the loading route for the system and whether the address lies in the low emission zone. Also ask whether davul and zurna may play indoors.',
      },
    },
    local: [
      {
        title: {
          de: 'Umweltzone: Autos aus Deutschland anmelden',
          tr: 'Emisyon bölgesi: Alman plakaya kayıt',
          en: 'Low emission zone: register German cars',
        },
        text: {
          de: 'Die Zone umfasst die Innenstadt und einen Bereich links der Schelde. Ausländische Autos, die die Abgasnorm erfüllen, müssen kostenlos registriert werden, laut ADAC auch noch bis 24 Stunden nach der Einfahrt. Schreiben Sie das in die Einladung.',
          tr: 'Bölge şehir merkezini ve Schelde’nin sol kıyısında bir alanı kapsar. Emisyon şartını karşılayan yabancı araçlar ücretsiz kaydolmalı, ADAC’a göre kayıt girişten sonraki 24 saat içinde de yapılabilir. Davetiyeye yazın.',
          en: 'The zone covers the centre and an area on the left bank of the Schelde. Foreign cars that meet the emission standard must register free of charge, according to the ADAC up to 24 hours after entry. Put this in the invitation.',
        },
        source: {
          label: 'ADAC',
          url: 'https://www.adac.de/verkehr/recht/verkehrsvorschriften-ausland/umweltzonen-belgien/',
        },
      },
      {
        title: {
          de: 'Flämische Schallnormen: Saal fragen',
          tr: 'Flaman ses normları: salona sorun',
          en: 'Flemish sound norms: ask the venue',
        },
        text: {
          de: 'Die flämischen Lautstärkenormen nennen Musik, die öffentlich zugänglich ist. Private Feiern werden auf der Seite der Regierung nicht erwähnt. Fragen Sie deshalb den Saal, welche Grenze er für geschlossene Gesellschaften vorgibt.',
          tr: 'Flaman ses normları halka açık müzik etkinliklerinden söz ediyor. Hükümet sayfasında özel davetlerden bahsedilmiyor. Bu yüzden salona kapalı davetler için hangi sınırı uyguladığını sorun.',
          en: 'The Flemish sound norms refer to music events open to the public. The government page does not mention private parties, so ask the hall which limit it sets for closed events.',
        },
        source: { label: 'Vlaanderen.be', url: 'https://www.vlaanderen.be/geluidsnormen-voor-muziekactiviteiten' },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer Hochzeits-DJ für Antwerpen: Halay, Saz, Kına. Dazu die Umweltzone für Gäste mit deutschem Auto und die Fragen an den Saal.',
        tr: 'Anvers düğününüzde halay ve saz. Alman plakalı misafirler için emisyon bölgesi ve salona sorulacak sorular.',
        en: 'Antwerp wedding with halay and saz: the low emission zone for German cars and what to ask your venue.',
      },
    },
    updatedAt: '2026-12-31',
  },

  // ── Luxemburg ─────────────────────────────────────────────────────────────
  {
    slug: 'luxemburg',
    name: { de: 'Luxemburg', tr: 'Lüksemburg', en: 'Luxembourg' },
    country: 'lu',
    capital: true,
    distanceKm: 240,
    travel: 'far',
    published: true,
    intro: {
      de: 'Ja, auch im Großherzogtum können Sie DJ Veys für Hochzeit, Kına und Nişan buchen, mit türkischem Programm, internationalen Hits und Saz live. Planen Sie Trauung und Feier getrennt: Die Stadt traut nur an Werktagen mit kleiner Gästezahl, das große Fest braucht einen eigenen Saal.',
      tr: 'Evet, Büyük Dükalık’taki düğün, kına ve nişanınıza DJ Veys’i çağırabilirsiniz: Türk düğün programı, yabancı hitler ve canlı saz. Nikâh ile eğlenceyi ayrı planlayın: şehirde nikâh yalnızca hafta içi ve az misafirle kıyılıyor, büyük davet için ayrı salon gerekir.',
      en: 'Yes, couples in Luxembourg can book DJ Veys for weddings, henna nights and engagements, with the Turkish programme, international hits and live saz. Plan ceremony and party separately: the city marries only on weekdays with few guests, so the big celebration needs its own hall.',
    },
    route: {
      de: 'Die Strecke Stuttgart–Luxemburg ist rund 353 km lang, ohne Verkehr etwa 3 Stunden 40. Der Transporter mit Ton und Licht braucht länger. Zollpapiere sind innerhalb der EU nicht nötig.',
      tr: 'Stuttgart–Lüksemburg arası yaklaşık 353 km, trafik yoksa otomobille 3 saat 40 dakika. Ses ve ışık taşıyan ekipman aracı daha uzun sürer. AB içinde gümrük belgesi gerekmez.',
      en: 'Stuttgart to Luxembourg is about 353 km, roughly 3 hours 40 without traffic. The van with sound and light takes longer. No customs papers are needed within the EU.',
    },
    faq: {
      q: {
        de: 'Wie lange dürfen wir in Luxemburg feiern?',
        tr: 'Lüksemburg’da kaça kadar kutlayabiliriz?',
        en: 'How late may we celebrate in Luxembourg?',
      },
      a: {
        de: 'Lokale mit Alkoholausschank haben regulär bis 1 Uhr offen. Der Betreiber kann bei der Gemeinde eine Verlängerung bis 3 Uhr beantragen. Fragen Sie den Saal, ob er das für Ihr Datum tut, bevor Sie Takı und Halay zeitlich festlegen.',
        tr: 'Alkol servisi yapan işletmeler normalde 01.00’e kadar açık. İşletmeci belediyeden 03.00’e kadar uzatma isteyebilir. Takı ve halay saatlerini belirlemeden önce salonun sizin tarihiniz için başvurup başvurmayacağını sorun.',
        en: 'Venues serving alcohol normally open until 1 am. The operator can ask the commune for an extension to 3 am. Ask the hall whether it will do so for your date before you fix the times for the gold ceremony and halay.',
      },
    },
    faq2: {
      q: {
        de: 'Moderieren Sie auf Französisch oder Luxemburgisch?',
        tr: 'Fransızca ya da Lüksemburgca sunuculuk yapıyor musunuz?',
        en: 'Do you host in French or Luxembourgish?',
      },
      a: {
        de: 'Nein. Die Ansagen kommen auf Deutsch, Türkisch oder Englisch. Wenn Kollegen und Nachbarn aus Luxemburg eingeladen sind, hilft eine kurze Absprache, welche Sprache an diesem Abend die gemeinsame ist. Meist reicht ein Satz je Programmpunkt.',
        tr: 'Hayır. Anonslar Almanca, Türkçe ya da İngilizce yapılır. Lüksemburglu iş arkadaşlarınız ve komşularınız davetliyse o akşamın ortak dilini birlikte seçelim. Çoğu zaman her program bölümü için tek cümle yeter.',
        en: 'No. Announcements are in German, Turkish or English. If colleagues and neighbours from Luxembourg are invited, we agree beforehand which language is the shared one that evening. One sentence per programme point is usually enough.',
      },
    },
    local: [
      {
        title: {
          de: 'Trauung nur Mittwoch bis Freitag',
          tr: 'Nikâh yalnızca çarşamba–cuma',
          en: 'Ceremonies Wednesday to Friday only',
        },
        text: {
          de: 'Die Stadt Luxemburg traut mittwochs, donnerstags und freitags. Sie bittet um höchstens 25 bis 30 Gäste, private Empfänge im Hôtel de Ville sind nicht erlaubt. Die Samstagsfeier findet also anderswo statt.',
          tr: 'Lüksemburg Belediyesi çarşamba, perşembe ve cuma nikâh kıyıyor. En fazla 25–30 misafir isteniyor, belediye binasında özel davet yapılamıyor. Cumartesi eğlencesi başka yerde olur.',
          en: 'The City of Luxembourg marries on Wednesdays, Thursdays and Fridays. It asks for no more than 25 to 30 guests and allows no private receptions at the town hall, so a Saturday party happens elsewhere.',
        },
        source: {
          label: 'Ville de Luxembourg',
          url: 'https://www.vdl.lu/sites/default/files/media/document/Info_Mariage_Version_2026_%20FR.pdf',
        },
      },
      {
        title: {
          de: 'Heiraten nur mit Wohnsitz im Land',
          tr: 'Nikâh için ülkede ikamet şart',
          en: 'Marrying requires local residence',
        },
        text: {
          de: 'Mindestens eine Person des Paares muss offiziell in Luxemburg wohnen, getraut wird in dieser Gemeinde. Ausländische Staatsangehörige brauchen ein Ehefähigkeitszeugnis oder ersatzweise andere Nachweise.',
          tr: 'Çiftten en az biri resmen Lüksemburg’da oturmalı ve nikâh o belediyede kıyılır. Yabancı uyruklular evlenme ehliyet belgesi ya da yerine geçen belgeler sunmalı.',
          en: 'At least one of you must officially live in Luxembourg, and you marry in that commune. Foreign nationals need a certificate of capacity to marry or substitute documents.',
        },
        source: {
          label: 'Guichet.lu: Mariage',
          url: 'https://guichet.public.lu/fr/citoyens/famille-education/vie-conjugale/mariage/preparation-mariage.html',
        },
      },
      {
        title: {
          de: 'Schankschluss 1 Uhr, verlängerbar bis 3',
          tr: 'Kapanış 01.00, 03.00’e uzayabilir',
          en: 'Closing 1 am, extendable to 3',
        },
        text: {
          de: 'Betriebe mit Alkoholausschank dürfen von 6 bis 1 Uhr öffnen. Für bestimmte Daten kann der Betreiber bei der Gemeinde eine „nuit blanche“ bis 3 Uhr beantragen. Sie wird nur erteilt, wenn keine unzumutbare Störung zu erwarten ist.',
          tr: 'Alkollü işletmeler 06.00 ile 01.00 arasında açık olabilir. İşletmeci belirli tarihler için belediyeden 03.00’e kadar “nuit blanche” izni isteyebilir. İzin, çevreye katlanılmaz rahatsızlık beklenmiyorsa verilir.',
          en: 'Premises serving alcohol may open from 6 am to 1 am. For specific dates the operator can apply to the commune for a “nuit blanche” until 3 am. It is granted only if no intolerable disturbance is expected.',
        },
        source: {
          label: 'Guichet.lu: Schankzeiten',
          url: 'https://guichet.public.lu/fr/entreprises/sectoriel/horeca/cafes/debit-boissons.html',
        },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer Hochzeits-DJ für Luxemburg: Halay, Saz, Kına. Trauung nur Mittwoch bis Freitag, Feier bis 1 oder 3 Uhr: was Paare vorher wissen.',
        tr: 'Lüksemburg’da halay ve sazlı düğün. Nikâh yalnızca çarşamba–cuma, eğlence ise 01.00’e, izinle 03.00’e kadar sürebiliyor.',
        en: 'Turkish wedding DJ for Luxembourg: halay, saz, henna night. Ceremonies Wednesday to Friday, parties until 1 or 3 am: how to plan.',
      },
    },
    updatedAt: '2026-12-31',
  },

  // ── Frankreich ────────────────────────────────────────────────────────────
  {
    slug: 'paris',
    name: { de: 'Paris', tr: 'Paris', en: 'Paris' },
    country: 'fr',
    capital: true,
    distanceKm: 500,
    travel: 'far',
    published: true,
    intro: {
      de: 'Ja, Sie können DJ Veys für Hochzeit, Kına oder Nişan in Paris buchen. Er legt auf, spielt live Saz und führt durch den Abend. In Paris und der Île-de-France leben viele Familien aus der Türkei, rund um die Rue du Faubourg-Saint-Denis und in den Vororten. Klären Sie früh, wie viele Gäste vor allem Französisch sprechen. Moderiert wird auf Deutsch, Türkisch und Englisch, nicht auf Französisch.',
      tr: 'Evet, Paris’teki düğün, kına ya da nişanınız için DJ Veys’i tutabilirsiniz. DJ’lik yapıyor, canlı saz çalıyor ve geceyi sunuyor. Paris ve Île-de-France’ta, Rue du Faubourg-Saint-Denis çevresinde ve banliyölerde Türkiye kökenli çok sayıda aile yaşıyor. Misafirlerin ne kadarının daha çok Fransızca konuştuğunu baştan netleştirin; sunuculuk Türkçe, Almanca ve İngilizce.',
      en: 'Yes, you can book DJ Veys for a wedding, Kına or Nişan in Paris. He plays the music, performs live on saz and hosts the evening. Many families with roots in Turkey live in Paris and the Île-de-France, around the Rue du Faubourg-Saint-Denis and in the suburbs. Check early how many guests mainly speak French, because he hosts in German, Turkish and English.',
    },
    route: {
      de: 'Von Stuttgart nach Paris sind es auf der Straße rund 625 km. Mit dem Transporter sollte man mindestens sieben Stunden rechnen. So kann auch die eigene Anlage mitkommen. Zoll gibt es zwischen Deutschland und Frankreich nicht.',
      tr: 'Stuttgart–Paris karayoluyla yaklaşık 625 km. Ekipman aracıyla en az yedi saat hesaplamak gerekir. Böylece kendi ses sistemi de gelebilir. Almanya ile Fransa arasında gümrük işlemi yoktur.',
      en: 'Paris is about 625 km from Stuttgart by road. Allow at least seven hours by van. That way his own sound system can come too. There are no customs checks on equipment between Germany and France.',
    },
    faq: {
      q: {
        de: 'Wir haben französische Gäste. Wie lösen wir die Ansagen?',
        tr: 'Fransız misafirlerimiz var. Anonsları nasıl çözeriz?',
        en: 'Some of our guests are French. How do we handle announcements?',
      },
      a: {
        de: 'Französisch moderiert DJ Veys nicht. Bitten Sie eine Person aus der Familie, die wichtigen Punkte kurz zu übersetzen, etwa Einzug, Takı-Zeremonie und Essen. Wer das übernimmt, stimmen wir vorab im Ablauf ab. Musik und Halay brauchen keine Übersetzung.',
        tr: 'DJ Veys Fransızca sunuculuk yapmıyor. Gelin damat girişi, takı merasimi ve yemek gibi anları aileden birinin kısaca çevirmesini rica edin. Bunu kimin yapacağını akışta önceden belirleriz. Müzik ve halay için çeviri gerekmez.',
        en: 'DJ Veys does not host in French. Ask a family member to translate the key moments briefly, such as the entrance, the takı ceremony and dinner. We agree beforehand in the running order who does it. Music and Halay need no translation.',
      },
    },
    faq2: {
      q: {
        de: 'Was müssen wir die Pariser Halle zum Ton fragen?',
        tr: 'Paris’teki salona ses konusunda ne sormalıyız?',
        en: 'What should we ask a Paris venue about sound?',
      },
      a: {
        de: 'Fragen Sie nach der Uhrzeit, zu der die Musik enden muss, und nach einem Pegelbegrenzer. Klären Sie auch, ob eine eigene Anlage erlaubt ist und wo der Transporter entladen darf. Erst mit diesen Antworten steht fest, was aus Stuttgart mitkommt.',
        tr: 'Müziğin saat kaçta bitmesi gerektiğini ve salonda ses sınırlayıcı olup olmadığını sorun. Dışarıdan ses sistemine izin verilip verilmediğini ve ekipman aracının nerede yük indireceğini de öğrenin. Stuttgart’tan ne geleceği bu cevaplara göre netleşir.',
        en: 'Ask what time the music must stop and whether there is a sound limiter. Check too whether an outside sound system is allowed and where the van can unload. Those answers decide what comes with us from Stuttgart.',
      },
    },
    local: [
      {
        title: {
          de: 'Standesamt nur mit Wohnbezug',
          tr: 'Nikâh için belediyeyle bağ şart',
          en: 'A civil wedding needs a local tie',
        },
        text: {
          de: 'Standesamtlich heiratet man in Frankreich dort, wo einer der beiden oder ein Elternteil wohnt. Der Wohnsitz muss bei Veröffentlichung des Aufgebots seit mindestens einem Monat bestehen. Verbindlich antwortet die Mairie.',
          tr: 'Fransa’da resmî nikâh, eşlerden birinin ya da anne veya babasının oturduğu belediyede kıyılır. İkametin, askı ilanı çıktığında en az bir aydır sürmesi gerekir. Kesin bilgiyi belediye verir.',
          en: 'A French civil wedding takes place where one partner, or a parent of one, lives. The residence must be at least one month old when the banns are published. The mairie gives the binding answer.',
        },
        source: {
          label: 'service-public.gouv.fr',
          url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F930',
        },
      },
      {
        title: {
          de: 'Verstärkte Musik ist Sache der Polizeipräfektur',
          tr: 'Yüksek sesli müzik polis valiliğinde',
          en: 'Amplified sound is a police matter',
        },
        text: {
          de: 'Für verstärkten Ton ist in Paris nicht die Stadt zuständig, sondern die Préfecture de Police. Lärm durch verstärkte Musik kann dort online gemeldet werden. Die Vorgaben der Halle sollten Sie deshalb schriftlich haben.',
          tr: 'Paris’te amplifikatörlü ses belediyenin değil, Préfecture de Police’in alanı. Yüksek sesli müzik oraya internetten şikâyet edilebiliyor. Bu yüzden salonun kurallarını yazılı isteyin.',
          en: 'In Paris, amplified sound is regulated by the Préfecture de Police, not by the city. People can report loud music to it online. Get the venue’s sound rules in writing.',
        },
        source: {
          label: 'Ville de Paris',
          url: 'https://www.paris.fr/pages/comment-paris-regule-sa-vie-nocturne-7334',
        },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer Hochzeits-DJ für Paris und die Île-de-France: Halay, Saz live und Ansagen auf Türkisch. Anfahrt aus Stuttgart mit eigener Anlage möglich.',
        tr: 'Paris ve Île-de-France için Türk düğün DJ’i: halay, canlı saz, Türkçe sunuculuk. Stuttgart’tan kendi ses sistemiyle karayoluyla gelebiliyor.',
        en: 'Turkish wedding DJ for Paris and the Île-de-France: Halay, live saz and Turkish hosting. He can drive over from Stuttgart with his own sound system.',
      },
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'strassburg',
    name: { de: 'Straßburg', tr: 'Strazburg', en: 'Strasbourg' },
    country: 'fr',
    capital: false,
    distanceKm: 105,
    travel: 'near',
    published: true,
    intro: {
      de: 'Ja, DJ Veys kommt für Hochzeit, Kına und Nişan nach Straßburg. Sein Abend läuft auf Türkisch und Deutsch, dazu kommt Saz live. Von Stuttgart sind es rund zwei Stunden Fahrt. Im Elsass leben viele türkische Familien, oft mit Verwandten auch auf der deutschen Rheinseite. Für die lange Feier zählt vor allem, was Ihr Saal und die Stadt beim Ende erlauben.',
      tr: 'Evet, DJ Veys Strazburg’daki düğün, kına ve nişanlar için geliyor. Gece Türkçe ve Almanca yürüyor, canlı saz da var. Stuttgart’tan yol yaklaşık iki saat. Alsace’ta çok sayıda Türk ailesi yaşıyor; çoğunun Ren’in Alman yakasında da akrabası var. Uzun bir gece için asıl mesele, salonunuzun ve şehrin kapanış saatinde neye izin verdiği.',
      en: 'Yes, DJ Veys travels to Strasbourg for weddings, Kına and Nişan. His evening runs in Turkish and German, with live saz. The drive from Stuttgart takes about two hours. Many Turkish families live in Alsace, often with relatives on the German side of the Rhine. For a long night, what matters most is the finishing time your venue and the city allow.',
    },
    route: {
      de: 'Die Fahrt führt über Kehl, rund 155 km. Die eigene Anlage kommt im Transporter mit, gemietet werden muss dafür nichts. Die Anreise am Hochzeitstag selbst ist realistisch. Zoll und Adapter sind kein Thema.',
      tr: 'Yol Kehl üzerinden, yaklaşık 155 km. Kendi ses sistemi ekipman aracıyla geliyor; bunun için kiralama gerekmiyor. Düğün günü yola çıkmak mümkün. Gümrük de priz adaptörü de dert değil.',
      en: 'The route runs via Kehl, about 155 km. His own sound system comes in the van, so nothing has to be rented for it. Travelling on the wedding day is realistic. Neither customs nor plug adapters are an issue.',
    },
    faq: {
      q: {
        de: 'Können wir in Straßburg bis vier Uhr feiern?',
        tr: 'Strazburg’da sabah dörde kadar eğlenebilir miyiz?',
        en: 'Can we party until four in the morning in Strasbourg?',
      },
      a: {
        de: 'In Lokalen mit Ausschanklizenz nur mit Sondergenehmigung. Ohne sie ist um 1.30 Uhr Schluss. Den Antrag stellt der Lizenzinhaber beim Bürgermeister, mindestens drei Wochen vorher. Für eine gemietete private Halle entscheidet vor allem der Mietvertrag.',
        tr: 'Ruhsatlı işletmelerde ancak özel izinle. İzin yoksa 1.30’da kapanıyor. Başvuruyu ruhsat sahibi en az üç hafta önceden belediye başkanlığına yapıyor. Kiralanan özel salonlarda ise asıl belirleyici kira sözleşmesi.',
        en: 'In licensed premises only with a special permit. Without one, closing time is 1.30 am. The licence holder applies to the mayor at least three weeks ahead. For a privately rented hall, the rental contract is what mainly decides.',
      },
    },
    faq2: {
      q: {
        de: 'Die Familie kommt aus Kehl und Offenburg. In welcher Sprache läuft der Abend?',
        tr: 'Aile Kehl ve Offenburg’dan geliyor. Gece hangi dilde yürür?',
        en: 'Family is coming from Kehl and Offenburg. What language will the evening run in?',
      },
      a: {
        de: 'Türkisch und Deutsch wechseln sich ab, so wie es die Gäste brauchen. Englisch ist ebenfalls möglich, Französisch nicht. Wenn die Seite des Brautpaars überwiegend Französisch spricht, sollte jemand aus der Familie die Ansprachen übersetzen.',
        tr: 'Türkçe ve Almanca, misafirlerin ihtiyacına göre dönüşümlü gidiyor. İngilizce de olur, Fransızca olmaz. Gelin ya da damat tarafı çoğunlukla Fransızca konuşuyorsa konuşmaları aileden biri çevirsin.',
        en: 'Turkish and German alternate according to what the guests need. English works as well, French does not. If one side of the couple mostly speaks French, a relative should translate the speeches.',
      },
    },
    local: [
      {
        title: {
          de: 'Ausschank endet um 1.30 Uhr',
          tr: 'İşletmelerde kapanış 1.30',
          en: 'Licensed venues close at 1.30 am',
        },
        text: {
          de: 'Restaurants und Lokale mit Ausschanklizenz dürfen von 6 bis 1.30 Uhr öffnen. Eine einmalige Verlängerung bis höchstens 4 Uhr ist beim Bürgermeister möglich. Der Antrag muss mindestens drei Wochen vorher vorliegen.',
          tr: 'İçki ruhsatlı restoran ve işletmeler 6.00 ile 1.30 arasında açık olabilir. Belediye başkanlığından bir defalığına en geç 4.00’e kadar uzatma alınabilir. Başvuru en az üç hafta önceden yapılmalı.',
          en: 'Restaurants and licensed premises may open from 6 am to 1.30 am. The mayor can grant a one-off extension to 4 am at the latest. The request is due at least three weeks in advance.',
        },
        source: { label: 'Strasbourg.eu', url: 'https://www.strasbourg.eu/fermeture-tardive-debits-boissons' },
      },
      {
        title: {
          de: 'Lärm zählt auch vor 22 Uhr',
          tr: 'Gürültü kuralı 22’den önce de geçerli',
          en: 'Noise can be penalised before 10 pm',
        },
        text: {
          de: 'Die Stadt weist darauf hin, dass störender Lärm schon vor 22 Uhr geahndet werden kann. Das betrifft etwa laute Musik im Hof oder einen langen Empfang der Braut mit Davul und Zurna vor dem Haus.',
          tr: 'Belediye, rahatsız edici gürültünün saat 22’den önce de cezalandırılabileceğini belirtiyor. Avluda yüksek müzik ya da kapı önünde davul zurnayla uzun bir gelin alma buna girebilir.',
          en: 'The city states that disturbing noise can be penalised even before 10 pm. Think of loud music in a courtyard or a long gelin alma with davul and zurna outside the house.',
        },
        source: { label: 'Strasbourg.eu', url: 'https://www.strasbourg.eu/bruits-voisinage' },
      },
      {
        title: {
          de: 'Saal mit türkischer Küche',
          tr: 'Türk mutfağı sunan salon',
          en: 'A hall with Turkish catering',
        },
        text: {
          de: 'Das Lilas Event Center, 10 rue La Fayette, nennt türkische Küche und Henna-Abende. Der große Saal fasst laut eigener Angabe bis 500 Gäste. Die Zahlen auf der Seite sind uneinheitlich, fragen Sie nach.',
          tr: '10 rue La Fayette adresindeki Lilas Event Center, Türk mutfağı ve kına geceleri sunduğunu belirtiyor. Büyük salon kendi sitesine göre 500 kişiye kadar alıyor. Sitedeki rakamlar birbirini tutmuyor, mutlaka sorun.',
          en: 'Lilas Event Center, 10 rue La Fayette, lists Turkish cuisine and henna evenings. According to its own site, the large hall holds up to 500 guests. The figures there vary, so ask.',
        },
        source: { label: 'Lilas Event Center', url: 'https://lilasevent.com/' },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer DJ Straßburg: zwei Stunden ab Stuttgart, eigene Anlage im Transporter, Ansagen auf Türkisch und Deutsch. Mit Sperrzeiten der Stadt.',
        tr: 'Strazburg Türk DJ: Stuttgart’tan iki saat, kendi ses sistemi araçta, Türkçe ve Almanca sunuculuk. Şehrin kapanış saatleri de sayfada.',
        en: 'Turkish DJ for Strasbourg: two hours from Stuttgart, own sound system in the van, hosting in Turkish and German. With the city’s closing times.',
      },
    },
    updatedAt: '2026-12-31',
  },

  // ── Italien ───────────────────────────────────────────────────────────────
  {
    slug: 'rom',
    name: { de: 'Rom', tr: 'Roma', en: 'Rome' },
    country: 'it',
    capital: true,
    distanceKm: 805,
    travel: 'flight',
    published: true,
    intro: {
      de: 'Ja, Sie können DJ Veys für Ihre Hochzeit in Rom anfragen, auch für einen Kına-Abend davor. Zum Tanz legt er auf, zum Zuhören spielt er Saz, die Ansagen sind dreisprachig. Rom wählen Paare, die aus Deutschland oder der Türkei mit ihrer Familie anreisen. Planen Sie dann die Trauung und das Fest getrennt: Die städtischen Trausäle sind klein.',
      tr: 'Evet, Roma’daki düğününüz için, öncesindeki kına gecesi için de DJ Veys’e talep gönderebilirsiniz. Oyun havalarını çalıyor, sazıyla eşlik ediyor, anonsları üç dilde yapıyor. Roma’yı genellikle Almanya’dan ya da Türkiye’den ailesiyle gelen çiftler seçiyor. Nikâhı ve eğlenceyi ayrı planlayın: belediyenin nikâh salonları küçük.',
      en: 'Yes, you can ask DJ Veys to play your wedding in Rome, including a Kına evening beforehand. He DJs for the dancing, plays saz for the quieter moments and announces in three languages. Rome tends to be chosen by couples who travel in with family from Germany or Turkey. Plan the ceremony and the party separately, because the city’s wedding rooms are small.',
    },
    route: {
      de: 'Der übliche Weg ist der Flug, Stuttgart–Rom gibt es direkt. Controller, Mikrofone und Kopfhörer reisen mit. Boxen und Licht werden in Rom gemietet. Italienische Dosen nehmen nicht jeden deutschen Stecker, deshalb gehören Adapter ins Gepäck.',
      tr: 'Genel yol uçak; Stuttgart–Roma direkt uçuş var. DJ ekipmanı, mikrofon ve kulaklık birlikte geliyor. Hoparlör ve ışık Roma’da kiralanıyor. İtalyan prizleri her Alman fişini almıyor, o yüzden bavulda adaptör bulunuyor.',
      en: 'The usual way is to fly, and there is a direct Stuttgart–Rome route. Controller, microphones and headphones travel along. Speakers and lights are rented in Rome. Italian sockets do not take every German plug, so adapters are packed.',
    },
    faq: {
      q: {
        de: 'Wo feiern wir nach der Trauung mit Halay?',
        tr: 'Nikâhtan sonra halaylı eğlence nerede olur?',
        en: 'Where do we celebrate with Halay after the ceremony?',
      },
      a: {
        de: 'Suchen Sie eine Villa, ein Restaurant oder ein Hotel mit eigener Tanzfläche. Fragen Sie, wann die Musik enden muss und ob sie draußen laufen darf. Für Halay braucht es Platz für eine lange Reihe. Sobald der Ort feststeht, planen wir die Mietanlage.',
        tr: 'Kendi dans pisti olan bir villa, restoran ya da otel arayın. Müziğin saat kaçta biteceğini ve açık havada çalınıp çalınamayacağını sorun. Halay için uzun bir sıraya yer lazım. Mekân belli olunca kiralanacak sistemi planlıyoruz.',
        en: 'Look for a villa, restaurant or hotel with its own dance floor. Ask when the music must stop and whether it may play outdoors. Halay needs room for a long line. Once the place is fixed, we plan the rented system.',
      },
    },
    faq2: {
      q: {
        de: 'Ein Teil der Gäste spricht nur Italienisch. Geht das?',
        tr: 'Misafirlerin bir kısmı sadece İtalyanca konuşuyor. Olur mu?',
        en: 'Some guests only speak Italian. Does that work?',
      },
      a: {
        de: 'Italienisch moderiert DJ Veys nicht. Die Ansagen laufen auf Deutsch, Türkisch oder Englisch. Für italienische Gäste kann eine Trauzeugin oder ein Trauzeuge kurz übersetzen. Italienische Titel nehmen wir auf Wunsch in die Liste auf.',
        tr: 'DJ Veys İtalyanca sunuculuk yapmıyor. Anonslar Türkçe, Almanca ya da İngilizce. İtalyan misafirler için şahitlerden biri kısaca çevirebilir. İtalyanca şarkıları isterseniz listeye ekleriz.',
        en: 'DJ Veys does not host in Italian. Announcements are in German, Turkish or English. A witness can translate briefly for Italian guests. We add Italian songs to the list if you wish.',
      },
    },
    local: [
      {
        title: { de: 'Trauung auf dem Kapitol', tr: 'Campidoglio’da nikâh', en: 'Ceremony on the Capitoline' },
        text: {
          de: 'Die Sala Rossa an der Piazza del Campidoglio hat 20 Sitz- und 70 Stehplätze. Getraut wird dort freitags, samstags und sonntagvormittags. Die Gebühr hängt davon ab, ob Sie in Rom, in Italien oder im Ausland wohnen.',
          tr: 'Piazza del Campidoglio’daki Sala Rossa’da 20 oturma, 70 ayakta yer var. Nikâhlar cuma, cumartesi ve pazar öğleden önce yapılıyor. Ücret Roma’da, İtalya’da ya da yurt dışında oturmanıza göre değişiyor.',
          en: 'The Sala Rossa on Piazza del Campidoglio has 20 seats and standing room for 70. Weddings take place on Fridays, Saturdays and Sunday mornings. The fee depends on whether you live in Rome, elsewhere in Italy or abroad.',
        },
        source: { label: 'Turismo Roma', url: 'https://turismoroma.it/en/page/civil-ceremony' },
      },
      {
        title: {
          de: 'Trauen in einer früheren Kirche',
          tr: 'Eski bir kilisede nikâh',
          en: 'A wedding in a former church',
        },
        text: {
          de: 'Nahe den Caracalla-Thermen traut die Stadt im Complesso Vignola Mattei, mit 25 Sitz- und 50 Stehplätzen. Von Dienstag bis Donnerstag ist er geschlossen. Freitags und samstags gibt es auch Termine am Nachmittag.',
          tr: 'Caracalla Hamamları yakınındaki Complesso Vignola Mattei’de de belediye nikâhı kıyılıyor: 25 oturma, 50 ayakta yer. Salıdan perşembeye kapalı. Cuma ve cumartesi öğleden sonra da randevu var.',
          en: 'Near the Baths of Caracalla, the city also marries couples in the Complesso Vignola Mattei, with 25 seats and 50 standing places. It is closed Tuesday to Thursday. On Fridays and Saturdays there are afternoon slots too.',
        },
        source: { label: 'Turismo Roma', url: 'https://turismoroma.it/en/page/civil-ceremony' },
      },
      {
        title: {
          de: 'Direktflug ab Stuttgart',
          tr: 'Stuttgart’tan direkt uçuş',
          en: 'Direct flight from Stuttgart',
        },
        text: {
          de: 'Eurowings fliegt laut Flugzielliste direkt von Stuttgart nach Rom-Fiumicino. Das hilft auch den Gästen aus Süddeutschland. Prüfen Sie die Flugtage für Ihren Termin, bevor Sie den Saal fest buchen.',
          tr: 'Uçuş listesine göre Eurowings Stuttgart’tan Roma-Fiumicino’ya direkt uçuyor. Güney Almanya’dan gelecek misafirler için de kolaylık. Salonu kesinleştirmeden önce tarihinizdeki uçuş günlerine bakın.',
          en: 'According to the destination list, Eurowings flies direct from Stuttgart to Rome Fiumicino. That helps guests from southern Germany too. Check the flying days for your date before you fix the venue.',
        },
        source: { label: 'Flughafen Stuttgart (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Stuttgart_Airport' },
      },
    ],
    seo: {
      description: {
        de: 'Türkisch heiraten in Rom: DJ und Saz aus Stuttgart, Anlage vor Ort gemietet. Mit Trausaal am Kapitol, Gästezahlen und Direktflug.',
        tr: 'Roma’da Türk düğünü: Stuttgart’tan DJ ve canlı saz, ses sistemi yerinde kiralanır. Campidoglio’daki nikâh salonu ve direkt uçuş bilgisiyle.',
        en: 'A Turkish wedding in Rome: DJ and saz from Stuttgart, sound rented locally. With the Capitoline wedding room, guest limits and the direct flight.',
      },
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'mailand',
    name: { de: 'Mailand', tr: 'Milano', en: 'Milan' },
    country: 'it',
    capital: false,
    distanceKm: 370,
    travel: 'far',
    published: true,
    intro: {
      de: 'Ja, DJ Veys ist für Hochzeiten in Mailand und am Comer See buchbar. Türkische, deutsche und internationale Titel, live Saz und die Ansagen kommen von einer Person. Norditalien ist von Süddeutschland aus noch mit dem Auto erreichbar. Deshalb können auch ältere Verwandte ohne Flug dabei sein. Für eine standesamtliche Trauung vor Ort sollten Sie die Unterlagen Monate vorher klären.',
      tr: 'Evet, Milano ve Como Gölü’ndeki düğünler için DJ Veys’i tutabilirsiniz. Türkçe, Almanca ve yabancı parçalar, canlı saz ve sunuculuk tek kişide. Kuzey İtalya’ya Güney Almanya’dan arabayla da gidiliyor; uçağa binmek istemeyen büyükler de gelebiliyor. Orada resmî nikâh düşünüyorsanız evrakları aylar öncesinden sorun.',
      en: 'Yes, you can book DJ Veys for weddings in Milan and on Lake Como. Turkish, German and international songs, live saz and announcements come from one person. Northern Italy can still be reached by car from southern Germany, so older relatives can come without flying. For a civil ceremony there, sort out the paperwork months in advance.',
    },
    route: {
      de: 'Die Straße durch die Schweiz ist rund 530 km lang, mit dem Transporter mindestens sieben Stunden. Ob die Technik beim Transit Zollpapiere braucht, muss vor der Abfahrt geklärt sein. Alternative ist der Flug mit Mietanlage vor Ort. Adapter für italienische Dosen reisen mit.',
      tr: 'İsviçre üzerinden yol yaklaşık 530 km, ekipman aracıyla en az yedi saat. Ekipmanın transit geçişte gümrük evrakı isteyip istemediği yola çıkmadan netleşmeli. Diğer seçenek uçmak ve sistemi orada kiralamak. İtalyan prizleri için adaptör yanımızda olur.',
      en: 'The road through Switzerland is about 530 km, at least seven hours by van. Whether the equipment needs customs papers for the transit has to be settled before leaving. The alternative is to fly and rent the system there. Adapters for Italian sockets come along.',
    },
    faq: {
      q: {
        de: 'Feiern am Comer See: Worauf kommt es bei der Villa an?',
        tr: 'Como Gölü’nde villa düğünü: nelere bakmalıyız?',
        en: 'A villa on Lake Como: what should we check?',
      },
      a: {
        de: 'Fragen Sie nach Stromanschluss, Zufahrt für das Laden und der Uhrzeit für das Ende der Musik. Klären Sie, ob Davul und Zurna im Garten erlaubt sind. Manche Häuser schreiben eigene Technikfirmen vor. Sagen Sie uns das früh, dann klären wir den Anschluss an deren Anlage.',
        tr: 'Elektrik bağlantısını, yükleme için araç yolunu ve müziğin biteceği saati sorun. Bahçede davul zurnaya izin var mı, öğrenin. Bazı mekânlar kendi teknik firmasını şart koşar. Bunu bize erken söyleyin; onların sistemine bağlantıyı önceden netleştirelim.',
        en: 'Ask about the power supply, vehicle access for loading and when the music must end. Find out whether davul and zurna are allowed in the garden. Some houses require their own technical firm. Tell us early and we settle how to connect to their system.',
      },
    },
    faq2: {
      q: {
        de: 'Kommt Live-Orchester mit Bläsern auch nach Mailand?',
        tr: 'Üflemeli canlı orkestra Milano’ya da gelir mi?',
        en: 'Can the live orchestra with horns come to Milan too?',
      },
      a: {
        de: 'Fragen Sie das zusammen mit dem Termin an. Jede zusätzliche Person braucht Fahrt oder Flug und ein Zimmer. Einfacher zu planen sind DJ und Saz, über Davul und Zurna entscheiden Sie getrennt.',
        tr: 'Bunu tarihle birlikte sorun. Her ek kişi için yol ya da uçak ve konaklama gerekiyor. Yurt dışında DJ ve saz ile yetinip davul zurnayı ayrıca kararlaştırmak daha sade bir çözüm.',
        en: 'Ask about it together with your date. Every extra person needs travel and a room. A leaner choice abroad is DJ plus saz, with davul and zurna decided separately.',
      },
    },
    local: [
      {
        title: {
          de: 'Papiere für die Trauung in Italien',
          tr: 'İtalya’da nikâh için evrak',
          en: 'Papers for marrying in Italy',
        },
        text: {
          de: 'Das italienische Konsulat Freiburg nennt für Deutsche Geburtsurkunde, erweiterte Meldebescheinigung, Ehefähigkeitszeugnis und Ausweis. Vor der Trauung ist außerdem ein Aufgebot nötig. Verbindlich antwortet das Standesamt der italienischen Gemeinde.',
          tr: 'İtalya’nın Freiburg Konsolosluğu, Alman vatandaşları için doğum belgesi, ayrıntılı ikamet belgesi, evlenme ehliyet belgesi ve kimlik sayıyor. Nikâhtan önce ayrıca askı ilanı gerekiyor. Kesin bilgiyi İtalyan belediyesinin evlendirme dairesi verir.',
          en: 'For German citizens, the Italian consulate in Freiburg lists a birth certificate, extended registration certificate, certificate of no impediment and ID. Banns are also required before the wedding. The Italian municipality’s registry office gives the binding answer.',
        },
        source: {
          label: 'Italienisches Konsulat Freiburg',
          url: 'https://consfriburgo.esteri.it/wp-content/uploads/2026/08/Info-matrimoni-in-Italia-in-tedesco.pdf',
        },
      },
      {
        title: { de: 'Flug Stuttgart–Malpensa', tr: 'Stuttgart–Malpensa uçuşu', en: 'Flight Stuttgart to Malpensa' },
        text: {
          de: 'Laut Flugzielliste verbindet Eurowings Stuttgart direkt mit Mailand-Malpensa. Von dort ist es zum Comer See noch eine Fahrt. Planen Sie den Transfer für Gäste und Gepäck gleich mit ein.',
          tr: 'Uçuş listesine göre Eurowings Stuttgart ile Milano-Malpensa arasında direkt uçuyor. Oradan Como Gölü’ne ayrıca karayolu var. Misafirlerin ve bavulların transferini de baştan planlayın.',
          en: 'According to the destination list, Eurowings links Stuttgart directly with Milan Malpensa. Lake Como is a further drive from there. Plan the transfer for guests and luggage from the start.',
        },
        source: { label: 'Flughafen Stuttgart (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Stuttgart_Airport' },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer DJ für Mailand und den Comer See: per Transporter durch die Schweiz oder per Flug. Mit Unterlagen für die Trauung in Italien.',
        tr: 'Milano ve Como Gölü için Türk düğün DJ’i: İsviçre üzerinden ekipman aracıyla ya da uçakla. İtalya’da nikâh için gereken evraklar da sayfada.',
        en: 'Turkish wedding DJ for Milan and Lake Como: by van through Switzerland or by air. With the papers you need for a civil wedding in Italy.',
      },
    },
    updatedAt: '2026-12-31',
  },

  // ── Spanien ───────────────────────────────────────────────────────────────
  {
    slug: 'madrid',
    name: { de: 'Madrid', tr: 'Madrid', en: 'Madrid' },
    country: 'es',
    capital: true,
    distanceKm: 1375,
    travel: 'flight',
    published: true,
    intro: {
      de: 'Ja, DJ Veys kommt auf Anfrage für Ihre Hochzeit nach Madrid. Er legt auf, spielt live Saz und moderiert auf Deutsch, Türkisch und Englisch. Madrid passt zu Paaren, bei denen ein Partner in Spanien lebt oder die mit der Familie nur zum Feiern anreisen. Wer als Tourist kommt, kann dort laut deutschem Merkblatt nicht standesamtlich heiraten. Dann heiraten Sie standesamtlich besser vorher zu Hause.',
      tr: 'Evet, talep üzerine DJ Veys Madrid’deki düğününüze geliyor. DJ’lik yapıyor, canlı saz çalıyor; Türkçe, Almanca ve İngilizce sunuyor. Madrid, eşlerden biri İspanya’da yaşıyorsa ya da aileyle yalnızca kutlamaya gidiliyorsa uygun. Alman makamlarının bilgi notuna göre turist olarak orada resmî nikâh yapılamıyor. O zaman resmî nikâhı önceden yaşadığınız ülkede kıydırın.',
      en: 'Yes, DJ Veys will travel to your wedding in Madrid on request. He plays the music and live saz and hosts in German, Turkish and English. Madrid suits couples where one partner lives in Spain, or who fly over with family just to celebrate. According to German official guidance, tourists cannot have a civil wedding there. In that case marry at home first.',
    },
    route: {
      de: 'Nach Madrid wird geflogen. Controller, Kopfhörer und Funkmikrofone kommen im Gepäck mit. Beschallung und Licht mietet man vor Ort, der Anbieter wird vorher abgestimmt. Die spanischen Steckdosen passen zu deutschen Steckern.',
      tr: 'Madrid’e uçakla gidiliyor. DJ ekipmanı, kulaklık ve kablosuz mikrofon bavulda geliyor. Ses ve ışık orada kiralanıyor; firma önceden kararlaştırılıyor. İspanya prizleri Alman fişlerine uyuyor.',
      en: 'Madrid is a flight. Controller, headphones and wireless microphones travel in the luggage. Sound and lights are rented there, with the supplier agreed in advance. Spanish sockets fit German plugs.',
    },
    faq: {
      q: {
        de: 'Spanische Feiern beginnen spät. Wie planen wir Halay und Essen?',
        tr: 'İspanya’da eğlence geç başlıyor. Halay ve yemeği nasıl planlarız?',
        en: 'Parties in Spain start late. How do we plan Halay and dinner?',
      },
      a: {
        de: 'Klären Sie zuerst mit dem Ort, wann serviert wird und wann die Musik enden muss. Daraus bauen wir den Ablauf. Ein kurzer Halay vor dem Essen weckt die Gäste, die lange Runde folgt danach. Die Takı-Zeremonie legen wir so, dass ältere Gäste dabei sind.',
        tr: 'Önce mekândan yemeğin kaçta servis edileceğini ve müziğin kaçta biteceğini öğrenin. Akışı buna göre kuruyoruz. Yemekten önce kısa bir halay havayı açar, uzun halaylar sonraya kalır. Takı merasimini büyükler oradayken yapıyoruz.',
        en: 'First ask the venue when dinner is served and when the music must stop. We build the running order from that. A short Halay before dinner wakes the guests, and the long round follows later. We time the takı ceremony so that older guests are still there.',
      },
    },
    faq2: {
      q: {
        de: 'Können spanische Freunde mitfeiern, ohne Türkisch zu verstehen?',
        tr: 'İspanyol arkadaşlarımız Türkçe bilmeden eğlenebilir mi?',
        en: 'Can Spanish friends join in without understanding Turkish?',
      },
      a: {
        de: 'Ja. Spanische und internationale Titel kommen zwischen die türkischen Blöcke. Vor dem ersten Halay erklären wir auf Englisch kurz, wie man einsteigt. Auf Spanisch moderiert DJ Veys nicht, für Ansprachen hilft jemand aus Ihrem Kreis.',
        tr: 'Evet. İspanyolca ve yabancı parçalar Türkçe blokların arasına giriyor. İlk halaydan önce nasıl katılınacağını İngilizce kısaca anlatıyoruz. DJ Veys İspanyolca sunuculuk yapmıyor; konuşmalarda çevrenizden biri yardım eder.',
        en: 'Yes. Spanish and international songs go between the Turkish sets. Before the first Halay we explain briefly in English how to join. DJ Veys does not host in Spanish, so a friend helps with speeches.',
      },
    },
    local: [
      {
        title: {
          de: 'Standesamt: Meldung in Spanien nötig',
          tr: 'Resmî nikâh için İspanya’da kayıt şart',
          en: 'Civil marriage needs registration in Spain',
        },
        text: {
          de: 'Zwei Ausländer können in Spanien nur standesamtlich heiraten, wenn mindestens einer dort angemeldet ist. So steht es im Merkblatt des Bundesamts für Auswärtige Angelegenheiten von November 2018. Fragen Sie das zuständige spanische Standesamt.',
          tr: 'İki yabancı, İspanya’da ancak en az biri orada kayıtlıysa resmî nikâh yapabiliyor. Almanya’nın Dış İlişkiler Federal Dairesi’nin Kasım 2018 tarihli bilgi notu böyle diyor. Güncel kuralı yetkili İspanyol nüfus dairesine sorun.',
          en: 'Two foreigners can only have a civil wedding in Spain if at least one is registered there. This comes from a German federal office leaflet dated November 2018. Ask the competent Spanish registry for the current rule.',
        },
        source: {
          label: 'Bundesamt für Auswärtige Angelegenheiten',
          url: 'https://bfaa.diplo.de/blob/2645836/42106a7e14e5477e63872c560337194d/dhi-spanien-data.pdf',
        },
      },
      {
        title: {
          de: 'Trauzeugen und Dolmetscher',
          tr: 'Şahitler ve yeminli tercüman',
          en: 'Witnesses and sworn interpreter',
        },
        text: {
          de: 'Zur Trauung in Spanien gehören zwei volljährige Trauzeugen. Spricht eine Person des Brautpaars kein Spanisch, ist laut demselben Merkblatt ein vereidigter Dolmetscher nötig. Planen Sie ihn früh ein.',
          tr: 'İspanya’daki nikâhta iki reşit şahit zorunlu. Aynı bilgi notuna göre eşlerden biri İspanyolca bilmiyorsa yeminli tercüman da gerekiyor. Tercümanı erkenden ayarlayın.',
          en: 'A wedding in Spain requires two adult witnesses. If one partner does not speak Spanish, the same leaflet says a sworn interpreter is needed. Arrange one early.',
        },
        source: {
          label: 'Bundesamt für Auswärtige Angelegenheiten',
          url: 'https://bfaa.diplo.de/blob/2645836/42106a7e14e5477e63872c560337194d/dhi-spanien-data.pdf',
        },
      },
      {
        title: {
          de: 'Direktflug ab Ende März 2027',
          tr: 'Mart 2027 sonundan direkt uçuş',
          en: 'Direct flight from late March 2027',
        },
        text: {
          de: 'Ab dem 28. März 2027 fliegt Eurowings direkt von Stuttgart nach Madrid, angekündigt sind sechs Flüge pro Woche, täglich außer samstags. Für Gäste aus der Region Stuttgart entfällt damit das Umsteigen.',
          tr: '28 Mart 2027’den itibaren Eurowings Stuttgart’tan Madrid’e direkt uçacak; cumartesi hariç her gün, haftada altı sefer duyuruldu. Stuttgart çevresinden gelecek misafirler aktarma yapmayacak.',
          en: 'From 28 March 2027 Eurowings flies direct from Stuttgart to Madrid, with six flights a week announced, daily except Saturdays. Guests from the Stuttgart region will not need to change planes.',
        },
        source: {
          label: 'Stuttgarter Zeitung',
          url: 'https://www.stuttgarter-zeitung.de/panorama/neue-direktfluege-ab-stuttgart-diese-ziele-kommen-im-sommer-2027-dazu-79720448.html',
        },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer DJ für Madrid: Flug aus Stuttgart, Anlage vor Ort gemietet. Vorab wissen, wer in Spanien standesamtlich heiraten darf.',
        tr: 'Madrid için Türk düğün DJ’i: Stuttgart’tan uçakla geliyor, ses sistemi orada kiralanıyor. İspanya’da kimin resmî nikâh yapabileceği de burada.',
        en: 'Turkish wedding DJ for Madrid: he flies from Stuttgart and sound is rented locally. Find out first who can have a civil wedding in Spain.',
      },
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'barcelona',
    name: { de: 'Barcelona', tr: 'Barselona', en: 'Barcelona' },
    country: 'es',
    capital: false,
    distanceKm: 985,
    travel: 'flight',
    published: true,
    intro: {
      de: 'Ja, für eine Hochzeit in Barcelona können Sie DJ Veys anfragen. Musik vom Pult, Saz und Ansagen für gemischte Gäste gehören dazu. Viele Paare reizt hier eine Feier in Meeresnähe mit Gästen aus mehreren Ländern. Prüfen Sie vor der Saalsuche, ob Sie in Spanien standesamtlich heiraten können. Geht das nicht, heiraten Sie zu Hause standesamtlich und feiern in Barcelona.',
      tr: 'Evet, Barselona’daki düğününüz için DJ Veys’e talep gönderebilirsiniz. Pistteki müziği, sazla türküleri ve karışık misafirlere anonsları o üstlenir. Burada denize yakın, birkaç ülkeden misafirle bir kutlama mümkün. Salon aramadan önce İspanya’da resmî nikâh yapıp yapamayacağınıza bakın. Orada kaydınız yoksa nikâhı yaşadığınız ülkede kıydırıp düğünü Barselona’da yapabilirsiniz.',
      en: 'Yes, you can ask DJ Veys to play a wedding in Barcelona. That covers the dance music, saz and announcements for a mixed crowd. The draw for many couples is a celebration near the sea with guests from several countries. Before hunting for a venue, check whether you can marry legally in Spain. Without registration there, marry at home and celebrate in Barcelona.',
    },
    route: {
      de: 'Die Reise geht per Flugzeug. Was er zum Mischen und Moderieren braucht, fliegt mit. Die große Anlage kommt von einem Verleih in Barcelona, abgestimmt auf Raum und Gästezahl. Ein Adapter ist nicht nötig.',
      tr: 'Yolculuk uçakla. Çalmak ve sunmak için gerekenler onunla uçuyor. Büyük ses sistemi, salona ve misafir sayısına göre Barselona’daki bir kiralama firmasından geliyor. Adaptör gerekmiyor.',
      en: 'The journey is by air. What he needs for mixing and hosting flies with him. The large system comes from a hire company in Barcelona, matched to the room and guest numbers. No adapter is needed.',
    },
    faq: {
      q: {
        de: 'Feiern am Strand oder auf der Terrasse: Was gilt für die Musik?',
        tr: 'Sahilde ya da terasta eğlence: müzik için ne geçerli?',
        en: 'Beach or terrace party: what applies to the music?',
      },
      a: {
        de: 'Verlassen Sie sich nicht auf mündliche Zusagen. Lassen Sie den Ort schriftlich bestätigen, bis wann draußen Musik laufen darf und wie laut. Fragen Sie auch nach einem Raum innen für später. Dann planen wir die Halay-Runden draußen und den späten Teil drinnen.',
        tr: 'Sözlü söze güvenmeyin. Açık havada müziğin saat kaça kadar ve ne seviyede çalınabileceğini mekândan yazılı alın. Sonrası için kapalı bir salon olup olmadığını sorun. Halayları dışarıda, geç saatleri içeride planlarız.',
        en: 'Do not rely on spoken promises. Have the venue confirm in writing how late and how loud music may play outside. Ask about an indoor room for later. We then plan the Halay outside and the late part indoors.',
      },
    },
    faq2: {
      q: {
        de: 'Passt ein Kına-Abend am Vortag in den Reiseplan?',
        tr: 'Bir gün önce kına gecesi programa sığar mı?',
        en: 'Can we fit a Kına evening in the day before?',
      },
      a: {
        de: 'Ja, wenn alle rechtzeitig landen. $1 die Kına reicht oft ein kleiner Raum mit kompakter Anlage. Sagen Sie uns das schon bei der Anfrage, damit Flug, Übernachtung und Miete für beide Abende zusammen geplant werden.',
        tr: 'Herkes zamanında inerse evet. Kına için çoğunlukla küçük bir salon ve kompakt bir sistem yetiyor. Bunu talepte yazın ki uçuş, konaklama ve kiralama iki gece için birlikte planlansın.',
        en: 'Yes, if everyone lands in time. A small room with a compact system is often enough for the Kına. Mention it in your enquiry so that flight, stay and hire are planned for both evenings.',
      },
    },
    local: [
      {
        title: { de: 'Trauung im Saló de Cent', tr: 'Saló de Cent’te nikâh', en: 'Wedding in the Saló de Cent' },
        text: {
          de: 'Der Ratssaal fasst bis zu 250 Personen. Getraut wird freitagnachmittags und samstagvormittags, nicht im August und nicht in der letzten Woche eines Monats. Vorher muss beim Zivilregister die Heiratsakte eröffnet sein.',
          tr: 'Tarihî meclis salonu 250 kişiye kadar alıyor. Nikâhlar cuma öğleden sonra ve cumartesi öğleden önce; ağustosta ve ayın son haftasında yapılmıyor. Önce nüfus dairesinde evlilik dosyası açılmalı.',
          en: 'The historic council hall holds up to 250 people. Weddings are on Friday afternoons and Saturday mornings, not in August or the last week of a month. A marriage file must first be opened at the Civil Registry.',
        },
        source: {
          label: 'Ajuntament de Barcelona',
          url: 'https://ajuntament.barcelona.cat/en/weddings-city-halls-salo-de-cent',
        },
      },
      {
        title: {
          de: 'Zwei Airlines ab Stuttgart',
          tr: 'Stuttgart’tan iki havayolu',
          en: 'Two airlines from Stuttgart',
        },
        text: {
          de: 'Eurowings und Vueling fliegen laut Flugzielliste direkt von Stuttgart nach Barcelona. Vergleichen Sie beide für Ihre Gäste und prüfen Sie die Flugtage für das Hochzeitswochenende.',
          tr: 'Uçuş listesine göre Eurowings ve Vueling Stuttgart’tan Barselona’ya direkt uçuyor. Misafirleriniz için ikisini karşılaştırın ve düğün hafta sonundaki uçuş günlerine bakın.',
          en: 'According to the destination list, Eurowings and Vueling both fly direct from Stuttgart to Barcelona. Compare them for your guests and check the flying days around your wedding weekend.',
        },
        source: { label: 'Flughafen Stuttgart (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Stuttgart_Airport' },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer DJ für Barcelona: Flug aus Stuttgart, Mietanlage vor Ort. Mit Trauung im Saló de Cent für bis zu 250 Personen und Direktflügen.',
        tr: 'Barselona için Türk düğün DJ’i: Stuttgart’tan uçakla, ses sistemi yerinde. 250 kişilik Saló de Cent nikâhı ve direkt uçuşlar sayfada.',
        en: 'Turkish wedding DJ for Barcelona: flying from Stuttgart, sound hired locally. With the 250-seat Saló de Cent ceremony and direct flights.',
      },
    },
    updatedAt: '2026-12-31',
  },

  // ── Dänemark ──────────────────────────────────────────────────────────────
  {
    slug: 'kopenhagen',
    name: { de: 'Kopenhagen', tr: 'Kopenhag', en: 'Copenhagen' },
    country: 'dk',
    capital: true,
    distanceKm: 800,
    travel: 'flight',
    published: true,
    intro: {
      de: 'Ja, in Kopenhagen begleitet DJ Veys Ihre Hochzeit, Ihre Kına oder Ihren Nişan als DJ, Saz-Spieler und Moderator. Die Ansagen kommen auf Türkisch, Deutsch oder Englisch. In Kopenhagen leben viele türkische und kurdische Familien, zur Feier reisen oft Verwandte aus Deutschland und der Türkei an. Wichtig ist hier die Anlage des Saals: In Lokalen gelten strenge Regeln für laute Musik.',
      tr: 'Evet, DJ Veys Kopenhag’daki düğününüzde, kınanızda ya da nişanınızda hem DJ, hem sazcı, hem sunucu olarak yanınızda. Anonslar Türkçe, Almanca ya da İngilizce. Kopenhag’da çok sayıda Türk ve Kürt ailesi yaşıyor; düğüne sık sık Almanya ve Türkiye’den akrabalar geliyor. Burada salonun ses sistemi önemli: işletmelerde yüksek sesli müziğe sıkı kurallar var.',
      en: 'Yes, DJ Veys takes Copenhagen weddings, Kına nights and Nişan parties as DJ, saz player and host. Announcements come in Turkish, German or English. Many Turkish and Kurdish families live in Copenhagen, and relatives often travel in from Germany and Turkey. Check the venue’s sound system early, as restaurants have strict rules for loud music.',
    },
    route: {
      de: 'Er fliegt nach Kopenhagen und nimmt Controller, Mikrofone und Saz mit; Boxen und Licht werden vor Ort gemietet. Dänische Steckdosen haben den Typ K. Für geerdeten Betrieb braucht deutsche Technik deshalb Adapter. Die Fahrt im Transporter wäre über 1.100 km lang.',
      tr: 'Kopenhag’a uçuyor; DJ ekipmanı, mikrofonlar ve sazı yanında. Hoparlör ve ışık orada kiralanıyor. Danimarka prizleri K tipi; Alman cihazlarının topraklı çalışması için adaptör gerekiyor. Ekipman aracıyla yol 1.100 km’yi aşardı.',
      en: 'He flies to Copenhagen with controller, microphones and saz, and speakers and lights are rented there. Danish sockets are type K, so German equipment needs adapters to stay earthed. By van the journey would be over 1,100 km.',
    },
    faq: {
      q: {
        de: 'Darf der DJ seine eigene Anlage in einem Kopenhagener Restaurant nutzen?',
        tr: 'DJ Kopenhag’daki bir restoranda kendi ses sistemini kullanabilir mi?',
        en: 'Can the DJ use his own system in a Copenhagen restaurant?',
      },
      a: {
        de: 'Oft nicht. Für gewerbliche Lokale verlangt die Stadt, dass laute Musik über eine eingeregelte und versiegelte Anlage läuft. Fragen Sie den Saal, ob es einen Begrenzer gibt und wie der DJ sich anschließt. Dann steht fest, was noch gemietet werden muss.',
        tr: 'Çoğu zaman hayır. Belediye, ticari işletmelerde yüksek sesli müziğin ayarlanıp mühürlenmiş bir sistemden verilmesini istiyor. Salona sınırlayıcı olup olmadığını ve DJ’in nasıl bağlanacağını sorun. Ne kiralanacağı böylece belli olur.',
        en: 'Often not. For commercial premises the city requires loud music to run through a calibrated, sealed system. Ask the venue whether there is a limiter and how a DJ plugs in. That settles what still has to be rented.',
      },
    },
    faq2: {
      q: {
        de: 'Spielen Sie auch Dänisches, wenn Kollegen mitfeiern?',
        tr: 'İş arkadaşlarımız gelirse Danca parça da çalar mısınız?',
        en: 'Will you play Danish songs for colleagues who join?',
      },
      a: {
        de: 'Ja, schicken Sie uns die Titel vorab, die Ihre dänischen Gäste kennen. Sie kommen zwischen die türkischen Blöcke. Auf Dänisch moderiert DJ Veys nicht, die Ansagen für diese Gäste laufen auf Englisch.',
        tr: 'Evet, Danimarkalı misafirlerin bildiği parçaları önceden gönderin. Türkçe blokların arasına yerleştiriyoruz. DJ Veys Danca sunuculuk yapmıyor; bu misafirlere anonslar İngilizce yapılır.',
        en: 'Yes, send us the songs your Danish guests know beforehand. They go between the Turkish sets. DJ Veys does not host in Danish, so announcements for those guests are in English.',
      },
    },
    local: [
      {
        title: {
          de: 'Laute Musik nur über versiegelte Anlage',
          tr: 'Yüksek müzik mühürlü sistemden',
          en: 'Loud music only on a sealed system',
        },
        text: {
          de: 'In gewerblichen Lokalen muss Musik über Hintergrundlautstärke durch eine Anlage laufen, die eine akkreditierte Firma eingestellt und versiegelt hat. Fenster und Türen bleiben zu, wenn der Lärm Nachbarn stören kann. Draußen auf öffentlicher Fläche dürfen Lokale nur mit Genehmigung der Stadt Musik spielen.',
          tr: 'Ticari işletmelerde fon müziğinden yüksek ses, akredite bir firmanın ayarlayıp mühürlediği sistemden verilmeli. Ses komşuları rahatsız edebilecekse pencere ve kapılar kapalı kalıyor. İşletmeler sokakta ancak belediye izniyle müzik çalabiliyor.',
          en: 'In commercial premises, music above background level must run through a system set and sealed by an accredited firm. Windows and doors stay shut where noise could disturb neighbours. Outdoors on public ground, venues need a city permit to play music.',
        },
        source: {
          label: 'Københavns Kommune',
          url: 'https://www.kk.dk/sites/default/files/2026-05/Indretning%20og%20drift%20af%20restaurationer.pdf',
        },
      },
      {
        title: {
          de: 'Rathaustrauung auch auf Deutsch',
          tr: 'Belediye nikâhı Almanca da olabilir',
          en: 'City Hall wedding in German',
        },
        text: {
          de: 'Im Kopenhagener Rathaus dürfen bis zu 75 Gäste dabei sein. Die Zeremonie ist auf Dänisch, Englisch oder Deutsch möglich. Getraut wird montags bis freitags und samstagvormittags. Vorab braucht es die Prüfbescheinigung.',
          tr: 'Kopenhag Belediye Sarayı’ndaki nikâha 75 misafir gelebiliyor. Tören Danca, İngilizce ya da Almanca yapılabiliyor. Nikâhlar hafta içi ve cumartesi öğleden önce. Öncesinde evlilik ön onay belgesi gerekiyor.',
          en: 'Up to 75 guests can attend at Copenhagen City Hall. The ceremony can be in Danish, English or German. Weddings run Monday to Friday and on Saturday mornings. You need the certificate of marital status first.',
        },
        source: { label: 'Københavns Kommune', url: 'https://www.idocph.kk.dk/en/city-hall-wedding' },
      },
      {
        title: {
          de: 'Saal für türkische Hochzeiten',
          tr: 'Türk düğünü yapan salon',
          en: 'A hall for Turkish weddings',
        },
        text: {
          de: 'Mena Events, Bellahøjvej 20 in 2700 København, wirbt ausdrücklich mit türkischen Hochzeiten. Laut eigener Angabe ist Platz für Hunderte Gäste, eine genaue Zahl steht dort nicht.',
          tr: '2700 København, Bellahøjvej 20 adresindeki Mena Events, Türk düğünlerini açıkça tanıtıyor. Kendi sitesine göre yüzlerce misafire yer var; kesin bir sayı vermiyor.',
          en: 'Mena Events at Bellahøjvej 20, 2700 Copenhagen, advertises Turkish weddings. According to its own site there is room for hundreds of guests, without an exact figure.',
        },
        source: { label: 'Mena Events', url: 'https://menaevents.dk/tyrkisk-bryllup/' },
      },
      {
        title: {
          de: 'Direktflüge ab Stuttgart',
          tr: 'Stuttgart’tan direkt uçuşlar',
          en: 'Direct flights from Stuttgart',
        },
        text: {
          de: 'SAS fliegt direkt von Stuttgart nach Kopenhagen. Ab Ende März 2027 kommt Eurowings mit sechs Flügen pro Woche dazu, täglich außer samstags. Verwandte aus Baden-Württemberg haben damit mehr Auswahl.',
          tr: 'SAS Stuttgart’tan Kopenhag’a direkt uçuyor. Mart 2027 sonundan itibaren Eurowings de cumartesi hariç her gün uçacak. Baden-Württemberg’den gelecek akrabaların seçeneği artıyor.',
          en: 'SAS flies direct from Stuttgart to Copenhagen. From late March 2027 Eurowings adds six flights a week, daily except Saturdays. Relatives from Baden-Württemberg get more choice.',
        },
        source: {
          label: 'Stuttgarter Zeitung',
          url: 'https://www.stuttgarter-zeitung.de/panorama/neue-direktfluege-ab-stuttgart-diese-ziele-kommen-im-sommer-2027-dazu-79720448.html',
        },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer DJ Kopenhagen: Halay, Saz live, Ansagen auf Türkisch. Was für Musik in Lokalen gilt, ein Saal für türkische Feiern und Direktflüge.',
        tr: 'Kopenhag Türk DJ: halay, canlı saz, Türkçe sunuculuk. Restoranlarda müzik kuralı, Türk düğünü yapan salon ve direkt uçuş bilgisi.',
        en: 'Turkish DJ in Copenhagen: Halay, live saz and Turkish hosting. With the city’s rule for venue sound, a hall for Turkish weddings and direct flights.',
      },
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'aarhus',
    name: { de: 'Aarhus', tr: 'Aarhus', en: 'Aarhus' },
    country: 'dk',
    capital: false,
    distanceKm: 825,
    travel: 'flight',
    published: true,
    intro: {
      de: 'Ja, DJ Veys kommt für Ihre Hochzeit oder Ihren Kına-Abend nach Aarhus. Halay, Saz und eine Moderation für beide Familienseiten bringt er mit. In Aarhus leben türkische und kurdische Familien, deren Feste oft Gäste aus Kopenhagen, Deutschland und der Türkei zusammenbringen. Weil es ab Stuttgart keinen Direktflug gibt, lohnt es sich, die Anreise früh zu planen.',
      tr: 'Evet, DJ Veys Aarhus’taki düğününüze ya da kına gecenize geliyor. Halayı, sazı ve iki aileye birden seslenen sunuculuğu getiriyor. Aarhus’ta yaşayan Türk ve Kürt ailelerin düğünlerinde Kopenhag, Almanya ve Türkiye’den misafirler buluşuyor. Stuttgart’tan direkt uçuş olmadığı için yolculuğu erken planlamakta fayda var.',
      en: 'Yes, DJ Veys travels to Aarhus for your wedding or Kına evening. He brings Halay, saz and hosting that reaches both families. Turkish and Kurdish families in Aarhus often bring together guests from Copenhagen, Germany and Turkey. There is no direct flight from Stuttgart, so plan the journey early.',
    },
    route: {
      de: 'Möglich sind ein Flug mit Umstieg oder die Fahrt über rund 1.000 km. Mit dem Transporter ist das ein sehr langer Tag am Steuer. Beim Flug wird die Anlage in Aarhus gemietet. Dänemark nutzt Steckdosen vom Typ K, Adapter kommen mit.',
      tr: 'Aktarmalı uçuş ya da yaklaşık 1.000 km karayolu mümkün. Ekipman aracıyla bu, direksiyonda uzun bir gün demek. Uçulursa ses sistemi Aarhus’ta kiralanıyor. Danimarka’da prizler K tipi; adaptör yanımızda.',
      en: 'The options are a flight with a change or a drive of about 1,000 km. By van that means a very long day at the wheel. When flying, the sound system is hired in Aarhus. Denmark uses type K sockets, and adapters come along.',
    },
    faq: {
      q: {
        de: 'Wann sollte die Anreise nach Jütland feststehen?',
        tr: 'Jutland yolculuğu ne zaman netleşmeli?',
        en: 'When should the trip to Jutland be fixed?',
      },
      a: {
        de: 'Sobald Saal und Datum bestätigt sind. Umsteigeverbindungen haben wenig Spielraum, deshalb planen wir die Ankunft am Vortag ein. So bleibt Zeit, die Mietanlage abzuholen und im Saal zu prüfen, auch wenn ein Flug ausfällt.',
        tr: 'Salon ve tarih kesinleşir kesinleşmez. Aktarmalı uçuşta pay azdır, o yüzden bir gün önce varmayı planlıyoruz. Bir uçuş aksasa bile kiralık sistemi alıp salonda denemeye zaman kalıyor.',
        en: 'As soon as venue and date are confirmed. Connections leave little slack, so we plan to arrive the day before. That leaves time to collect the hired system and test it in the hall, even if a flight goes wrong.',
      },
    },
    faq2: {
      q: {
        de: 'Reicht eine kleine Anlage für unsere Kına in Aarhus?',
        tr: 'Aarhus’taki kınamıza küçük bir sistem yeter mi?',
        en: 'Is a small system enough for our Kına in Aarhus?',
      },
      a: {
        de: 'Für eine Runde im Wohnzimmer oder Gemeinderaum genügen oft zwei Boxen und ein Mikrofon. Nennen Sie uns Gästezahl und Raum. $1 die Kına zählt, dass die Lieder zum Einzug mit Kerzen passen und man die Stimmen gut hört.',
        tr: 'Ev ya da küçük bir salondaki kına için çoğu kez iki hoparlör ve bir mikrofon yeter. Misafir sayısını ve mekânı yazın. Kınada önemli olan, türkülerin mum yürüyüşüne uyması ve seslerin net duyulması.',
        en: 'For a gathering at home or in a community room, two speakers and a microphone are often enough. Tell us the guest count and room. At a Kına what counts is that the songs suit the candle procession and voices carry clearly.',
      },
    },
    local: [
      {
        title: {
          de: 'Turbinehallen: bis 300 am Tisch',
          tr: 'Turbinehallen: oturarak 300 kişi',
          en: 'Turbinehallen: up to 300 seated',
        },
        text: {
          de: 'Die Halle im Kalkværksvej 12, Aarhus C, nennt VisitAarhus mit höchstens 300 Bankettplätzen. Sie hat eine eigene Küche. Fragen Sie nach Hochzeiten, eigenem Essen und dem Ende der Musik.',
          tr: 'Aarhus C, Kalkværksvej 12’deki salonu VisitAarhus en fazla 300 kişilik yemekli düzenle gösteriyor. Kendi mutfağı var. Düğün kabulünü, dışarıdan yemeği ve müziğin bitiş saatini sorun.',
          en: 'VisitAarhus lists the hall at Kalkværksvej 12, Aarhus C, with up to 300 banquet seats. It has its own kitchen. Ask about weddings, outside food and when the music must stop.',
        },
        source: {
          label: 'VisitAarhus',
          url: 'https://www.visitaarhus.com/aarhus/plan-your-trip/turbinehallen-venue-gdk604069',
        },
      },
      {
        title: {
          de: 'Standesamt: erst die Bescheinigung',
          tr: 'Nikâhtan önce onay belgesi',
          en: 'The certificate comes first',
        },
        text: {
          de: 'Vor der Trauung in Dänemark braucht es die Prøvelsesattest. Wer weder nordische Staatsangehörigkeit noch dauerhaftes Aufenthaltsrecht hat, beantragt sie über Familieretshuset. Sie gilt vier Monate.',
          tr: 'Danimarka’da nikâh için önce “prøvelsesattest” denen onay belgesi gerekiyor. Kuzey ülkelerinden birinin vatandaşı olmayan ve süresiz oturumu bulunmayanlar Familieretshuset’e başvuruyor. Belge dört ay geçerli.',
          en: 'You need the Danish certificate of marital status before marrying. Couples without Nordic citizenship or permanent residence apply through the Agency of Family Law, Familieretshuset. It is valid for four months.',
        },
        source: {
          label: 'Aarhus Kommune',
          url: 'https://international.aarhus.dk/live/citizen-service-borgerservice/getting-married',
        },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer DJ für Aarhus: Halay und Saz für Familien in Jütland. Anreise ohne Direktflug, Saal bis 300 Plätze und Regeln fürs Standesamt.',
        tr: 'Aarhus Türk DJ: Jutland’daki aileler için halay ve saz. Stuttgart’tan aktarmalı yolculuk, 300 kişilik salon ve nikâh belgesi bilgisi.',
        en: 'Turkish DJ for Aarhus: Halay and saz for families in Jutland. With travel planning, a hall seating 300 and the certificate you need to marry.',
      },
    },
    updatedAt: '2026-12-31',
  },

  // ── Schweden ──────────────────────────────────────────────────────────────
  {
    slug: 'stockholm',
    name: { de: 'Stockholm', tr: 'Stockholm', en: 'Stockholm' },
    country: 'se',
    capital: true,
    distanceKm: 1305,
    travel: 'flight',
    published: true,
    intro: {
      de: 'Ja, DJ Veys fliegt für Ihre Hochzeit nach Stockholm, auf Wunsch auch für Kına oder Nişan. Tanzmusik, Saz und Ansagen übernimmt er selbst. Im Raum Stockholm leben türkische, kurdische und assyrische Familien mit Wurzeln in der Türkei. Schicken Sie uns Ihre Liederwünsche früh, damit jede Familienseite ihre Tänze bekommt.',
      tr: 'Evet, DJ Veys Stockholm’deki düğününüz için uçup geliyor; kına ve nişan da olur. Oyun müziğini, sazı ve anonsları kendisi üstleniyor. Stockholm ve çevresinde Türkiye kökenli Türk, Kürt ve Süryani aileler yaşıyor. İstek listenizi erken gönderin ki her iki aile de kendi oyunlarını bulsun.',
      en: 'Yes, DJ Veys flies to Stockholm for your wedding, and for a Kına or Nişan too. He handles the dance music, saz and announcements himself. Turkish, Kurdish and Assyrian families with roots in Turkey live in the Stockholm area. Send your song wishes early so that both families get their dances.',
    },
    route: {
      de: 'Er fliegt direkt von Stuttgart nach Stockholm-Arlanda. Controller und Mikrofone reisen mit, Boxen und Licht leiht man in Stockholm. Schwedische Dosen entsprechen den deutschen. Auf der Straße wären es fast 1.800 km.',
      tr: 'Stuttgart’tan Stockholm-Arlanda’ya direkt uçuyor. Küçük ekipman ve mikrofonlar yanında, hoparlör ve ışık Stockholm’de kiralanıyor. İsveç prizleri Almanya’dakilerle aynı. Karayoluyla neredeyse 1.800 km olurdu.',
      en: 'He flies direct from Stuttgart to Stockholm Arlanda. The small gear and microphones travel with him, while speakers and lights are hired in Stockholm. Swedish sockets match German ones. By road it would be almost 1,800 km.',
    },
    faq: {
      q: {
        de: 'Spielen Sie auch kurdische und aramäische Titel?',
        tr: 'Kürtçe ve Süryanice parçalar da çalıyor musunuz?',
        en: 'Do you also play Kurdish and Assyrian songs?',
      },
      a: {
        de: 'Kurdisches gehört zum Repertoire, moderiert wird aber nicht auf Kurdisch. Für aramäische oder assyrische Tänze nennen Sie uns die Titel, die Ihre Familie kennt. Wir sagen Ihnen vorher, was wir spielen können.',
        tr: 'Kürtçe repertuvarda var, ancak Kürtçe sunuculuk yapılmıyor. Süryani oyun havaları için ailenizin bildiği parçaları yazın. Hangilerini çalabileceğimizi önceden söyleriz.',
        en: 'Kurdish music is part of the repertoire, though he does not host in Kurdish. For Assyrian or Aramaic dances, send us the songs your family knows. We tell you beforehand what we can play.',
      },
    },
    faq2: {
      q: {
        de: 'Viele Kinder kommen mit. Wie laut darf es werden?',
        tr: 'Çok çocuk gelecek. Müzik ne kadar yüksek olabilir?',
        en: 'Lots of children are coming. How loud can it be?',
      },
      a: {
        de: 'Planen Sie so, dass Kinder und Großeltern nicht direkt an den Boxen sitzen. Wir stellen die Lautsprecher zur Tanzfläche aus und halten die Tische ruhiger. Zum Essen läuft die Musik leise, zum Halay wird sie kräftiger.',
        tr: 'Çocuklar ve büyükler hoparlörlerin dibinde oturmasın. Hoparlörleri dans pistine çeviriyor, masaları daha sakin tutuyoruz. Yemekte müzik kısık, halayda daha güçlü olur.',
        en: 'Seat children and grandparents away from the speakers. We aim the sound at the dance floor and keep the tables calmer. Music stays low during dinner and gets stronger for Halay.',
      },
    },
    local: [
      {
        title: {
          de: 'Empfehlung zur Lautstärke',
          tr: 'Ses seviyesi için tavsiye değeri',
          en: 'Recommended sound levels',
        },
        text: {
          de: 'Die schwedische Gesundheitsbehörde empfiehlt für laute Lokale mit Kindern höchstens 97 dB(A) im Mittel und 110 dB als Spitze. Private Feiern sind nicht ausdrücklich geregelt. Säle können trotzdem eigene Grenzen setzen.',
          tr: 'İsveç Halk Sağlığı Kurumu, çocukların bulunduğu gürültülü mekânlar için ortalama en fazla 97 dB(A), tepe 110 dB öneriyor. Özel kutlamalar açıkça düzenlenmiyor. Salonlar yine de kendi sınırını koyabilir.',
          en: 'Sweden’s Public Health Agency recommends at most 97 dB(A) average and 110 dB peak for loud venues where children attend. Private parties are not expressly covered. Venues may still set their own limits.',
        },
        source: {
          label: 'Folkhälsomyndigheten',
          url: 'https://www.folkhalsomyndigheten.se/contentassets/af078ffb8b8c41e5ad7c35de0e20420d/fohmfs-2014-15.pdf',
        },
      },
      {
        title: {
          de: 'Winterviken: Fest bis spät',
          tr: 'Winterviken: geç saate kadar',
          en: 'Winterviken: parties run late',
        },
        text: {
          de: 'Winterviken im Vinterviksvägen 60, 117 65 Stockholm, bietet Hochzeiten an und nennt Feiern bis spät. Eine Gästezahl steht auf der Seite nicht. Fragen Sie nach Uhrzeit und Anlage.',
          tr: '117 65 Stockholm, Vinterviksvägen 60’taki Winterviken düğün kabul ediyor ve geç saate kadar eğlenceden söz ediyor. Sitede kişi sayısı yok. Saat sınırını ve ses sistemini sorun.',
          en: 'Winterviken, Vinterviksvägen 60, 117 65 Stockholm, hosts weddings and mentions parties running late. Its site gives no guest capacity. Ask about the exact time and the sound system.',
        },
        source: { label: 'Winterviken', url: 'https://www.winterviken.se/brollop' },
      },
      {
        title: {
          de: 'Westmanska palatset im Zentrum',
          tr: 'Merkezde Westmanska palatset',
          en: 'Westmanska palatset in the centre',
        },
        text: {
          de: 'Das Westmanska palatset in der Holländargatan 17, 111 60 Stockholm, richtet Hochzeiten aus. Die Gästezahl nennt die Seite nicht. Klären Sie, ob Platz für eine Halay-Reihe bleibt.',
          tr: '111 60 Stockholm, Holländargatan 17’deki Westmanska palatset düğün düzenliyor. Sitede kişi sayısı yazmıyor. Halay sırasına yer kalıp kalmadığını sorun.',
          en: 'Westmanska palatset at Holländargatan 17, 111 60 Stockholm, holds weddings. Its site states no guest number. Check that there is room left for a Halay line.',
        },
        source: { label: 'Westmanska palatset', url: 'https://www.westmanska.se/brollop' },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer DJ Stockholm: Halay, Saz und kurdisches Repertoire für Familien aus der Türkei. Mit Sälen, Lautstärke-Empfehlung und Direktflug.',
        tr: 'Stockholm Türk DJ: Türkiye kökenli aileler için halay, saz ve Kürtçe repertuvar. Salon adresleri, ses seviyesi tavsiyesi ve direkt uçuş.',
        en: 'Turkish DJ in Stockholm: Halay, saz and Kurdish repertoire for families from Turkey. With venues, sound guidance and the direct flight.',
      },
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'goeteborg',
    name: { de: 'Göteborg', tr: 'Göteborg', en: 'Gothenburg' },
    country: 'se',
    capital: false,
    distanceKm: 1010,
    travel: 'flight',
    published: true,
    intro: {
      de: 'Ja, für Hochzeit und Kına in Göteborg nimmt DJ Veys Anfragen an. Vom Empfang bis zum letzten Halay hält er Musik und Programm zusammen. Türkische und kurdische Familien leben auch hier, und zur Feier reisen oft Verwandte von weit her an. Ein gut geplanter Ablauf sorgt dafür, dass niemand die Takı-Zeremonie oder den Brauttanz verpasst.',
      tr: 'Evet, Göteborg’daki düğün ve kınalar için DJ Veys’i tutabilirsiniz. Karşılamadan son halaya kadar müziği ve programı o yürütüyor. Burada da Türk ve Kürt aileler yaşıyor; düğüne uzaktan gelen akraba çok oluyor. İyi kurulmuş bir akış sayesinde kimse takı merasimini ya da ilk dansı kaçırmıyor.',
      en: 'DJ Veys takes bookings for weddings and Kına nights in Gothenburg. From the reception to the last Halay, he keeps music and programme together. Turkish and Kurdish families live here too, and relatives often travel a long way to celebrate. A well-planned running order means nobody misses the takı ceremony or the first dance.',
    },
    route: {
      de: 'Ab Stuttgart zeigt die Flugzielliste keinen Direktflug, also wird umgestiegen. Die Technik, die im Koffer Platz hat, kommt mit; alles Große wird in Göteborg gemietet. Die Fahrt wäre rund 1.450 km lang. Steckdosen sind wie in Deutschland.',
      tr: 'Stuttgart’tan uçuş listesinde direkt sefer görünmüyor, yani aktarmalı gidiliyor. Bavula sığan ekipman birlikte geliyor, büyük parçalar Göteborg’da kiralanıyor. Karayolu yaklaşık 1.450 km tutardı. Prizler Almanya’daki gibi.',
      en: 'The destination list shows no direct flight from Stuttgart, so there is a change on the way. Gear that fits in a suitcase comes along, and anything large is rented in Gothenburg. Driving would be about 1,450 km. Sockets are as in Germany.',
    },
    faq: {
      q: {
        de: 'Wann sollten wir für Göteborg anfragen?',
        tr: 'Göteborg için ne zaman yazmalıyız?',
        en: 'When should we enquire for Gothenburg?',
      },
      a: {
        de: 'Sobald Sie ein Datum ins Auge fassen. Umsteigeflug, Zimmer und Mietanlage lassen sich mit Vorlauf leichter organisieren. Schreiben Sie dazu, ob es zwei Abende werden und wie viele Gäste kommen. Dann sehen Sie früh, ob der Plan aufgeht.',
        tr: 'Aklınızda bir tarih olur olmaz. Aktarmalı uçuş, konaklama ve kiralık sistem erken ayarlanınca daha kolay. İki gece mi olacağını ve kaç misafir beklediğinizi de yazın. Planın yürüyüp yürümediği erken görülür.',
        en: 'As soon as you have a date in mind. A connecting flight, a room and hired equipment are easier to arrange with lead time. Say whether there will be two evenings and how many guests. You will see early whether the plan works.',
      },
    },
    faq2: {
      q: {
        de: 'Wie schaffen wir Trauung, Fotos und Saal am selben Samstag?',
        tr: 'Nikâh, fotoğraf ve salonu aynı cumartesiye nasıl sığdırırız?',
        en: 'How do we fit ceremony, photos and hall into one Saturday?',
      },
      a: {
        de: 'Die Rathaustrauungen liegen am frühen Nachmittag und dauern nur wenige Minuten. Setzen Sie den Saalbeginn mit Abstand dahinter. Während der Fotos läuft im Saal ruhige Musik, der Einzug des Paares startet den eigentlichen Abend.',
        tr: 'Belediye nikâhları öğleden sonranın başında ve birkaç dakika sürüyor. Salonun açılışını bundan yeterince sonraya koyun. Fotoğraflar çekilirken salonda sakin müzik çalıyor, gecenin asıl başlangıcı çiftin girişi oluyor.',
        en: 'City Hall ceremonies are early in the afternoon and last only a few minutes. Leave a good gap before the hall opens. Soft music plays there during the photos, and your entrance starts the evening proper.',
      },
    },
    local: [
      {
        title: { de: 'Kurze Trauung im Rådhuset', tr: 'Rådhuset’te kısa nikâh', en: 'A short ceremony at Rådhuset' },
        text: {
          de: 'Im Rathaus am Gustaf Adolfs Torg wird meist samstags von 13 bis 15.30 Uhr getraut, jeweils rund fünf Minuten. Die Stadt berechnet 500 Kronen Verwaltungsgebühr. Zeugen kann das Rathaus stellen.',
          tr: 'Gustaf Adolfs Torg’daki belediye binasında nikâhlar genellikle cumartesi 13.00–15.30 arasında, her biri yaklaşık beş dakika. Belediye 500 kron işlem ücreti alıyor. Şahit de sağlayabiliyor.',
          en: 'At City Hall on Gustaf Adolfs Torg, weddings usually run on Saturdays from 1 pm to 3.30 pm, about five minutes each. The city charges a 500-krona administration fee. It can provide witnesses.',
        },
        source: {
          label: 'Göteborgs Stad',
          url: 'https://goteborg.se/wps/portal/start/omsorg-och-stod/att-gifta-sig/civil-marriage-in-gothenburg',
        },
      },
      {
        title: {
          de: 'Ehehindernisprüfung: Wochen einplanen',
          tr: 'Evlilik engeli incelemesi uzun sürebilir',
          en: 'Allow weeks for the impediment check',
        },
        text: {
          de: 'Vor der Trauung prüft Skatteverket, ob etwas dagegen spricht. Hat keiner von beiden die schwedische Staatsangehörigkeit oder einen Wohnsitz dort, dauert es laut Behörde etwa sechs Wochen, bis die Bearbeitung beginnt.',
          tr: 'Nikâhtan önce Skatteverket evlenmeye engel olup olmadığını inceliyor. İkiniz de İsveç vatandaşı değilseniz ve orada oturmuyorsanız, dosyanın ele alınmaya başlaması kuruma göre yaklaşık altı hafta sürüyor.',
          en: 'Before the wedding, the Swedish Tax Agency checks for impediments. If neither partner is Swedish or lives there, the agency says it takes about six weeks before a case handler starts.',
        },
        source: {
          label: 'Skatteverket',
          url: 'https://www.skatteverket.se/privat/folkbokforing/aktenskap/attgiftasigisverigeelleriutlandet.4.76a43be412206334b89800020579.html',
        },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer DJ Göteborg: Halay, Saz und Ansagen auf Türkisch. Anreise mit Umstieg, Trauzeiten im Rådhuset und die Frist bei Skatteverket.',
        tr: 'Göteborg Türk DJ: halay, saz, Türkçe sunuculuk. Aktarmalı yolculuk, Rådhuset’teki nikâh saatleri ve Skatteverket bekleme süresi.',
        en: 'Turkish DJ in Gothenburg: Halay, saz and Turkish hosting. With travel via a connection, City Hall wedding times and the Tax Agency wait.',
      },
    },
    updatedAt: '2026-12-31',
  },

  // ── Norwegen ──────────────────────────────────────────────────────────────
  {
    slug: 'oslo',
    name: { de: 'Oslo', tr: 'Oslo', en: 'Oslo' },
    country: 'no',
    capital: true,
    distanceKm: 1245,
    travel: 'flight',
    published: true,
    intro: {
      de: 'Ja, DJ Veys kommt für Ihre Hochzeit nach Oslo. Für Halay, Takı und Brauttanz hat er Musik und Ansagen dabei. Oslo passt zu Paaren aus Deutschland, die im Ausland heiraten möchten, und zu Familien, die zwischen Norwegen und der Türkei verteilt leben. Die Rathaustrauung steht auch Paaren mit Wohnsitz im Ausland offen. Für das Fest braucht es einen eigenen Saal.',
      tr: 'Evet, DJ Veys Oslo’daki düğününüze geliyor. Halay, takı ve ilk dans için müzik de anons da onda. Oslo, yurt dışında evlenmek isteyen Almanya’daki çiftlere ve Norveç ile Türkiye arasında dağılmış ailelere uygun. Belediye sarayındaki nikâh yurt dışında oturanlara da açık. Eğlence için ayrı bir salon gerekiyor.',
      en: 'Yes, DJ Veys travels to Oslo for your wedding. He brings the music and announcements for Halay, takı and the first dance. Oslo suits couples from Germany who want to marry abroad, and families spread between Norway and Turkey. City Hall weddings are open to couples who live abroad. The party needs a venue of its own.',
    },
    route: {
      de: 'SAS fliegt saisonal direkt von Stuttgart nach Oslo. Norwegen gehört nicht zur EU-Zollunion: Mitgebrachte Technik braucht eine Anmeldung zur vorübergehenden Einfuhr, am einfachsten mit Carnet ATA. Deshalb leihen wir Boxen und Licht in Oslo. Die Steckdosen passen.',
      tr: 'SAS Stuttgart’tan Oslo’ya mevsimlik direkt uçuyor. Norveç AB gümrük birliğinde değil: getirilen ekipman için geçici ithalat beyanı gerekiyor; en kolayı ATA karnesi. Bu yüzden hoparlör ve ışığı Oslo’da kiralıyoruz. Prizler uyumlu.',
      en: 'SAS flies direct from Stuttgart to Oslo in season. Norway is outside the EU customs union, so equipment brought in must be declared for temporary import, most simply with an ATA carnet. That is why we hire speakers and lights in Oslo. Sockets fit.',
    },
    faq: {
      q: {
        de: 'Dürfen wir nach der Trauung im Rathaus anstoßen und Konfetti werfen?',
        tr: 'Nikâhtan sonra belediyede konfeti ve kadeh olur mu?',
        en: 'Can we throw confetti and have a toast after the City Hall wedding?',
      },
      a: {
        de: 'Nein. Alkohol, Konfetti, Reis, Rosenblätter, Ballons und Seifenblasen sind dort verboten, auch vor dem Gebäude. Planen Sie den Empfang mit Musik deshalb im Saal oder Restaurant. Dort beginnt dann auch unser Programm.',
        tr: 'Hayır. Alkol, konfeti, pirinç, gül yaprağı, balon ve sabun köpüğü orada yasak; binanın önünde de. Müzikli karşılamayı salonda ya da restoranda planlayın. Bizim programımız da orada başlar.',
        en: 'No. Alcohol, confetti, rice, rose petals, balloons and soap bubbles are banned there, including outside the building. Plan the reception with music at your venue or restaurant. Our programme starts there.',
      },
    },
    faq2: {
      q: {
        de: 'Welche Zollfrage klärt DJ Veys vor der Reise nach Oslo?',
        tr: 'DJ Veys Oslo’ya gelmeden önce hangi gümrük konusunu netleştiriyor?',
        en: 'Which customs question does DJ Veys settle before Oslo?',
      },
      a: {
        de: 'Ob Technik mitreist oder gemietet wird. Ein Koffer mit Controller und Mikrofonen ist berufliche Ausrüstung und muss beim Zoll angemeldet und wieder ausgeführt werden. Für die Saz gilt dasselbe.',
        tr: 'Ekipmanın götürülüp götürülmeyeceği. DJ ekipmanı ve mikrofon dolu bir bavul da mesleki ekipman sayılır; gümrüğe bildirilip geri çıkarılır. Saz için de aynısı geçerli.',
        en: 'Whether equipment travels or is hired. A case with controller and microphones counts as professional gear and has to be declared and taken out again. The same applies to the saz.',
      },
    },
    local: [
      {
        title: {
          de: 'Rathaustrauung für Paare aus dem Ausland',
          tr: 'Yurt dışından gelenlere belediye nikâhı',
          en: 'City Hall for couples from abroad',
        },
        text: {
          de: 'Mittwochs und freitags ist die Trauung im Osloer Rathaus für im Ausland lebende Paare kostenlos, samstags kostet sie 3.618 Kronen. In den Raum passen 30 Personen einschließlich Brautpaar.',
          tr: 'Yurt dışında oturan çiftler için Oslo Belediye Sarayı’nda nikâh çarşamba ve cuma ücretsiz, cumartesi 3.618 kron. Salona gelin damat dahil 30 kişi sığıyor.',
          en: 'For couples living abroad, the Oslo City Hall wedding is free on Wednesdays and Fridays and costs NOK 3,618 on Saturdays. The room takes 30 people, including the couple.',
        },
        source: {
          label: 'Oslo kommune',
          url: 'https://www.oslo.kommune.no/politikk-og-administrasjon/radhuset/vielser-i-oslo-radhus/',
        },
      },
      {
        title: {
          de: 'Prøvingsattest vor der Buchung',
          tr: 'Randevu için prøvingsattest',
          en: 'The licence you need first',
        },
        text: {
          de: 'Ohne die Heiratserlaubnis von Skatteetaten wird in Oslo nicht getraut. Sie gilt vier Monate und muss spätestens einen Monat vor dem Termin hochgeladen sein. Buchen kann man bis ein Jahr im Voraus.',
          tr: 'Skatteetaten’ın verdiği evlenme izni (prøvingsattest) olmadan Oslo’da nikâh kıyılmıyor. Dört ay geçerli ve tarihten en geç bir ay önce yüklenmeli. Randevu bir yıl öncesine kadar alınabiliyor.',
          en: 'Oslo requires a marriage licence, the prøvingsattest, from the Tax Administration. It lasts four months and must be uploaded at least one month ahead. Bookings open up to a year in advance.',
        },
        source: {
          label: 'Oslo kommune',
          url: 'https://www.oslo.kommune.no/politikk-og-administrasjon/radhuset/vielser-i-oslo-radhus/',
        },
      },
      {
        title: {
          de: 'Zoll: Carnet als Vereinfachung',
          tr: 'Gümrük: ATA karnesi kolaylık',
          en: 'Customs: a carnet simplifies it',
        },
        text: {
          de: 'Laut norwegischem Zoll deckt das Carnet ATA Berufsausrüstung wie Ton, Licht und Instrumente ab. Pflicht ist es nicht, eine gewöhnliche Anmeldung zur vorübergehenden Einfuhr geht ebenfalls.',
          tr: 'Norveç gümrüğüne göre ATA karnesi ses, ışık ve enstrüman gibi mesleki ekipmanı kapsıyor. Zorunlu değil; normal geçici ithalat beyanı da yapılabiliyor.',
          en: 'According to Norwegian Customs, an ATA carnet covers professional equipment such as sound, lighting and instruments. It is optional, since an ordinary temporary import declaration also works.',
        },
        source: {
          label: 'Tolletaten',
          url: 'https://www.toll.no/en/corporate/import/temporary-importation/simplification-by-means-of-an-ata-carnet',
        },
      },
    ],
    seo: {
      description: {
        de: 'Türkischer DJ für Oslo: Direktflug in der Saison, Mietanlage wegen Zoll. Mit Rathaustrauung für Paare aus dem Ausland, 30 Personen.',
        tr: 'Oslo Türk DJ: mevsimlik direkt uçuş, gümrük yüzünden kiralık sistem. Yurt dışından gelenlere 30 kişilik belediye nikâhı bilgisiyle.',
        en: 'Turkish DJ for Oslo: seasonal direct flight and hired sound because of customs. With City Hall weddings for couples from abroad, 30 people.',
      },
    },
    updatedAt: '2026-12-31',
  },
  {
    slug: 'bergen',
    name: { de: 'Bergen', tr: 'Bergen', en: 'Bergen' },
    country: 'no',
    capital: false,
    distanceKm: 1315,
    travel: 'flight',
    published: true,
    intro: {
      de: 'Ja, DJ Veys ist für Hochzeiten in Bergen buchbar, auch mit Kına am Vorabend. Kına-Lieder, Saz und die Tanzmusik für den großen Abend kommen von ihm. Bergen wählen Paare, die mit Fjordblick heiraten möchten und ihre Familie dorthin einladen. Halten Sie die Trauung klein und planen Sie das große Fest getrennt: Der städtische Trauraum ist eng.',
      tr: 'Evet, Bergen’deki düğünler için, bir gün önceki kına dahil, DJ Veys’i tutabilirsiniz. Kına türküleri, saz ve büyük gecenin oyun havaları ondan. Bergen’i, fiyort manzarasında evlenip ailesini oraya davet etmek isteyen çiftler seçiyor. Nikâhı küçük tutun, büyük eğlenceyi ayrı planlayın: belediyenin nikâh odası dar.',
      en: 'Yes, you can book DJ Veys for weddings in Bergen, including a Kına the evening before. He covers Kına songs, saz and the dance music for the main night. Bergen is chosen by couples who want to marry among the fjords and invite their families there. Keep the ceremony small and plan the big party separately, as the city’s wedding room is tight.',
    },
    route: {
      de: 'Einen Direktflug ab Stuttgart zeigt die Flugzielliste nicht, es wird also umgestiegen. Beschallung mietet man in Bergen. Wer Geräte über die norwegische Grenze bringt, muss sie beim Zoll zur vorübergehenden Einfuhr anmelden. Deutsche Stecker passen.',
      tr: 'Uçuş listesinde Stuttgart’tan direkt sefer yok, aktarmayla gidiliyor. Ses sistemi Bergen’de kiralanıyor. Norveç sınırından cihaz geçirilirse gümrüğe geçici ithalat olarak bildirilmesi gerekiyor. Alman fişleri uyuyor.',
      en: 'The destination list shows no direct flight from Stuttgart, so there is a change. The sound system is hired in Bergen. Any equipment taken into Norway has to be declared to customs as a temporary import. German plugs fit.',
    },
    faq: {
      q: {
        de: 'Die Location liegt am Fjord, außerhalb der Stadt. Geht das?',
        tr: 'Mekân şehir dışında, fiyort kıyısında. Olur mu?',
        en: 'Our venue is on a fjord outside the city. Is that possible?',
      },
      a: {
        de: 'Ja, wenn Mietanlage und Personen dorthin kommen. Fragen Sie nach der Zufahrt, dem Stromanschluss und dem letzten Boot oder Bus. Klären Sie auch, ob draußen Musik erlaubt ist. Regen gehört zum Plan, deshalb braucht es einen Raum innen.',
        tr: 'Kiralık sistem ve ekip oraya ulaşabiliyorsa evet. Araç yolunu, elektrik bağlantısını ve son tekne ya da otobüs saatini sorun. Açıkta müziğe izin var mı, öğrenin. Yağmuru hesaba katın; kapalı bir alan şart.',
        en: 'Yes, if the hired system and the people can get there. Ask about road access, power and the last boat or bus. Check whether music is allowed outdoors. Plan for rain, so you need an indoor room.',
      },
    },
    faq2: {
      q: {
        de: 'Lohnt sich ein DJ aus Deutschland für eine kleine Gesellschaft?',
        tr: 'Küçük bir davet için Almanya’dan DJ getirmeye değer mi?',
        en: 'Is a DJ from Germany worthwhile for a small party?',
      },
      a: {
        de: 'Das hängt davon ab, was Ihnen am Abend fehlt. Wenn jemand auf Türkisch und Deutsch moderieren, den Halay in Gang bringen und Saz spielen soll, spricht das dafür. Für reine Hintergrundmusik beim Essen ist ein Anbieter aus Bergen vernünftiger.',
        tr: 'Gecede neyin eksik olacağına bağlı. Türkçe ve Almanca sunacak, halayı yönetecek ve saz çalacak biri gerekiyorsa değer. Sadece yemekte fon müziği istiyorsanız Bergen’den biri daha mantıklı.',
        en: 'It depends on what the evening would lack. If you want someone to host in Turkish and German, lead Halay and play saz, it makes sense. For background music over dinner, a local provider is the sensible choice.',
      },
    },
    local: [
      {
        title: {
          de: 'Magistraten: 25 Personen im Raum',
          tr: 'Magistraten: odada 25 kişi',
          en: 'Magistraten: 25 people in the room',
        },
        text: {
          de: 'Bergen traut meist in der Magistraten, Rådstuplassen 5, freitags und an ausgewählten Samstagen von 12 bis 14.30 Uhr. Der Raum fasst insgesamt 25 Personen. Prüfen Sie die Samstagstermine zuerst.',
          tr: 'Bergen’de nikâhlar genellikle Rådstuplassen 5’teki Magistraten’de, cuma ve belirli cumartesiler 12.00–14.30 arasında. Oda toplam 25 kişilik. Önce cumartesi tarihlerine bakın.',
          en: 'Bergen usually marries couples at the Magistraten, Rådstuplassen 5, on Fridays and selected Saturdays from noon to 2.30 pm. The room holds 25 people in total. Check the Saturday dates first.',
        },
        source: {
          label: 'Bergen kommune',
          url: 'https://www.bergen.kommune.no/innbyggerhjelpen/demokrati-og-innbyggerrettigheter/markeringer/borgerlig-vielse/vielser-i-bergen-kommune',
        },
      },
      {
        title: {
          de: 'Gebühr ohne Wohnsitz in Bergen',
          tr: 'Bergen’de oturmayanlara ücret',
          en: 'Fee for non-residents',
        },
        text: {
          de: 'Wohnt keiner von beiden in Bergen, kostet die Trauung in der Magistraten 2.500 Kronen, mit Trauung an einem anderen Ort mehr. Vorher braucht es die gültige Prøvingsattest von Skatteetaten.',
          tr: 'İkiniz de Bergen’de oturmuyorsanız Magistraten’deki nikâh 2.500 kron; başka bir yerde kıyılırsa daha pahalı. Öncesinde Skatteetaten’dan geçerli prøvingsattest almak gerekiyor.',
          en: 'If neither partner lives in Bergen, a wedding at the Magistraten costs NOK 2,500, and more elsewhere. You first need a valid marriage licence, the prøvingsattest, from the Tax Administration.',
        },
        source: {
          label: 'Bergen kommune',
          url: 'https://www.bergen.kommune.no/innbyggerhjelpen/demokrati-og-innbyggerrettigheter/markeringer/borgerlig-vielse/vielser-i-bergen-kommune',
        },
      },
    ],
    seo: {
      description: {
        de: 'Türkisch heiraten am Fjord: DJ und Saz für Bergen, Anlage vor Ort gemietet. Mit Trauraum für 25 Personen, Gebühr und Zollhinweis.',
        tr: 'Fiyortlar arasında Türk düğünü: Bergen için DJ ve saz, sistem yerinde kiralanır. 25 kişilik nikâh odası, ücret ve gümrük bilgisi.',
        en: 'A Turkish wedding by the fjords: DJ and saz for Bergen, sound hired locally. With the 25-person wedding room, fee and customs note.',
      },
    },
    updatedAt: '2026-12-31',
  },
];

const MIN_INTRO = 160;
const MIN_ROUTE = 120;
const MIN_FAQ_ANSWER = 100;

/**
 * Eine Stadt erscheint nur, wenn ihre Texte in allen drei Sprachen die
 * Mindestlänge haben. Wie `hasCityProse()`: lieber keine Seite als eine
 * dünne — Doorway-Pages sind genau der Fall, den diese Schwelle verhindert.
 */
export function hasDestinationProse(city: DestinationCity): boolean {
  return DESTINATION_LOCALES.every(
    (locale) =>
      city.intro[locale].trim().length >= MIN_INTRO &&
      city.route[locale].trim().length >= MIN_ROUTE &&
      city.faq.q[locale].trim().length > 0 &&
      city.faq.a[locale].trim().length >= MIN_FAQ_ANSWER,
  );
}

export function getDestinationCities(): DestinationCity[] {
  return destinationCities.filter((city) => city.published && hasDestinationProse(city));
}

export function getDestinationCity(slug: string): DestinationCity | undefined {
  return getDestinationCities().find((city) => city.slug === slug);
}

export function getDestinationCitiesByCountry(country: CountryKey): DestinationCity[] {
  return getDestinationCities().filter((city) => city.country === country);
}

/** Städte für die Länderseite `/hochzeits-dj-europa/[land]` (über deren Region-Slug). */
export function getDestinationCitiesByRegionSlug(regionSlug: string): DestinationCity[] {
  const key = (Object.keys(destinationCountries) as CountryKey[]).find(
    (k) => destinationCountries[k].regionSlug === regionSlug,
  );
  return key ? getDestinationCitiesByCountry(key) : [];
}

/**
 * Die Stadtseite für einen Namen aus `site.germanyCities` bzw. eine Stadt der
 * Auslandsliste. Der Name wird gegen die deutsche Schreibweise geprüft.
 */
export function findDestinationCityByName(name: string): DestinationCity | undefined {
  return getDestinationCities().find((city) => city.name.de.toLocaleLowerCase('de-DE') === name.toLocaleLowerCase('de-DE'));
}

/** Name einer Stadt aus `site.germanyCities` in der Seitensprache, soweit er hier steht („Münih", „Cologne"). */
export function localizedCityName(name: string, locale: Locale): string {
  return isDestinationLocale(locale) ? (findDestinationCityByName(name)?.name[locale] ?? name) : name;
}

/**
 * Ländername in jeder der acht Seitensprachen. `site.europeCountries` ist eine
 * deutsche Liste; ohne diese Auflösung stand auf der arabischen Startseite
 * „Österreich".
 */
export function localizedCountryName(germanName: string, locale: Locale): string {
  const key = (Object.keys(destinationCountries) as CountryKey[]).find((k) => destinationCountries[k].name.de === germanName);
  if (!key) return germanName;
  return new Intl.DisplayNames([localeTags[locale]], { type: 'region' }).of(key.toUpperCase()) ?? germanName;
}

/** Nachbarn für die Querverlinkung: dasselbe Land zuerst, dann die nächstgelegenen. */
export function getRelatedDestinationCities(city: DestinationCity, limit = 3): DestinationCity[] {
  const others = getDestinationCities().filter((other) => other.slug !== city.slug);
  const sameCountry = others.filter((other) => other.country === city.country);
  const rest = others
    .filter((other) => other.country !== city.country && (city.country === 'de') === (other.country === 'de'))
    .sort((a, b) => Math.abs(a.distanceKm - city.distanceKm) - Math.abs(b.distanceKm - city.distanceKm));
  return [...sameCountry, ...rest].slice(0, limit);
}
