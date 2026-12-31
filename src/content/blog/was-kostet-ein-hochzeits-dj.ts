import type { BlogPost } from './types';

/**
 * Primary keyword (DE): "was kostet ein hochzeits-dj" / "hochzeits-dj kosten baden-württemberg".
 * Deliberately informational/market-overview, NOT transactional — `/pakete` (meta key
 * `packages`) already owns the transactional "hochzeits-dj preise stuttgart" keyword
 * per docs/SEO-KEYWORD-MAP.md. This post explains the market and cost drivers in general
 * terms and points to `/pakete` + `/anfrage` for DJ Veys's own (request-based) figures —
 * see docs/BLOG-PLAN.md "cannibalization notes" for why this split is intentional.
 *
 * Every € figure in this post comes from the pages listed in `sources` below (each
 * opened and compared on 2026-12-31), plus one DJ agency for Turkish weddings that the
 * text describes without naming, because it is a competitor:
 * https://www.firstclass-dj.de/dj-buchen-fuer-tuerkische-hochzeit/
 * None of it is presented as DJ Veys's own pricing — `.claude/BRAND-FACTS.md` and
 * `packages.ts` both mandate "Preis auf Anfrage" until the client supplies real
 * figures. Recheck the sources before changing a number.
 */
export const wasKostetDe = `
Alle Beträge auf dieser Seite sind Marktwerte aus öffentlich zugänglichen Quellen, gelesen im
Dezember 2026. Für Hochzeiten im Jahr 2027 sind sie eine Orientierung, es sind aber nicht die Preise
von DJ Veys. Seinen Preis nennt er im schriftlichen Angebot, weil er vom Ablauf, von der Gästezahl
und vom Ort abhängt.

## Was kostet ein Hochzeits-DJ für acht Stunden?

Für acht Stunden mit eigener Anlage und Licht liegen die meisten veröffentlichten Preise zwischen
1.000 und 2.000 Euro. Kurze Einsätze bis vier Stunden ohne eigene Technik beginnen bei rund 500
Euro. Angebote mit großer Lichtshow beginnen bei rund 2.000 Euro.

| Quelle | Leistung | Preis |
|---|---|---|
| Herzblatt Journal, 15 Preislisten, Oktober 2026 | mindestens 8 Stunden mit Ton und Licht, rund 70 Gäste | 799 bis 2.648 Euro, die mittlere Hälfte 1.025 bis 1.750 Euro |
| Herzblatt Journal, dieselben Listen | mindestens 6 Stunden mit Ton und Licht, rund 70 Gäste | 749 bis 2.499 Euro, die mittlere Hälfte 930 bis 1.600 Euro |
| Bridebook, gelesen im Dezember 2026 | erfahrener Hochzeits-DJ bis 8 Stunden, mit Ton und Licht | rund 1.000 bis 1.500 Euro |
| party-music.info, September 2026 | rund 5 Stunden mit Technik, 60 bis 150 Gäste | 800 bis 1.500 Euro |
| Seite einer DJ-Agentur, Dezember 2026 | türkische oder deutsch-türkische Hochzeit, 5 bis 8 Stunden | rund 1.500 bis 2.000 Euro |

Die Stichprobe mit den 15 Preislisten ist klein, und wer Preise offen ins Netz stellt, muss nicht
typisch sein. Für Baden-Württemberg allein gibt es keine belastbare Zahl. Unter den 15 lagen die
vier Anbieter aus Hessen, Bayern und Baden-Württemberg für acht Stunden bei 1.850 Euro oder mehr.
Eine Gegenprobe derselben Redaktion mit 24 Listen enthielt aber auch ein Münchner Team und eine
Agentur aus Baden-Württemberg mit 1.250 und 1.400 Euro. party-music.info setzt für Stuttgart 15 bis
25 Prozent mehr an.

## Wovon hängt der Preis ab?

| Punkt | Was sich dadurch ändert |
|---|---|
| Spielzeit | Vom Sektempfang bis drei Uhr nachts sind es schnell zehn Stunden. |
| Gästezahl | Mehr Gäste brauchen mehr Lautsprecher, in großen Sälen auch einen zweiten Standort. |
| Technik | Funkmikrofone, Bodenstrahler, bewegliches Licht und Ton im Nebenraum brauchen Material und Aufbauzeit. |
| Zusätze | Moderation in zwei Sprachen, Live-Musik oder eine Trauung im Freien brauchen mehr Vorbereitung. |

Dazu kommt die Anfahrt. Je nach Anbieter sind 20 bis 100 Kilometer enthalten. Danach kostet der
Kilometer meist 0,40 bis 0,90 Euro.

## Was kommt oft noch dazu?

- **Verlängerung:** 60 bis 150 Euro je Stunde. Der mittlere Wert aus zwölf Preislisten liegt bei 100
  Euro.
- **Ton und Mikrofon für Trauung oder Sektempfang:** 120 bis 350 Euro, wenn dafür eine eigene Anlage
  nötig ist.
- **Mehr Licht, Nebel oder ein zweiter Raum:** 150 bis 600 Euro.
- **Übernachtung bei langen Strecken:** Zwei der ausgewerteten Anbieter berechnen pauschal 100 und
  110 Euro.
- **Essen:** Der DJ ist mit Aufbau oft länger als zehn Stunden vor Ort. Melden Sie ihn beim Caterer
  mit an.

## Rechenbeispiel: 40 Gäste und 180 Gäste

Bei 40 Gästen, sechs Stunden und einem Raum reicht eine Anlage mit Grundlicht. Dafür nennen die
Preislisten meist 930 bis 1.600 Euro.

Bei 180 Gästen, zehn Stunden, Sektempfang und langer Tanzfläche rechnen Sie mit denselben
Marktwerten so:

| Posten | Marktwert |
|---|---|
| 8 Stunden mit Ton und Licht | 1.025 bis 1.750 Euro |
| 2 Stunden Verlängerung | rund 200 Euro |
| Ton und Mikrofon für den Sektempfang | 120 bis 350 Euro |
| Zusätzliches Licht | 150 bis 600 Euro |
| **Summe** | **rund 1.500 bis 2.900 Euro** |

Die Preise aus den 15 Listen gelten für rund 70 Gäste. Für 180 Gäste braucht der DJ eine größere
Anlage, deshalb ist die obere Hälfte dieser Spanne wahrscheinlicher.

## Was steckt in den Paketen von DJ Veys?

| Paket | Spielzeit | Gäste | Umfang |
|---|---|---|---|
| Essential | bis 6 Stunden | bis 80 | Tonanlage, Grundlicht, Funkmikrofon, Planungsgespräch |
| Signature | bis 10 Stunden | bis 150 | dazu Musik zu Trauung und Sektempfang, Bodenstrahler, zweites Lautsprecher-Set |
| Prestige | ohne feste Grenze | ab 150 | dazu bewegliches Licht, Bühnennebel, Techniker vor Ort, Besichtigung der Location |

Auf- und Abbau, Ersatztechnik und die Anfahrt bis 50 Kilometer um Stuttgart gehören zu jedem Paket.

## Wie vergleiche ich zwei Angebote?

Vergleichen Sie zuerst den Umfang, dann die Summe. Diese Fragen können Sie kopieren und jedem
Anbieter schicken:

1. Wie viele Stunden sind enthalten, und zählt der Aufbau mit?
2. Was kostet jede weitere Stunde, und wie lange können Sie bleiben?
3. Sind Anfahrt und Übernachtung enthalten?
4. Reicht Ihre Anlage für unsere Gästezahl und unseren Saal?
5. Sind Moderation und Funkmikrofone dabei?
6. Wer legt am Abend auf, und wer kommt bei Krankheit?
7. Ist das der Endpreis, und steht alles im Vertrag?

Die letzte Frage lohnt sich, weil manche Anbieter Nettopreise nennen.

## Ist ein günstiger DJ ein Risiko?

Ein niedriger Preis ist noch kein Warnzeichen. Vier Stunden in einem Saal mit fest eingebauter
Anlage dürfen weniger kosten als eine ganze Nacht mit mitgebrachter Technik. Ein Warnzeichen ist,
wenn es keinen schriftlichen Vertrag gibt, wenn kein Ersatzgerät dabei ist oder wenn offen bleibt,
wer am Abend auflegt. Das gilt auch bei teuren Angeboten.

## Warum nennen manche Anbieter erst nach dem Gespräch einen Preis?

Einige DJs veröffentlichen Paketpreise, andere rechnen nach einem Gespräch. Beides ist üblich. Bei
einer Feier mit Kına am Vorabend, Gelin Alma und zwei Sprachen am Mikrofon steht der Aufwand erst
fest, wenn der Ablauf bekannt ist.

## So bekommen Sie Ihren Preis

Schreiben Sie Datum, Ort, Location und ungefähre Gästezahl. Innerhalb von 24 Stunden wissen Sie, ob
der Termin frei ist. Nach dem Planungsgespräch per Video oder Telefon bekommen Sie das Angebot
schriftlich, mit jedem Posten einzeln.

## Häufige Fragen

### Was kostet ein DJ für eine türkische Hochzeit?

Eine DJ-Agentur nennt auf ihrer Seite zu türkischen Hochzeiten rund 1.500 bis 2.000 Euro für fünf
bis acht Stunden. Mit 300 Gästen, Live-Musik oder Kına am Vorabend steigen Aufwand und Preis.

### Was kostet eine Stunde DJ?

Eine Verlängerungsstunde kostet 60 bis 150 Euro. Den Paketpreis können Sie nicht durch die Stunden
teilen, denn Vorbereitung, Fahrt und Aufbau fallen nur einmal an.

### Ist es im Winter oder unter der Woche günstiger?

Bei manchen Anbietern ja. Ein DJ aus Hannover verlangt von November bis April 200 Euro weniger und
zieht unter der Woche 50 Euro ab. Ein DJ aus dem Berliner Umland gibt montags bis donnerstags 10
Prozent Rabatt. Beide stehen in der Auswertung des Herzblatt Journals.
`.trim();

export const wasKostetTr = `
Bu sayfadaki bütün tutarlar, herkese açık kaynaklardan Aralık 2026’da okuduğumuz piyasa
değerleridir. 2027 düğünleri için yol gösterir, ama DJ Veys’in fiyatları değildir. O kendi fiyatını
yazılı teklifte verir, çünkü fiyat akışa, misafir sayısına ve yere göre değişir.

## Düğünde DJ sekiz saat için ne kadar?

Kendi ses sistemi ve ışığıyla sekiz saat için yayımlanan fiyatların çoğu 1.000 ile 2.000 €
arasındadır. Kendi ekipmanı olmadan dört saate kadar süren kısa işler yaklaşık 500 €’dan başlar.
Büyük ışık gösterisi içeren teklifler yaklaşık 2.000 €’dan başlar.

| Kaynak | Hizmet | Fiyat |
|---|---|---|
| Herzblatt Journal, 15 fiyat listesi, Ekim 2026 | en az 8 saat, ses ve ışık dahil, yaklaşık 70 misafir | 799–2.648 €, ortadaki yarı 1.025–1.750 € |
| Herzblatt Journal, aynı listeler | en az 6 saat, ses ve ışık dahil, yaklaşık 70 misafir | 749–2.499 €, ortadaki yarı 930–1.600 € |
| Bridebook, Aralık 2026’da okundu | deneyimli düğün DJ’i, 8 saate kadar, ses ve ışık dahil | yaklaşık 1.000–1.500 € |
| party-music.info, Eylül 2026 | yaklaşık 5 saat, ekipman dahil, 60–150 misafir | 800–1.500 € |
| Bir DJ ajansının sayfası, Aralık 2026 | Türk veya Alman-Türk düğünü, 5–8 saat | yaklaşık 1.500–2.000 € |

15 fiyat listesinden oluşan örneklem küçüktür. Fiyatını internette açıkça yayımlayanlar da herkesi
temsil etmeyebilir. Yalnızca Baden-Württemberg için güvenilir bir rakam yok. Bu 15 firma içinde
Hessen, Bavyera ve Baden-Württemberg’den olan dördü sekiz saat için 1.850 € veya daha fazlasını
istiyordu. Aynı yayının 24 listeyle yaptığı kontrolde ise Münih’ten bir ekip ve
Baden-Württemberg’den bir ajans 1.250 ve 1.400 € ile daha uygundu. party-music.info, Stuttgart için
yüzde 15 ile 25 daha fazlasını öngörüyor.

## Düğün DJ fiyatını ne belirler?

| Kalem | Neyi değiştirir |
|---|---|
| Çalma süresi | Kokteylden (Sektempfang) gece üçe kadar süre kolayca on saati bulur. |
| Misafir sayısı | Daha çok misafir daha çok hoparlör ister, büyük salonlarda ikinci bir ses noktası da gerekir. |
| Ekipman | Telsiz mikrofon, yer spotları, hareketli ışık ve yan odaya ses için malzeme ve kurulum süresi gerekir. |
| Ek hizmetler | İki dilde sunuculuk, canlı müzik veya açık havada nikâh töreni daha fazla hazırlık ister. |

Buna yol masrafı eklenir. Firmaya göre 20 ile 100 kilometre fiyata dahildir. Sonrası için kilometre
başına çoğunlukla 0,40–0,90 € alınır.

## Fiyata sıkça neler eklenir?

- **Ek saat:** saat başına 60–150 €. On iki fiyat listesinin ortanca değeri 100 €’dur.
- **Nikâh töreni veya kokteyl için ses ve mikrofon:** bunun için ayrı bir ses sistemi gerekiyorsa
  120–350 €.
- **Daha fazla ışık, sis veya ikinci bir salon:** 150–600 €.
- **Uzak mesafede konaklama:** incelenen firmalardan ikisi sabit 100 ve 110 € alıyor.
- **Yemek:** DJ kurulumla birlikte çoğu zaman on saatten uzun süre oradadır. Onu da yemek firmasına
  (Caterer) bildirin.

## Örnek hesap: 40 misafir ve 180 misafir

40 misafir, altı saat ve tek salon için temel ışıklı bir ses sistemi yeter. Fiyat listeleri bunun
için çoğunlukla 930–1.600 € gösteriyor.

180 misafir, on saat, kokteyl ve uzun süre dolu bir dans pisti için aynı piyasa değerleriyle hesap
şöyle çıkar:

| Kalem | Piyasa değeri |
|---|---|
| 8 saat, ses ve ışık dahil | 1.025–1.750 € |
| 2 ek saat | yaklaşık 200 € |
| Kokteyl için ses ve mikrofon | 120–350 € |
| Ek ışık | 150–600 € |
| **Toplam** | **yaklaşık 1.500–2.900 €** |

15 listedeki fiyatlar yaklaşık 70 misafir içindir. 180 misafirde DJ’in daha büyük bir ses sistemi
gerekir. Bu yüzden aralığın üst yarısı daha olasıdır.

## DJ Veys paketlerinde neler var?

| Paket | Çalma süresi | Misafir | Kapsam |
|---|---|---|---|
| Essential | 6 saate kadar | 80 kişiye kadar | ses sistemi, temel ışık, telsiz mikrofon, planlama görüşmesi |
| Signature | 10 saate kadar | 150 kişiye kadar | ek olarak nikâh töreni ve kokteyl müziği, yer spotları, ikinci hoparlör takımı |
| Prestige | sabit sınır yok | 150 kişiden itibaren | ek olarak hareketli ışık, sis efekti, salonda teknisyen, salon keşfi |

Kurulum ve toplama, yedek ekipman ve Stuttgart çevresinde 50 kilometreye kadar ulaşım her pakete
dahildir.

## İki teklif nasıl karşılaştırılır?

Önce kapsamı, sonra toplam tutarı karşılaştırın. Aşağıdaki soruları kopyalayıp her firmaya
gönderebilirsiniz:

1. Kaç saat dahil ve kurulum bu süreye sayılıyor mu?
2. Her ek saat ne kadar ve en geç kaça kadar kalabiliyorsunuz?
3. Ulaşım ve konaklama dahil mi?
4. Ses sisteminiz misafir sayımıza ve salonumuza yeter mi?
5. Sunuculuk ve telsiz mikrofonlar dahil mi?
6. O akşam kim çalacak ve hastalık durumunda yerine kim gelecek?
7. Bu son fiyat mı ve her şey sözleşmede yazıyor mu?

Son soruyu sormaya değer, çünkü bazı firmalar KDV hariç (net) fiyat söylüyor.

## Uygun fiyatlı DJ riskli mi?

Düşük fiyat tek başına bir uyarı işareti değildir. Sabit ses sistemi olan bir salonda dört saat,
kendi ekipmanıyla bütün bir geceden daha ucuz olabilir. Yazılı sözleşme yoksa, yedek cihaz
getirilmiyorsa veya akşam kimin çalacağı belli değilse dikkat edin. Bu, pahalı teklifler için de
geçerlidir.

## Neden bazı DJ’ler fiyatı ancak görüşmeden sonra söylüyor?

Bazı DJ’ler paket fiyatlarını yayımlar, bazıları görüşmeden sonra hesaplar. İkisi de olağandır. Bir
gün önce kına, düğün günü gelin alma ve mikrofonda iki dil varsa iş yükü ancak akış belli olunca
netleşir.

## Kendi fiyatınızı nasıl öğrenirsiniz?

Tarihi, şehri, düğün salonunu ve yaklaşık misafir sayısını yazın. Tarihin boş olup olmadığını 24
saat içinde öğrenirsiniz. Görüntülü veya telefonla yapılan planlama görüşmesinden sonra her kalemin
ayrı yazıldığı teklifi alırsınız.

## Sık sorulanlar

### Türk düğünü için DJ ne kadar?

Bir DJ ajansı, Türk düğünleriyle ilgili sayfasında beş ile sekiz saat için yaklaşık 1.500–2.000 €
veriyor. 300 misafir, canlı müzik veya bir gün önce kına olduğunda iş yükü ve fiyat artar.

### Bir DJ’in saati ne kadar?

Uzatmada her ek saat 60–150 € tutar. Paket fiyatını saat sayısına bölemezsiniz, çünkü hazırlık, yol
ve kurulum yalnızca bir kez yapılır.

### Kışın veya hafta içinde daha ucuz mu?

Bazı firmalarda evet. Hannover’den bir DJ, Kasım–Nisan arasında 200 € daha az alıyor ve hafta içi 50
€ indirim yapıyor. Berlin çevresinden bir DJ, pazartesiden perşembeye yüzde 10 indirim yapıyor.
İkisi de Herzblatt Journal’ın incelemesinde geçiyor.
`.trim();

export const wasKostetEn = `
All amounts on this page are market figures for Germany from publicly available sources, read in
December 2026. They are a guide for weddings in 2027, not DJ Veys’s prices. He states his price in a
written quote, because it depends on the running order, the number of guests and the location.

## How much is a wedding DJ for eight hours?

For eight hours with their own sound system and lights, most published prices lie between €1,000 and
€2,000. Short bookings of up to four hours without their own equipment start at around €500. Offers
with a large light show start at around €2,000.

| Source | Service | Price |
|---|---|---|
| Herzblatt Journal, 15 price lists, October 2026 | at least 8 hours with sound and lighting, around 70 guests | €799 to €2,648, the middle half €1,025 to €1,750 |
| Herzblatt Journal, the same lists | at least 6 hours with sound and lighting, around 70 guests | €749 to €2,499, the middle half €930 to €1,600 |
| Bridebook, read in December 2026 | experienced wedding DJ, up to 8 hours, with sound and lighting | around €1,000 to €1,500 |
| party-music.info, September 2026 | around 5 hours with equipment, 60 to 150 guests | €800 to €1,500 |
| Page of a DJ agency, December 2026 | Turkish or German-Turkish wedding, 5 to 8 hours | around €1,500 to €2,000 |

The sample of 15 price lists is small, and DJs who publish prices openly may not be typical. There
is no reliable figure for Baden-Württemberg alone. Among the 15, the four from Hesse, Bavaria and
Baden-Württemberg charged €1,850 or more for eight hours. A cross-check by the same editors with 24
lists, however, also included a Munich team and an agency from Baden-Württemberg at €1,250 and
€1,400. party-music.info puts Stuttgart 15 to 25 per cent higher.

## What does the price depend on?

| Factor | What it changes |
|---|---|
| Playing time | From the drinks reception to three in the morning quickly adds up to ten hours. |
| Guest numbers | More guests need more speakers, and large halls a second speaker position too. |
| Equipment | Wireless microphones, floor lights, moving lights and sound in a side room take kit and set-up time. |
| Additions | Hosting in two languages, live music or an outdoor ceremony need more preparation. |

Travel comes on top. Depending on the provider, 20 to 100 kilometres are included. After that, a
kilometre mostly costs €0.40 to €0.90.

## What is often added to the bill?

- **Extra time:** €60 to €150 per hour. The median of twelve price lists is €100.
- **Sound and microphone for the ceremony or drinks reception:** €120 to €350, if a separate system
  is needed.
- **More lighting, haze or a second room:** €150 to €600.
- **Overnight stay for long distances:** two of the providers in the sample charge a flat €100 and
  €110.
- **Food:** with setting up, the DJ is often on site for more than ten hours. Include them in your
  numbers for the caterer.

## Worked example: 40 guests and 180 guests

For 40 guests, six hours and one room, a sound system with basic lighting is enough. The price lists
mostly put this at €930 to €1,600.

For 180 guests, ten hours, a drinks reception and a long stretch of dancing, the same market figures
add up like this:

| Item | Market figure |
|---|---|
| 8 hours with sound and lighting | €1,025 to €1,750 |
| 2 extra hours | around €200 |
| Sound and microphone for the drinks reception | €120 to €350 |
| Additional lighting | €150 to €600 |
| **Total** | **around €1,500 to €2,900** |

The prices in the 15 lists are for around 70 guests. For 180 guests the DJ needs a bigger system, so
the upper half of this range is more likely.

## What is in DJ Veys’s packages?

| Package | Playing time | Guests | Included |
|---|---|---|---|
| Essential | up to 6 hours | up to 80 | sound system, basic lighting, wireless microphone, planning call |
| Signature | up to 10 hours | up to 150 | plus music for ceremony and drinks reception, floor lights, second speaker set |
| Prestige | no fixed limit | 150 and more | plus moving lights, stage haze, technician on site, visit to the venue |

Every package includes setting up and taking down, spare equipment and travel within 50 kilometres
of Stuttgart.

## How do I compare two quotes?

Compare what is included first, then the total. You can copy these questions and send them to every
provider:

1. How many hours are included, and does setting up count towards them?
2. What does each extra hour cost, and how late can you stay?
3. Are travel and accommodation included?
4. Is your sound system big enough for our guest numbers and our hall?
5. Are hosting and wireless microphones included?
6. Who will be playing on the night, and who comes in case of illness?
7. Is this the final price, and is everything in the contract?

The last question is worth asking, because some providers quote prices before tax.

## Is a cheap DJ a risk?

A low price alone is no warning sign. Four hours in a hall with a built-in sound system may well
cost less than a whole night with equipment brought in. It is a warning sign if there is no written
contract, no spare equipment, or no clear answer on who will play that evening. The same applies to
expensive quotes.

## Why do some DJs only name a price after talking to you?

Some DJs publish package prices, others work out the figure after a conversation. Both are common.
Take a wedding with a henna night the evening before, the gelin alma (fetching the bride) and two
languages on the microphone. There, the workload is only clear once the running order is known.

## How to get your price

Send your date, town, venue and approximate guest numbers. Within 24 hours you will know whether the
date is free. After the planning call by video or phone, you receive the quote in writing, with
every item listed separately.

## Frequently asked questions

### What does a DJ for a Turkish wedding cost?

On its page about Turkish weddings, one DJ agency gives around €1,500 to €2,000 for five to eight
hours. With 300 guests, live music or a henna night the evening before, the workload and the price
go up.

### What does a DJ cost per hour?

An extra hour costs €60 to €150. You cannot divide the package price by the hours, because
preparation, travel and setting up happen only once.

### Is it cheaper in winter or on a weekday?

With some providers, yes. A DJ from Hanover charges €200 less from November to April and takes €50
off on weekdays. A DJ from the Berlin area gives 10 per cent off from Monday to Thursday. Both are
in the Herzblatt Journal sample.
`.trim();

export const wasKostetNl = `
Alle bedragen op deze pagina zijn marktprijzen voor Duitsland uit openbare bronnen, gelezen in
december 2026. Ze geven richting voor bruiloften in 2027, maar het zijn niet de prijzen van DJ Veys.
Zijn prijs noemt hij in een schriftelijke offerte, omdat die afhangt van het programma, het aantal
gasten en de plaats.

## Wat kost een bruiloft-dj voor acht uur?

Voor acht uur met eigen installatie en licht liggen de meeste gepubliceerde prijzen tussen 1.000 en
2.000 euro. Korte boekingen tot vier uur zonder eigen apparatuur beginnen bij ongeveer 500 euro.
Aanbiedingen met een grote lichtshow beginnen bij ongeveer 2.000 euro.

| Bron | Wat u krijgt | Prijs |
|---|---|---|
| Herzblatt Journal, 15 prijslijsten, oktober 2026 | minstens 8 uur met geluid en licht, ongeveer 70 gasten | 799 tot 2.648 euro, de middelste helft 1.025 tot 1.750 euro |
| Herzblatt Journal, dezelfde lijsten | minstens 6 uur met geluid en licht, ongeveer 70 gasten | 749 tot 2.499 euro, de middelste helft 930 tot 1.600 euro |
| Bridebook, gelezen in december 2026 | ervaren bruiloft-dj tot 8 uur, met geluid en licht | ongeveer 1.000 tot 1.500 euro |
| party-music.info, september 2026 | ongeveer 5 uur met apparatuur, 60 tot 150 gasten | 800 tot 1.500 euro |
| Pagina van een dj-bureau, december 2026 | Turkse of Duits-Turkse bruiloft, 5 tot 8 uur | ongeveer 1.500 tot 2.000 euro |

De steekproef van 15 prijslijsten is klein, en wie prijzen openlijk online zet, hoeft niet
representatief te zijn. Voor Baden-Württemberg alleen bestaat er geen betrouwbaar cijfer. Van deze
15 vroegen de vier uit Hessen, Beieren en Baden-Württemberg 1.850 euro of meer voor acht uur. In een
controle van dezelfde redactie met 24 lijsten zaten echter ook een team uit München en een bureau
uit Baden-Württemberg met 1.250 en 1.400 euro. party-music.info rekent voor Stuttgart 15 tot 25
procent meer.

## Waar hangt de prijs van af?

| Punt | Wat erdoor verandert |
|---|---|
| Speelduur | Van de receptie tot drie uur ’s nachts is al snel tien uur. |
| Aantal gasten | Meer gasten vragen meer luidsprekers, in grote zalen ook een tweede opstelpunt. |
| Techniek | Draadloze microfoons, vloerspots, bewegend licht en geluid in een zijruimte vragen materiaal en opbouwtijd. |
| Extra’s | Presentatie in twee talen, live muziek of een huwelijksceremonie buiten vragen meer voorbereiding. |

Daar komt de reis bij. Afhankelijk van de aanbieder zijn 20 tot 100 kilometer inbegrepen. Daarna
kost een kilometer meestal 0,40 tot 0,90 euro.

## Wat komt er vaak nog bij?

- **Verlenging:** 60 tot 150 euro per uur. De mediaan van twaalf prijslijsten is 100 euro.
- **Geluid en microfoon voor ceremonie of receptie:** 120 tot 350 euro, als daarvoor een aparte
  installatie nodig is.
- **Meer licht, rook of een tweede ruimte:** 150 tot 600 euro.
- **Overnachting bij grote afstanden:** twee van de onderzochte aanbieders rekenen een vast bedrag
  van 100 en 110 euro.
- **Eten:** met de opbouw is de dj vaak langer dan tien uur ter plaatse. Meld hem ook aan bij de
  cateraar.

## Rekenvoorbeeld: 40 gasten en 180 gasten

Bij 40 gasten, zes uur en één ruimte is een installatie met basisverlichting genoeg. De prijslijsten
noemen daarvoor meestal 930 tot 1.600 euro.

Bij 180 gasten, tien uur, een receptie en lang dansen rekent u met dezelfde marktprijzen zo:

| Post | Marktprijs |
|---|---|
| 8 uur met geluid en licht | 1.025 tot 1.750 euro |
| 2 uur verlenging | ongeveer 200 euro |
| Geluid en microfoon voor de receptie | 120 tot 350 euro |
| Extra licht | 150 tot 600 euro |
| **Totaal** | **ongeveer 1.500 tot 2.900 euro** |

De prijzen in de 15 lijsten gelden voor ongeveer 70 gasten. Voor 180 gasten heeft de dj een grotere
installatie nodig. Daarom is de bovenste helft van deze marge waarschijnlijker.

## Wat zit er in de pakketten van DJ Veys?

| Pakket | Speelduur | Gasten | Inhoud |
|---|---|---|---|
| Essential | tot 6 uur | tot 80 | geluidsinstallatie, basisverlichting, draadloze microfoon, planningsgesprek |
| Signature | tot 10 uur | tot 150 | daarbij muziek bij ceremonie en receptie, vloerspots, tweede luidsprekerset |
| Prestige | geen vaste grens | vanaf 150 | daarbij bewegend licht, rookeffecten, technicus ter plaatse, bezichtiging van de locatie |

Op- en afbouw, reserveapparatuur en de reis tot 50 kilometer rond Stuttgart horen bij elk pakket.

## Hoe vergelijkt u twee offertes?

Vergelijk eerst wat erin zit en dan het totaal. Deze vragen kunt u kopiëren en naar elke aanbieder
sturen:

1. Hoeveel uur is inbegrepen, en telt de opbouw mee?
2. Wat kost elk extra uur, en tot hoe laat kunt u blijven?
3. Zijn reiskosten en overnachting inbegrepen?
4. Is uw installatie groot genoeg voor ons aantal gasten en onze zaal?
5. Zijn presentatie en draadloze microfoons inbegrepen?
6. Wie draait er op de avond zelf, en wie komt er bij ziekte?
7. Is dit de eindprijs, en staat alles in het contract?

De laatste vraag loont, omdat sommige aanbieders prijzen exclusief btw noemen.

## Is een goedkope dj een risico?

Een lage prijs is op zich geen waarschuwing. Vier uur in een zaal met een vaste geluidsinstallatie
mag minder kosten dan een hele nacht met meegebrachte apparatuur. Let wel op als er geen
schriftelijk contract is, als er geen reserveapparatuur meekomt of als open blijft wie er die avond
draait. Dat geldt ook bij dure offertes.

## Waarom noemen sommige dj’s pas na een gesprek een prijs?

Sommige dj’s publiceren pakketprijzen, andere rekenen na een gesprek. Beide is gebruikelijk. Neem
een bruiloft met een henna-avond (kına) de dag ervoor, het ophalen van de bruid (gelin alma) en twee
talen aan de microfoon. Daar staat het werk pas vast als het programma bekend is.

## Zo krijgt u uw prijs

Stuur uw datum, plaats, locatie en het geschatte aantal gasten. Binnen 24 uur weet u of de datum
vrij is. Na het planningsgesprek via video of telefoon krijgt u de offerte op papier, met elke post
apart.

## Veelgestelde vragen

### Wat kost een dj voor een Turkse bruiloft?

Een dj-bureau noemt op zijn pagina over Turkse bruiloften ongeveer 1.500 tot 2.000 euro voor vijf
tot acht uur. Met 300 gasten, live muziek of een henna-avond de dag ervoor nemen het werk en de
prijs toe.

### Wat kost een dj per uur?

Een extra uur kost 60 tot 150 euro. U kunt de pakketprijs niet door het aantal uren delen, want
voorbereiding, reis en opbouw gebeuren maar één keer.

### Is het in de winter of doordeweeks goedkoper?

Bij sommige aanbieders wel. Een dj uit Hannover rekent van november tot en met april 200 euro minder
en geeft doordeweeks 50 euro korting. Een dj uit de omgeving van Berlijn geeft van maandag tot en
met donderdag 10 procent korting. Beide staan in het onderzoek van Herzblatt Journal.
`.trim();

export const wasKostetFr = `
Tous les montants de cette page sont des prix du marché en Allemagne, tirés de sources publiques
consultées en décembre 2026. Ils donnent un ordre de grandeur pour les mariages de 2027, mais ce ne
sont pas les tarifs de DJ Veys. Il indique son prix dans un devis écrit, car celui-ci dépend du
déroulement, du nombre d’invités et du lieu.

## Combien coûte un DJ de mariage pour huit heures ?

Pour huit heures avec sono et lumières comprises, la plupart des prix publiés se situent entre 1 000
et 2 000 €. Les prestations courtes, jusqu’à quatre heures et sans matériel propre, commencent vers
500 €. Les offres avec un grand jeu de lumières commencent vers 2 000 €.

| Source | Prestation | Prix |
|---|---|---|
| Herzblatt Journal, 15 grilles tarifaires, octobre 2026 | au moins 8 heures, son et lumière compris, environ 70 invités | 799 à 2 648 €, la moitié centrale 1 025 à 1 750 € |
| Herzblatt Journal, mêmes grilles | au moins 6 heures, son et lumière compris, environ 70 invités | 749 à 2 499 €, la moitié centrale 930 à 1 600 € |
| Bridebook, consulté en décembre 2026 | DJ de mariage expérimenté, jusqu’à 8 heures, son et lumière compris | environ 1 000 à 1 500 € |
| party-music.info, septembre 2026 | environ 5 heures avec matériel, 60 à 150 invités | 800 à 1 500 € |
| Page d’une agence de DJ, décembre 2026 | mariage turc ou germano-turc, 5 à 8 heures | environ 1 500 à 2 000 € |

L’échantillon de 15 grilles tarifaires est petit, et les DJ qui publient leurs prix ne sont pas
forcément représentatifs. Il n’existe pas de chiffre fiable pour le seul Bade-Wurtemberg. Parmi ces
15 prestataires, les quatre de Hesse, de Bavière et du Bade-Wurtemberg demandaient 1 850 € ou plus
pour huit heures. Une vérification de la même rédaction sur 24 grilles comprenait toutefois aussi
une équipe de Munich et une agence du Bade-Wurtemberg à 1 250 et 1 400 €. party-music.info compte 15
à 25 % de plus pour Stuttgart.

## De quoi dépend le prix ?

| Critère | Ce que cela change |
|---|---|
| Durée de prestation | Du vin d’honneur à trois heures du matin, on arrive vite à dix heures. |
| Nombre d’invités | Plus d’invités demandent plus d’enceintes, et les grandes salles un deuxième point de diffusion. |
| Matériel | Micros sans fil, projecteurs au sol, lumières mobiles et son dans une salle annexe demandent du matériel et du temps de montage. |
| Options | Une animation en deux langues, de la musique live ou une cérémonie en plein air demandent plus de préparation. |

À cela s’ajoute le déplacement. Selon le prestataire, 20 à 100 kilomètres sont compris. Au-delà, le
kilomètre coûte le plus souvent 0,40 à 0,90 €.

## Qu’est-ce qui s’ajoute souvent ?

- **Prolongation :** 60 à 150 € par heure. La valeur médiane de douze grilles tarifaires est de
  100 €.
- **Son et micro pour la cérémonie ou le vin d’honneur :** 120 à 350 €, si une installation séparée
  est nécessaire.
- **Plus de lumière, de la brume ou une deuxième salle :** 150 à 600 €.
- **Nuit sur place pour les longues distances :** deux des prestataires étudiés facturent un forfait
  de 100 et 110 €.
- **Repas :** avec le montage, le DJ reste souvent plus de dix heures sur place. Comptez-le aussi
  chez le traiteur.

## Exemple chiffré : 40 invités et 180 invités

Pour 40 invités, six heures et une seule salle, une sono avec un éclairage de base suffit. Les
grilles tarifaires indiquent pour cela le plus souvent 930 à 1 600 €.

Pour 180 invités, dix heures, un vin d’honneur et une longue soirée dansante, les mêmes prix du
marché donnent ceci :

| Poste | Prix du marché |
|---|---|
| 8 heures, son et lumière compris | 1 025 à 1 750 € |
| 2 heures de prolongation | environ 200 € |
| Son et micro pour le vin d’honneur | 120 à 350 € |
| Éclairage supplémentaire | 150 à 600 € |
| **Total** | **environ 1 500 à 2 900 €** |

Les prix des 15 grilles valent pour environ 70 invités. Pour 180 invités, il faut au DJ une
installation plus grande. La moitié haute de cette fourchette est donc plus probable.

## Que contiennent les formules de DJ Veys ?

| Formule | Durée | Invités | Contenu |
|---|---|---|---|
| Essential | jusqu’à 6 heures | jusqu’à 80 | sonorisation, éclairage de base, micro sans fil, entretien de préparation |
| Signature | jusqu’à 10 heures | jusqu’à 150 | en plus : musique pour la cérémonie et le vin d’honneur, projecteurs au sol, deuxième jeu d’enceintes |
| Prestige | sans limite fixe | à partir de 150 | en plus : lumières mobiles, brume de scène, technicien sur place, visite du lieu |

Le montage et le démontage, le matériel de secours et le déplacement jusqu’à 50 kilomètres autour de
Stuttgart font partie de chaque formule.

## Comment comparer deux devis ?

Comparez d’abord le contenu, puis le total. Vous pouvez copier ces questions et les envoyer à chaque
prestataire :

1. Combien d’heures sont comprises, et le montage en fait-il partie ?
2. Combien coûte chaque heure en plus, et jusqu’à quelle heure pouvez-vous rester ?
3. Le déplacement et l’hébergement sont-ils compris ?
4. Votre sono suffit-elle pour notre nombre d’invités et notre salle ?
5. L’animation au micro et les micros sans fil sont-ils inclus ?
6. Qui mixe le soir même, et qui vient en cas de maladie ?
7. Est-ce le prix définitif, et tout figure-t-il dans le contrat ?

La dernière question vaut la peine, car certains prestataires annoncent des prix hors taxes.

## Un DJ bon marché est-il un risque ?

Un prix bas n’est pas en soi un signal d’alerte. Quatre heures dans une salle équipée d’une sono
fixe peuvent coûter moins cher qu’une nuit entière avec du matériel apporté. Méfiez-vous en revanche
s’il n’y a pas de contrat écrit, pas de matériel de secours ou pas de réponse claire sur la personne
qui mixera ce soir-là. Cela vaut aussi pour les offres chères.

## Pourquoi certains DJ ne donnent-ils un prix qu’après un échange ?

Certains DJ publient des prix de formules, d’autres calculent après un entretien. Les deux sont
courants. Prenez un mariage avec une soirée du henné (kına) la veille, le départ de la mariée (gelin
alma) et deux langues au micro. Dans ce cas, la charge de travail n’est connue qu’une fois le
déroulement fixé.

## Comment obtenir votre prix

Envoyez la date, la ville, la salle et le nombre approximatif d’invités. Sous 24 heures, vous savez
si la date est libre. Après l’entretien de préparation en visio ou par téléphone, vous recevez le
devis par écrit, avec chaque poste détaillé.

## Questions fréquentes

### Combien coûte un DJ pour un mariage turc ?

Sur sa page consacrée aux mariages turcs, une agence de DJ indique environ 1 500 à 2 000 € pour cinq
à huit heures. Avec 300 invités, de la musique live ou une soirée du henné la veille, le travail et
le prix augmentent.

### Combien coûte une heure de DJ ?

Une heure de prolongation coûte 60 à 150 €. Vous ne pouvez pas diviser le prix d’une formule par le
nombre d’heures, car la préparation, le trajet et le montage n’ont lieu qu’une fois.

### Est-ce moins cher en hiver ou en semaine ?

Chez certains prestataires, oui. Un DJ de Hanovre demande 200 € de moins de novembre à avril et
retire 50 € en semaine. Un DJ des environs de Berlin accorde 10 % de remise du lundi au jeudi. Les
deux figurent dans l’échantillon du Herzblatt Journal.
`.trim();

export const wasKostetEs = `
Todas las cantidades de esta página son precios de mercado en Alemania, tomados de fuentes públicas
consultadas en diciembre de 2026. Sirven de orientación para bodas en 2027, pero no son los precios
de DJ Veys. Él indica su precio en un presupuesto por escrito, porque depende del programa, del
número de invitados y del lugar.

## ¿Cuánto cuesta un DJ de bodas por ocho horas?

Por ocho horas con equipo de sonido y luces propios, la mayoría de los precios publicados está entre
1.000 y 2.000 €. Los servicios cortos de hasta cuatro horas sin equipo propio empiezan en unos 500
€. Las ofertas con un gran espectáculo de luces empiezan en unos 2.000 €.

| Fuente | Servicio | Precio |
|---|---|---|
| Herzblatt Journal, 15 listas de precios, octubre de 2026 | al menos 8 horas con sonido y luces, unos 70 invitados | de 799 a 2.648 €, la mitad central de 1.025 a 1.750 € |
| Herzblatt Journal, las mismas listas | al menos 6 horas con sonido y luces, unos 70 invitados | de 749 a 2.499 €, la mitad central de 930 a 1.600 € |
| Bridebook, consultado en diciembre de 2026 | DJ de bodas con experiencia, hasta 8 horas, con sonido y luces | unos 1.000 a 1.500 € |
| party-music.info, septiembre de 2026 | unas 5 horas con equipo, de 60 a 150 invitados | de 800 a 1.500 € |
| Página de una agencia de DJ, diciembre de 2026 | boda turca o germano-turca, de 5 a 8 horas | unos 1.500 a 2.000 € |

La muestra de 15 listas de precios es pequeña, y quien publica sus precios en internet no tiene por
qué ser representativo. Para Baden-Wurtemberg por sí solo no hay una cifra fiable. De esos 15, los
cuatro de Hesse, Baviera y Baden-Wurtemberg cobraban 1.850 € o más por ocho horas. Sin embargo, una
comprobación de la misma redacción con 24 listas incluía también un equipo de Múnich y una agencia
de Baden-Wurtemberg con 1.250 y 1.400 €. party-music.info calcula para Stuttgart entre un 15 y un 25
por ciento más.

## ¿De qué depende el precio?

| Factor | Qué cambia |
|---|---|
| Duración | Del cóctel a las tres de la madrugada se llega pronto a diez horas. |
| Número de invitados | Más invitados necesitan más altavoces, y los salones grandes también un segundo punto de sonido. |
| Equipo | Los micrófonos inalámbricos, los focos de suelo, las luces móviles y el sonido en una sala contigua requieren material y tiempo de montaje. |
| Extras | La presentación en dos idiomas, la música en directo o una ceremonia al aire libre requieren más preparación. |

A esto se suma el desplazamiento. Según el proveedor, se incluyen de 20 a 100 kilómetros. A partir
de ahí, el kilómetro cuesta casi siempre de 0,40 a 0,90 €.

## ¿Qué suele sumarse aparte?

- **Horas extra:** de 60 a 150 € por hora. La mediana de doce listas de precios es de 100 €.
- **Sonido y micrófono para la ceremonia o el cóctel:** de 120 a 350 €, si hace falta un equipo
  aparte.
- **Más luces, humo o una segunda sala:** de 150 a 600 €.
- **Alojamiento en distancias largas:** dos de los proveedores analizados cobran una tarifa fija de
  100 y 110 €.
- **Comida:** con el montaje, el DJ suele pasar más de diez horas allí. Inclúyanlo también en el
  cáterin.

## Ejemplo de cálculo: 40 invitados y 180 invitados

Con 40 invitados, seis horas y una sola sala basta un equipo de sonido con luces básicas. Las listas
de precios indican para ello casi siempre de 930 a 1.600 €.

Con 180 invitados, diez horas, cóctel y muchas horas de baile, el cálculo con los mismos precios de
mercado queda así:

| Concepto | Precio de mercado |
|---|---|
| 8 horas con sonido y luces | de 1.025 a 1.750 € |
| 2 horas extra | unos 200 € |
| Sonido y micrófono para el cóctel | de 120 a 350 € |
| Iluminación adicional | de 150 a 600 € |
| **Total** | **unos 1.500 a 2.900 €** |

Los precios de las 15 listas valen para unos 70 invitados. Para 180 invitados el DJ necesita un
equipo más grande, así que la mitad alta de esta horquilla es más probable.

## ¿Qué incluyen los paquetes de DJ Veys?

| Paquete | Duración | Invitados | Contenido |
|---|---|---|---|
| Essential | hasta 6 horas | hasta 80 | equipo de sonido, luces básicas, micrófono inalámbrico, reunión de planificación |
| Signature | hasta 10 horas | hasta 150 | además, música para la ceremonia y el cóctel, focos de suelo, segundo juego de altavoces |
| Prestige | sin límite fijo | desde 150 | además, luces móviles, humo de escenario, técnico en el lugar, visita al salón |

El montaje y desmontaje, el equipo de repuesto y el desplazamiento hasta 50 kilómetros alrededor de
Stuttgart forman parte de todos los paquetes.

## ¿Cómo comparar dos presupuestos?

Comparen primero lo que incluyen y después el total. Pueden copiar estas preguntas y enviárselas a
cada proveedor:

1. ¿Cuántas horas están incluidas y cuenta el montaje dentro de ellas?
2. ¿Cuánto cuesta cada hora adicional y hasta qué hora pueden quedarse?
3. ¿Están incluidos el desplazamiento y el alojamiento?
4. ¿Basta su equipo para nuestro número de invitados y nuestro salón?
5. ¿Se incluyen la presentación y los micrófonos inalámbricos?
6. ¿Quién pincha esa noche y quién viene en caso de enfermedad?
7. ¿Es este el precio final y figura todo en el contrato?

La última pregunta merece la pena, porque algunos proveedores dan precios sin impuestos.

## ¿Es un riesgo un DJ barato?

Un precio bajo no es por sí mismo una señal de alarma. Cuatro horas en un salón con equipo de sonido
fijo pueden costar menos que una noche entera con equipo traído. Sí lo es que no haya contrato por
escrito, que no lleven equipo de repuesto o que no quede claro quién pinchará esa noche. Esto vale
también para las ofertas caras.

## ¿Por qué algunos DJ solo dan un precio después de hablar?

Algunos DJ publican precios por paquete y otros los calculan tras una conversación. Las dos cosas
son habituales. Piensen en una boda con noche de henna (kına) la víspera, recogida de la novia
(gelin alma) y dos idiomas al micrófono. En ese caso, el trabajo solo se conoce cuando está claro el
programa.

## Cómo obtener su precio

Envíen la fecha, la localidad, el salón y el número aproximado de invitados. En 24 horas sabrán si
la fecha está libre. Después de la reunión de planificación por videollamada o teléfono reciben el
presupuesto por escrito, con cada concepto por separado.

## Preguntas frecuentes

### ¿Cuánto cuesta un DJ para una boda turca?

Una agencia de DJ indica en su página sobre bodas turcas unos 1.500 a 2.000 € por cinco a ocho
horas. Con 300 invitados, música en directo o una noche de henna la víspera, aumentan el trabajo y
el precio.

### ¿Cuánto cuesta una hora de DJ?

Una hora extra cuesta de 60 a 150 €. No pueden dividir el precio del paquete entre las horas, porque
la preparación, el viaje y el montaje se hacen una sola vez.

### ¿Sale más barato en invierno o entre semana?

Con algunos proveedores, sí. Un DJ de Hannover cobra 200 € menos de noviembre a abril y descuenta 50
€ entre semana. Un DJ de los alrededores de Berlín hace un 10 por ciento de rebaja de lunes a
jueves. Ambos figuran en la muestra de Herzblatt Journal.
`.trim();

export const wasKostetEinHochzeitsDjPost: BlogPost = {
  id: 'was-kostet-ein-hochzeits-dj',
  slug: 'was-kostet-ein-hochzeits-dj',
  category: 'kosten',
  type: 'guide',
  status: 'published',
  publishedAt: '2026-08-04',
  updatedAt: '2026-12-31',
  tags: ['kosten', 'preise', 'planung', 'budget'],
  readingTimeMinutes: 6,
  links: ['/pakete', '/anfrage', '/fragen'],
  relatedAnswers: ['cost-drivers', 'travel-included', 'extras-included', 'weekday-discount'],
  relatedCities: ['heilbronn', 'pforzheim'],
  relatedPosts: ['hochzeits-dj-checkliste', 'dj-live-band-oder-beides'],
  translations: {
    de: {
      title: 'Was kostet ein Hochzeits-DJ? Marktpreise für 2027',
      updatedAt: '2026-12-31',
      excerpt:
        'Ein Hochzeits-DJ mit eigener Ton- und Lichttechnik kostet in Deutschland für acht Stunden meist rund 1.000 bis 2.000 Euro. Große Feiern mit mehr Technik, zweisprachiger Moderation oder Live-Musik liegen oft darüber.',
      body: wasKostetDe,
      seo: {
        metaTitle: 'Hochzeits-DJ Kosten 2027: Was kostet ein DJ? | DJ Veys',
        metaDescription:
          'Hochzeits-DJ mit Ton und Licht: meist 1.000 bis 2.000 Euro für acht Stunden. Quellen, Extrakosten, Rechenbeispiel und sieben Fragen zum Angebot.',
      },
      sources: [
        { label: 'Herzblatt Journal: DJ Hochzeit Kosten, Auswertung von 15 Preislisten', url: 'https://herzblatt-journal.com/blog/dj-hochzeit-kosten/', checkedAt: '2026-12-31' },
        { label: 'Bridebook: Was kostet Hochzeitsunterhaltung?', url: 'https://bridebook.com/de/article/was-kostet-hochzeitsunterhaltung-die-aktuellen-preise-im-ueberblick', checkedAt: '2026-12-31' },
        { label: 'party-music.info: Was kostet ein DJ?', url: 'https://www.party-music.info/magazin/was-kostet-ein-dj', checkedAt: '2026-12-31' },
      ],
    },
    tr: {
      slug: 'dugun-dj-fiyatlari',
      title: 'Düğün DJ fiyatları 2027: Almanya’da düğünde DJ ne kadar?',
      updatedAt: '2026-12-31',
      excerpt:
        'Almanya’da kendi ses ve ışık sistemiyle gelen bir düğün DJ’i sekiz saat için çoğunlukla 1.000 ile 2.000 € arasında tutar. Daha çok ekipman, iki dilde sunuculuk veya canlı müzik isteyen büyük düğünler sıkça bunun üstüne çıkar.',
      body: wasKostetTr,
      seo: {
        metaTitle: 'Düğün DJ Fiyatları 2027: Almanya’da Ne Kadar? | DJ Veys',
        metaDescription:
          'Almanya’da ses ve ışıklı düğün DJ’i sekiz saat için çoğunlukla 1.000–2.000 €. Kaynaklar, ek masraflar, örnek hesap ve teklif için yedi soru.',
      },
      sources: [
        { label: 'Herzblatt Journal: DJ Hochzeit Kosten, Auswertung von 15 Preislisten', url: 'https://herzblatt-journal.com/blog/dj-hochzeit-kosten/', checkedAt: '2026-12-31' },
        { label: 'Bridebook: Was kostet Hochzeitsunterhaltung?', url: 'https://bridebook.com/de/article/was-kostet-hochzeitsunterhaltung-die-aktuellen-preise-im-ueberblick', checkedAt: '2026-12-31' },
        { label: 'party-music.info: Was kostet ein DJ?', url: 'https://www.party-music.info/magazin/was-kostet-ein-dj', checkedAt: '2026-12-31' },
      ],
    },
    en: {
      slug: 'wedding-dj-cost',
      title: 'How much does a wedding DJ cost? Market prices for 2027',
      updatedAt: '2026-12-31',
      excerpt:
        'In Germany, a wedding DJ with their own sound and lighting mostly costs around €1,000 to €2,000 for eight hours. Large weddings with more equipment, hosting in two languages or live music often come in above that.',
      body: wasKostetEn,
      seo: {
        metaTitle: 'Wedding DJ Cost 2027: Prices in Germany | DJ Veys',
        metaDescription:
          'A wedding DJ with sound and lighting in Germany: mostly €1,000 to €2,000 for eight hours. Sources, extra costs, a worked example and seven questions.',
      },
      sources: [
        { label: 'Herzblatt Journal: DJ Hochzeit Kosten, Auswertung von 15 Preislisten', url: 'https://herzblatt-journal.com/blog/dj-hochzeit-kosten/', checkedAt: '2026-12-31' },
        { label: 'Bridebook: Was kostet Hochzeitsunterhaltung?', url: 'https://bridebook.com/de/article/was-kostet-hochzeitsunterhaltung-die-aktuellen-preise-im-ueberblick', checkedAt: '2026-12-31' },
        { label: 'party-music.info: Was kostet ein DJ?', url: 'https://www.party-music.info/magazin/was-kostet-ein-dj', checkedAt: '2026-12-31' },
      ],
    },
    nl: {
      slug: 'wat-kost-een-bruiloft-dj',
      title: 'Wat kost een bruiloft-dj in Duitsland? Marktprijzen voor 2027',
      updatedAt: '2026-12-31',
      excerpt:
        'Een bruiloft-dj met eigen geluid en licht kost in Duitsland voor acht uur meestal ongeveer 1.000 tot 2.000 euro. Grote feesten met meer techniek, presentatie in twee talen of live muziek komen daar vaak boven.',
      body: wasKostetNl,
      seo: {
        metaTitle: 'Bruiloft-dj kosten 2027: prijzen in Duitsland | DJ Veys',
        metaDescription:
          'Een bruiloft-dj met geluid en licht in Duitsland: meestal 1.000 tot 2.000 euro voor acht uur. Bronnen, extra kosten, rekenvoorbeeld en zeven vragen.',
      },
      sources: [
        { label: 'Herzblatt Journal: DJ Hochzeit Kosten, Auswertung von 15 Preislisten', url: 'https://herzblatt-journal.com/blog/dj-hochzeit-kosten/', checkedAt: '2026-12-31' },
        { label: 'Bridebook: Was kostet Hochzeitsunterhaltung?', url: 'https://bridebook.com/de/article/was-kostet-hochzeitsunterhaltung-die-aktuellen-preise-im-ueberblick', checkedAt: '2026-12-31' },
        { label: 'party-music.info: Was kostet ein DJ?', url: 'https://www.party-music.info/magazin/was-kostet-ein-dj', checkedAt: '2026-12-31' },
      ],
    },
    fr: {
      slug: 'combien-coute-un-dj-de-mariage',
      title: 'Combien coûte un DJ de mariage en Allemagne ? Prix du marché 2027',
      updatedAt: '2026-12-31',
      excerpt:
        'En Allemagne, un DJ de mariage avec sa propre sonorisation et ses lumières coûte le plus souvent 1 000 à 2 000 € environ pour huit heures. Les grandes fêtes avec plus de matériel, une animation bilingue ou de la musique live dépassent souvent ce montant.',
      body: wasKostetFr,
      seo: {
        metaTitle: 'DJ de mariage en Allemagne : les prix 2027 | DJ Veys',
        metaDescription:
          'DJ de mariage avec son et lumière en Allemagne : souvent 1 000 à 2 000 € pour huit heures. Sources, frais en plus, exemple chiffré et sept questions.',
      },
      sources: [
        { label: 'Herzblatt Journal: DJ Hochzeit Kosten, Auswertung von 15 Preislisten', url: 'https://herzblatt-journal.com/blog/dj-hochzeit-kosten/', checkedAt: '2026-12-31' },
        { label: 'Bridebook: Was kostet Hochzeitsunterhaltung?', url: 'https://bridebook.com/de/article/was-kostet-hochzeitsunterhaltung-die-aktuellen-preise-im-ueberblick', checkedAt: '2026-12-31' },
        { label: 'party-music.info: Was kostet ein DJ?', url: 'https://www.party-music.info/magazin/was-kostet-ein-dj', checkedAt: '2026-12-31' },
      ],
    },
    es: {
      slug: 'cuanto-cuesta-un-dj-de-bodas',
      title: '¿Cuánto cuesta un DJ de bodas en Alemania? Precios para 2027',
      updatedAt: '2026-12-31',
      excerpt:
        'En Alemania, un DJ de bodas con equipo propio de sonido e iluminación cuesta por ocho horas casi siempre entre 1.000 y 2.000 € aproximadamente. Las grandes fiestas con más equipo, presentación en dos idiomas o música en directo suelen superar esa cifra.',
      body: wasKostetEs,
      seo: {
        metaTitle: 'DJ de bodas en Alemania: precios 2027 | DJ Veys',
        metaDescription:
          'DJ de bodas con sonido y luces en Alemania: casi siempre de 1.000 a 2.000 € por ocho horas. Fuentes, extras, ejemplo de cálculo y siete preguntas.',
      },
      sources: [
        { label: 'Herzblatt Journal: DJ Hochzeit Kosten, Auswertung von 15 Preislisten', url: 'https://herzblatt-journal.com/blog/dj-hochzeit-kosten/', checkedAt: '2026-12-31' },
        { label: 'Bridebook: Was kostet Hochzeitsunterhaltung?', url: 'https://bridebook.com/de/article/was-kostet-hochzeitsunterhaltung-die-aktuellen-preise-im-ueberblick', checkedAt: '2026-12-31' },
        { label: 'party-music.info: Was kostet ein DJ?', url: 'https://www.party-music.info/magazin/was-kostet-ein-dj', checkedAt: '2026-12-31' },
      ],
    },
  },
};
