import type { BlogPost } from './types';

/**
 * Primary keyword (DE): "islamische hochzeit planen" / "islamische hochzeit mit dj".
 *
 * Der erste Artikel der Kategorie `islamische-hochzeit` und der einzige Text im
 * gesamten Ratgeber, der den religiösen Teil einer Feier überhaupt behandelt —
 * bis hierher kamen „Dua", „İlahi" und „Tilawet" im Blog kein einziges Mal vor.
 *
 * Abgrenzung zur Landingpage `/islamische-hochzeit` (siehe
 * `src/content/islamic.ts`): Die Seite verkauft das Angebot und zeigt einen
 * Beispielablauf. Dieser Artikel beantwortet die Planungsfragen davor — wer was
 * organisiert, welche Reihenfolge sich bewährt hat, welche Fehler wiederkehren.
 * Kein Absatz wiederholt die Seite; beide verlinken aufeinander.
 *
 * Faktenlage wie überall: Was DJ Veys selbst leistet, steht in
 * `.claude/BRAND-FACTS.md` (Abschnitt „Religiös geprägte Hochzeiten", vom
 * Kunden am 2026-07-30 bestätigt, Tilawet-Rezitation am 2026-07-31). Alles
 * darüber hinaus ist allgemeine Planungspraxis und als solche formuliert —
 * dieser Artikel erteilt ausdrücklich keine religiöse Auskunft.
 */
export const islamischeHochzeitDe = `
Klären Sie zuerst drei Dinge: Wann ist der Termin beim Standesamt? Welche religiösen Teile soll es
im Saal geben? Und wie möchten Sie danach feiern? Fragen zur Religion beantwortet Ihr Imam. Dieser
Ratgeber hilft bei der Organisation.

## Standesamt und Nikah: Was gilt in Deutschland?

Rechtlich verheiratet sind Sie erst nach der Trauung beim Standesamt. So steht es in § 1310 des
Bürgerlichen Gesetzbuchs. Die religiöse Trauung heißt Nikah, auf Türkisch İmam nikâhı. Im deutschen
Eherecht hat sie allein keine Wirkung.

Früher musste das Standesamt zuerst kommen. Diese Vorschrift gibt es seit dem 1. Januar 2009 nicht
mehr. Manche Imame und Moscheen möchten die Heiratsurkunde trotzdem vorher sehen. Fragen Sie früh
danach.

## Welche religiösen Teile passen in den Abend?

| Teil | Wer übernimmt ihn? | Vorher klären |
|---|---|---|
| Kur’an-Rezitation (Tilawet) | ein Hoca, jemand aus der Familie oder DJ Veys | Dauer, eigenes Mikrofon |
| Dua | meist dieselbe Person | Sprache und Zeitpunkt |
| İlahi | live gesungen oder als Aufnahme | welche Stücke, mit Saz oder ohne |
| Mevlit | jemand, der ihn regelmäßig vorträgt | Dauer, im Saal oder an einem anderen Tag |
| Nikah | der Imam | im kleinen Kreis vorher oder im Saal |

Sie brauchen nicht alles davon. Richten Sie sich nach dem, was in Ihren Familien üblich ist.

## Was wünscht man einem muslimischen Brautpaar?

Ein überlieferter Segenswunsch steht in der Sammlung von at-Tirmidhi unter Nummer 1091: Barakallahu
laka wa baraka alaika wa dschama’a bainakuma fil-chair. Auf Deutsch etwa: Allah segne dich, schenke
dir Segen und führe euch beide im Guten zusammen.

Auf Türkisch sagen Gäste meist „Allah mübarek etsin“ oder „Hayırlı olsun“. Die türkische
Religionsbehörde Diyanet schreibt, dass diese Sätze denselben Wunsch ausdrücken. Welche Dua am Abend
gelesen wird, entscheidet Ihre Familie mit dem Imam.

## Ist Musik bei einer islamischen Hochzeit erlaubt?

Dazu gibt es verschiedene Auffassungen. Diyanet zitiert Überlieferungen, nach denen zur Hochzeit die
Rahmentrommel Def gespielt und gesungen werden soll. Die Behörde nennt auch Grenzen, zum Beispiel
Alkohol und Maßlosigkeit. Andere sehen Instrumente enger. Fragen Sie Ihren Imam, und entscheiden Sie
dann als Familie.

Drei Wege sind möglich:

- **Mit Tanz:** Nach Dua und Essen folgen İlahi oder ruhige Saz, später Halay und Pop.
- **Ohne Tanz:** İlahi, Türk Sanat Müziği, instrumentale Saz, Reden und Takı füllen den Abend.
- **Geteilt:** Getanzt wird erst, wenn die Älteren gegangen sind, oder in getrennten Bereichen.

## In welcher Reihenfolge läuft der Abend?

1. Die Gäste kommen an, leise läuft Instrumentalmusik.
2. Eine kurze Ansage in allen Sprachen der Gäste: Was kommt jetzt, und wie lange dauert es?
3. Der Service hält an, die Musik wird ausgeblendet. Es folgen Rezitation und Dua.
4. Das Essen beginnt. Ein oder zwei İlahi verbinden beide Teile.
5. Danach kommen Reden, Torte und Takı.
6. Wenn Sie es möchten, öffnet die Tanzfläche.

Vor dem Essen liegt der religiöse Teil am besten. Dann sind alle da, und keine Tanzrunde muss
unterbrochen werden.

## Gebetszeiten, getrennte Bereiche, Küche: Fragen an den Saal

Das Abendgebet richtet sich nach dem Sonnenuntergang. In Stuttgart geht die Sonne Ende Juni gegen
21:30 Uhr unter, kurz vor Weihnachten gegen 16:30 Uhr. Schauen Sie für Ihr Datum in den
Gebetskalender, und planen Sie eine Pause ein.

| Thema | Frage an den Saal |
|---|---|
| Gebet | Gibt es einen ruhigen Raum und eine Möglichkeit, sich zu waschen? |
| Getrennte Bereiche | Haben Sie zwei Räume oder eine Trennwand, auch am Eingang und an der Garderobe? |
| Ton | Hört man Rezitation und Ansagen in beiden Bereichen? |
| Service | Können im Frauenbereich Kellnerinnen arbeiten? |
| Küche | Kochen Sie halal, und wer bestätigt das? |
| Getränke | Bleibt der ganze Abend ohne Alkohol, auch an der Bar? |

## Was schreiben Sie in die Einladung?

- Uhrzeit der Rezitation, mit der Bitte, pünktlich zu kommen
- ob Frauen und Männer getrennt sitzen
- Wünsche zur Kleidung
- ob getanzt wird und ob es Alkohol gibt

So weiß auch die Kollegin aus dem Büro, was sie erwartet.

## Wer bekommt welche Frage?

1. **Der Imam:** Welche Unterlagen und wie viele Zeugen brauchen Sie? Kommen Sie auch in den Saal?
2. **Beide Familien:** Wer liest? Welche Musik ist in Ordnung?
3. **DJ oder Moderation:** Wer kündigt den religiösen Teil an, und wie geht es danach weiter?

Bei DJ Veys trägt Veysel Durmuş die Rezitation selbst vor. Auch Dua, İlahi, Moderation und DJ-Set
kommen von ihm. Ob getanzt wird, entscheiden Sie im Planungsgespräch.

## Häufige Fragen

### Ist eine islamische Trauung in Deutschland gültig?

Im deutschen Recht nicht. Die Rechte und Pflichten einer Ehe entstehen erst beim Standesamt.

### Wie lange dauert der religiöse Teil?

Das bestimmen Sie. Fragen Sie die Person, die liest, und schreiben Sie die Minuten in den Ablauf.
Ein Mevlit braucht deutlich länger als eine kurze Rezitation mit Dua.

### Kommt ohne Alkohol Stimmung auf?

Ja. Getanzt wird zu Liedern, die alle kennen. Ein Halay braucht keine Bar.

### Dürfen nicht-muslimische Gäste dabei sein?

Laden Sie sie gern ein. Eine kurze Ansage auf Deutsch oder Englisch erklärt ihnen, was gelesen
wird und dass es für einige Minuten still ist.
`.trim();

export const islamischeHochzeitTr = `
Dini bir düğünde önce üç şeyi netleştirin: resmi nikâh ne zaman olacak, salonda hangi dini bölümler
yer alacak ve sonrasında nasıl bir kutlama istiyorsunuz. Dini kurallarla ilgili soruları imamınıza
sorun. Bu yazı işin düzenlenmesini anlatıyor.

## İmam nikâhı ve Standesamt: hangisi ne sağlar?

Alman Medeni Kanunu’nun (BGB) 1310. maddesine göre evlilik ancak Standesamt memuru önünde kurulur.
İmam nikâhı tek başına Alman hukukunda evlilik doğurmaz.

Dini törenin resmi nikâhtan önce yapılmasına ilişkin eski yasak 1 Ocak 2009’da kalktı. Alman Federal
Meclisi’nin araştırma servisi 2017 tarihli bir raporunda dini törenin medeni hukukta bir sonucu
olmadığını yazıyor.

Uygulamada bazı imamlar ya da camiler önce resmi nikâh belgesini görmek isteyebilir. Bunu erkenden
sorun ve Standesamt randevusunu buna göre alın.

## Salonda hangi dini bölümler olabilir?

- **Kur’an tilaveti:** Aileden biri, bir hoca ya da bu işi bilen başka biri okur.
- **Dua:** Çoğu zaman tilavetin ardından yapılır.
- **Mevlit:** Bazı aileler düğün öncesi evde, bazıları salonda okutur. Süresi uzun olabilir,
  mevlithanla baştan konuşun.
- **İlahi:** Canlı okunabilir ya da kayıttan çalınabilir.
- **İmam nikâhı:** Birçok ailede evde ya da camide, dar çevrede yapılır. Salonda isteniyorsa imama
  sorun.

Hepsi gerekmez. Ailenizin alışkanlığı ve isteği belirler.

## Haremlik selamlık mı, karışık oturma mı?

Bunu iki aileye ve salona birlikte sorulacak bir soru olarak ele alın. Karar verdikten sonra salona
şunları sorun:

| Konu | Salona sorulacak soru |
|---|---|
| Alan | İki ayrı salon ya da paravanla bölünebilen bir alan var mı |
| Giriş | Kadınlar ve erkekler için ayrı giriş ya da vestiyer mümkün mü |
| Ses | İki bölümde de konuşma ve tilavet duyulacak mı, ek hoparlör gerekir mi |
| Görüntü | Perde ya da ekran kurulabilir mi |
| Servis | İstenirse kadın servis personeli sağlanabiliyor mu |
| İbadet | Namaz için sakin bir oda var mı |

Ayrı bölümlerde ses sistemi ikiye göre planlanır. Bunu teklif istemeden önce bildirin. Fotoğraf ve
video çekiminin hangi bölümde kimin tarafından yapılacağını da konuşun.

## Dini bölüm akşamın neresine konur?

Sık tercih edilen yer, misafirler toplandıktan sonra ve yemekten öncesidir. Herkes yerindedir, dans
henüz başlamamıştır. Bazı aileler dua ile yemeği açar, bazıları programı tamamen dini tutar.

Tilavetten önce kısa bir anons yapılmalı. Alman misafirler varsa ne olacağını ve ne kadar süreceğini
Almanca da söyleyin. Servis o sırada dursun. Ayrı bir mikrofon kullanılsın, efekt ve yankı kapalı
olsun.

## Yeni evlenenlere hangi dua edilir?

Diyanet’in aktardığı bir hadiste çift için şöyle dua edilmesi isteniyor: “Allah ona seni, sana da
onu mübarek eylesin.” Tirmizî’nin 1091 numaralı hadisinde ise şu dua geçer: Bârekallâhu leke ve
bâreke aleyke ve cemea beynekümâ fi’l-hayr. Anlamı yaklaşık olarak şudur: Allah sana bereket
versin, bereketini üzerine indirsin ve ikinizi hayırda birleştirsin.

Bugün söylediğimiz “Allah mübarek etsin” ve “Hayırlı olsun” da aynı dileği taşır. Salonda hangi
duanın okunacağına aileniz imamla birlikte karar verir.

## Düğünde müzik caiz mi?

Bu konuda farklı görüşler var. Diyanet’in Hadislerle İslam kitabındaki düğün bölümü, def çalınmasını
ve şarkı söylenmesini teşvik eden hadislere yer verir. Aynı bölüm içki, aşırıya kaçma ve
mahremiyet gibi sınırları da sayar. Çalgı konusunda daha katı düşünenler de vardır. İmamınıza
danışın, sonra iki aile birlikte karar versin.

## Dini bölümden sonra: kutlama mı, müziksiz akşam mı?

İki yol da geçerli bir seçimdir.

**Kutlama istiyorsanız** duadan hemen sonra hızlı dans müziğine atlamayın. Araya bir iki ilahi ya da
sakin bir yemek bölümü koyun. Sunucu geçişi sözle haber versin.

**Dans müziği istemiyorsanız** akşam yine dolu geçebilir: ilahi, Türk Sanat Müziği ya da
enstrümantal saz, aile büyüklerinin konuşmaları, takı merasimi ve uzun bir sofra. Çalınmasını
istemediğiniz tarzları DJ’e ya da sunucuya yazılı verin.

Aile içinde görüş ayrılığı varsa bunu düğünden önce çözün. Bazı aileler dans bölümünü büyükler
ayrıldıktan sonraya koyar.

## Davetiyede ve programda ne yazmalı?

Misafir ne ile karşılaşacağını bilirse kendini ona göre hazırlar.

- Dini bölümün saati ve yaklaşık süresi
- Kıyafetle ilgili bir beklentiniz varsa, örneğin kadınlar için başörtüsü getirme ricası
- Oturmanın ayrı mı, karışık mı olacağı
- Alkol servisi olup olmayacağı
- Müzikli kutlama olacaksa ne zaman başlayacağı

Geç gelmeyi düşünen misafirler için tilavetin hangi saatte başlayacağını ayrıca vurgulayın.
Başladıktan sonra salona giriş çıkış dikkati dağıtır. Kapıda bekleyecek bir aile üyesi belirlemek
yeterlidir.

## Kime ne sorulmalı?

1. **İmama:** Nikâh için hangi belge ve kaç şahit isteniyor, salona gelebilir mi.
2. **Salona:** Bölme, namaz odası, mutfakta helal yemek imkânı, bitiş saati.
3. **İki aileye:** Kim okuyacak, oturma düzeni, müzik sınırı.
4. **DJ’e ya da sunucuya:** Geçişleri kim anons edecek, hangi dillerde.

DJ Veys Kur’an tilavetini kendisi okuyor. Tilavet, dua, ilahi, sunuculuk ve DJ seti tek kişiden
geliyor. Kutlama isteyip istemediğiniz planlama görüşmesinde sizin kararınıza göre belirlenir.

## Sık sorulanlar

### İmam nikâhı Almanya’da resmi sayılır mı?

Hayır. Resmi evlilik için Standesamt gerekir.

### Önce hangi nikâh yapılmalı?

Alman hukuku dini törenin önce yapılmasını artık yasaklamıyor. Dini açıdan sırayı imamınıza sorun;
hukuki haklar resmi nikâhla başlar.

### Alkolsüz ve dansı az bir düğünde süre nasıl dolar?

Yemek, konuşmalar, takı, ilahi ve canlı saz bölümleriyle. Programı buna göre daha kısa tutmak da
mümkündür.
`.trim();

export const islamischeHochzeitEn = `
Settle three things first. When is your appointment at the register office? Which religious parts do
you want in the hall? And how would you like to celebrate afterwards? Your imam answers questions of
faith, and this guide helps with the organising.

## Register office and nikah: what applies in Germany?

You are legally married only after the ceremony at the Standesamt, the German register office. That
is set out in section 1310 of the Civil Code. The religious marriage is called nikah, in Turkish
İmam nikâhı. On its own it has no effect in German marriage law.

The register office used to have to come first. That rule has not existed since 1 January 2009. Some
imams and mosques still want to see the marriage certificate beforehand, so ask early.

## Which religious parts fit into the evening?

| Part | Who does it? | Agree beforehand |
|---|---|---|
| Qur’an recitation (tilawet) | a hoca (religious teacher), a relative or DJ Veys | length, own microphone |
| Dua (prayer of supplication) | usually the same person | language and timing |
| İlahi (religious songs) | sung live or played as a recording | which pieces, with or without saz |
| Mevlit (poem on the Prophet’s birth) | someone who recites it regularly | length, in the hall or on another day |
| Nikah | the imam | in a small circle beforehand or in the hall |

You do not need all of these. Follow what is usual in your families. The saz is a Turkish
long-necked lute.

## What do you say to a Muslim couple at their wedding?

A blessing handed down in the collection of at-Tirmidhi, number 1091, reads: Barakallahu laka wa
baraka alaika wa jama’a bainakuma fil-khair. In English, roughly: may Allah bless you, send
blessings upon you and join you both in goodness.

In Turkish, guests usually say ‘Allah mübarek etsin’ or ‘Hayırlı olsun’. Diyanet, Turkey’s religious
affairs authority, writes that these phrases express the same wish. Your family and the imam decide
which dua is read on the night.

## Is music allowed at an Islamic wedding?

There are different views. Diyanet quotes narrations according to which the def, a frame drum,
should be played and there should be singing at a wedding. The authority also names limits, such as
alcohol and excess. Others take a stricter view of instruments. Ask your imam, then decide as a
family.

Three ways are possible:

- **With dancing:** after dua and dinner come ilahi or quiet saz, later halay line dances and pop.
- **Without dancing:** ilahi, Turkish classical music, instrumental saz, speeches and takı (gifts of
  gold and money) fill the evening.
- **Split:** dancing starts only once the older guests have left, or takes place in separate areas.

## What order does the evening follow?

1. Guests arrive while quiet instrumental music plays.
2. A short announcement in all your guests’ languages: what comes now, and how long does it take?
3. Service pauses and the music fades out. Recitation and dua follow.
4. Dinner begins. One or two ilahi link the two parts.
5. Speeches, cake and takı come next.
6. If you wish, the dance floor opens.

The religious part works best before dinner. Everyone is present, and no dancing has to be
interrupted.

## Prayer times, separate areas, kitchen: what should you ask the hall?

The evening prayer follows sunset. In Stuttgart the sun sets around 21:30 at the end of June and
around 16:30 just before Christmas. Look up your date in a prayer calendar and plan a pause.

| Topic | Question for the hall |
|---|---|
| Prayer | Is there a quiet room and somewhere to wash? |
| Separate areas | Do you have two rooms or a partition, also at the entrance and cloakroom? |
| Sound | Can recitation and announcements be heard in both areas? |
| Service | Can waitresses work in the women’s area? |
| Kitchen | Do you cook halal, and who confirms it? |
| Drinks | Does the whole evening stay alcohol-free, the bar included? |

## What goes into the invitation?

- Time of the recitation, asking guests to be punctual
- Whether women and men sit apart
- Wishes about dress
- Whether there will be dancing and alcohol

That way even a colleague from the office knows what to expect.

## Who gets which question?

1. **The imam:** which documents and how many witnesses do you need? Will you also come to the hall?
2. **Both families:** who reads? Which music is acceptable?
3. **DJ or host:** who announces the religious part, and what happens after it?

With DJ Veys, Veysel Durmuş recites himself. The dua, ilahi, hosting and DJ set also come from him.
You decide in the planning call whether there is dancing.

## Frequently asked questions

### Is an Islamic marriage valid in Germany?

Not under German law. The rights and duties of marriage arise only at the register office.

### How long does the religious part take?

You decide. Ask whoever is reading and write the minutes into your timeline. A mevlit takes much
longer than a short recitation with dua.

### Can a wedding without alcohol still be lively?

Yes. People dance to songs they all know, and a halay needs no bar.

### May non-Muslim guests attend?

Do invite them. A short announcement in German or English explains what is being read and that it
will be quiet for a few minutes.
`.trim();

export const islamischeHochzeitNl = `
Regel eerst drie dingen: wanneer is het burgerlijk huwelijk, welke religieuze onderdelen wilt u in
de zaal en hoe wilt u daarna feesten? Vragen over het geloof beantwoordt uw imam. Deze gids helpt
bij de organisatie.

## Burgerlijk huwelijk en nikah: wat geldt in Duitsland?

Trouwt u in Duitsland, dan bent u pas wettelijk getrouwd na het huwelijk bij het Standesamt, de
Duitse burgerlijke stand. Dat staat in § 1310 van het Duitse Burgerlijk Wetboek. Het religieuze
huwelijk heet nikah, in het Turks imam nikâhı. In het Duitse huwelijksrecht heeft het op zichzelf
geen rechtsgevolg.

Vroeger moest het Standesamt eerst komen. Die regel bestaat sinds 1 januari 2009 niet meer. Sommige
imams en moskeeën willen de huwelijksakte toch eerst zien. Vraag daar vroeg naar.

## Welke religieuze onderdelen passen in de avond?

| Onderdeel | Wie doet het? | Vooraf regelen |
|---|---|---|
| Koranrecitatie (tilawet) | een hoca, iemand uit de familie of DJ Veys | duur, eigen microfoon |
| Dua (smeekbede) | meestal dezelfde persoon | taal en moment |
| Ilahi (religieuze liederen) | live gezongen of opname | welke stukken, met of zonder saz |
| Mevlit (lofdicht over de Profeet) | iemand die het regelmatig voordraagt | duur, in de zaal of op een andere dag |
| Nikah | de imam | vooraf in kleine kring of in de zaal |

De saz is een snaarinstrument met een lange hals. U hebt niet alles nodig. Ga uit van wat in uw
families gebruikelijk is.

## Wat wenst u een moslimbruidspaar?

Een overgeleverde zegenwens staat in de verzameling van at-Tirmidhi onder nummer 1091: Barakallahu
laka wa baraka alaika wa djama’a bainakuma fil-chair. In het Nederlands ongeveer: moge Allah u
zegenen, u Zijn zegen schenken en u beiden in het goede samenbrengen.

In het Turks zeggen gasten meestal ‘Allah mübarek etsin’ of ‘Hayırlı olsun’. De Turkse
godsdienstdienst Diyanet schrijft dat deze zinnen dezelfde wens uitdrukken. Welke dua er op de avond
wordt uitgesproken, beslist uw familie met de imam.

## Is muziek op een islamitische bruiloft toegestaan?

Daarover bestaan verschillende opvattingen. Diyanet citeert overleveringen waarin wordt aangeraden
om op een bruiloft te zingen en de def, een raamtrommel, te bespelen. De dienst noemt ook grenzen,
zoals alcohol en overdaad. Anderen zijn strenger over instrumenten. Vraag het uw imam en beslis
daarna als familie.

Drie wegen zijn mogelijk:

- **Met dans:** na dua en eten volgen ilahi of rustige saz, later halay (dans in een rij) en pop.
- **Zonder dans:** ilahi, Türk Sanat Müziği, instrumentale saz, toespraken en takı (het geven van
  goud of geld) vullen de avond.
- **Gesplitst:** er wordt pas gedanst als de ouderen weg zijn, of in gescheiden ruimtes.

## In welke volgorde verloopt de avond?

1. De gasten komen aan, zacht klinkt instrumentale muziek.
2. Een korte aankondiging in alle talen van de gasten: wat komt er nu en hoe lang duurt het?
3. De bediening stopt, de muziek wordt weggedraaid. Dan volgen recitatie en dua.
4. Het eten begint. Een of twee ilahi verbinden beide delen.
5. Daarna komen toespraken, taart en takı.
6. Als u dat wilt, gaat de dansvloer open.

Het religieuze deel past het best vóór het eten. Dan is iedereen er en hoeft geen dansronde te
worden onderbroken.

## Gebedstijden, aparte ruimtes, keuken: vragen aan de zaal

Het avondgebed hangt af van de zonsondergang. In Stuttgart gaat de zon eind juni rond 21:30 onder,
kort voor Kerstmis rond 16:30. Kijk voor uw datum in de gebedskalender en plan een pauze in.

| Onderwerp | Vraag aan de zaal |
|---|---|
| Gebed | Is er een rustige ruimte en een plek om u te wassen? |
| Gescheiden ruimtes | Zijn er twee zalen of een scheidingswand, ook bij ingang en garderobe? |
| Geluid | Hoort men recitatie en aankondigingen in beide delen? |
| Bediening | Kunnen er serveersters in het vrouwengedeelte werken? |
| Keuken | Kookt u halal, en wie bevestigt dat? |
| Dranken | Blijft de hele avond alcoholvrij, ook aan de bar? |

## Wat zet u in de uitnodiging?

- het tijdstip van de recitatie, met het verzoek op tijd te komen
- of vrouwen en mannen apart zitten
- wensen over de kleding
- of er wordt gedanst en of er alcohol is

Dan weet ook de collega van kantoor wat haar te wachten staat.

## Wie krijgt welke vraag?

1. **De imam:** welke documenten en hoeveel getuigen hebt u nodig? Komt u ook naar de zaal?
2. **Beide families:** wie draagt voor? Welke muziek is in orde?
3. **Dj of presentator:** wie kondigt het religieuze deel aan, en hoe gaat het daarna verder?

Bij DJ Veys draagt Veysel Durmuş de recitatie zelf voor. Ook dua, ilahi, presentatie en dj-set komen
van hem. Of er wordt gedanst, beslist u in het planningsgesprek.

## Veelgestelde vragen

### Is een islamitisch huwelijk in Duitsland geldig?

Volgens het Duitse recht niet. De rechten en plichten van een huwelijk ontstaan pas bij het
Standesamt.

### Hoe lang duurt het religieuze deel?

Dat bepaalt u. Vraag het aan degene die voordraagt en zet de minuten in het verloop. Een mevlit
duurt duidelijk langer dan een korte recitatie met dua.

### Komt de sfeer er ook zonder alcohol in?

Ja. Er wordt gedanst op nummers die iedereen kent. Een halay heeft geen bar nodig.

### Mogen niet-moslims erbij zijn?

Nodig ze gerust uit. Een aankondiging in hun taal legt uit wat er wordt voorgedragen en dat het
enkele minuten stil is.
`.trim();

export const islamischeHochzeitFr = `
Réglez d’abord trois points : quand a lieu le rendez-vous à l’état civil, quels moments religieux
voulez-vous dans la salle, et comment souhaitez-vous fêter ensuite ? Pour les questions de religion,
votre imam vous répondra. Ce guide aide à l’organisation.

## État civil et nikah : quelle règle en Allemagne ?

En Allemagne, vous n’êtes mariés aux yeux de la loi qu’après la cérémonie au Standesamt, le bureau
d’état civil allemand. C’est ce que prévoit le § 1310 du code civil allemand. Le mariage religieux
s’appelle nikah, en turc İmam nikâhı. Seul, il n’a aucun effet en droit allemand du mariage.

Autrefois, en Allemagne, l’état civil devait obligatoirement passer en premier. Cette règle n’existe
plus depuis le 1er janvier 2009. Certains imams et certaines mosquées y veulent tout de même voir
l’acte de mariage au préalable. Posez la question tôt.

## Quels moments religieux pour la soirée ?

| Moment | Qui s’en charge ? | À régler avant |
|---|---|---|
| Récitation du Coran (tilawet) | un hoca (maître religieux), un proche ou DJ Veys | durée, micro dédié |
| Doua | le plus souvent la même personne | langue et moment |
| İlahi (chant religieux turc) | chanté en direct ou enregistré | quels morceaux, avec ou sans saz (luth turc) |
| Mevlit (long poème sur la naissance du Prophète) | une personne qui le récite régulièrement | durée, dans la salle ou un autre jour |
| Nikah | l’imam | en petit comité avant ou dans la salle |

Rien n’oblige à tout prévoir. Suivez ce qui se fait dans vos familles.

## Que souhaite-t-on à des mariés musulmans ?

Une invocation transmise figure dans le recueil d’at-Tirmidhi sous le numéro 1091 : Barakallahu laka
wa baraka alayka wa jama’a baynakuma fil-khayr. En français, à peu près : qu’Allah vous bénisse,
répande sur vous sa bénédiction et vous unisse tous deux dans le bien.

En turc, les invités disent le plus souvent « Allah mübarek etsin » ou « Hayırlı olsun ». La
Diyanet, l’autorité religieuse turque, écrit que ces formules expriment le même vœu. C’est à votre
famille de choisir, avec l’imam, la doua lue ce soir-là.

## La musique est-elle permise à un mariage musulman ?

Les avis divergent. La Diyanet cite des traditions qui invitent à jouer du def, un tambour sur
cadre, et à chanter lors d’un mariage. Elle indique aussi des limites, par exemple l’alcool et les
excès. D’autres avis sont plus stricts sur les instruments. Interrogez votre imam, puis décidez en
famille.

Trois formules sont possibles :

- **Avec danse :** après la doua et le repas viennent des ilahis ou du saz calme, plus tard halay
  (danse en ligne) et pop.
- **Sans danse :** ilahis, Türk Sanat Müziği (musique classique turque), saz instrumental, discours
  et takı (remise des cadeaux) remplissent la soirée.
- **En deux temps :** on ne danse qu’après le départ des aînés, ou dans des espaces séparés.

## Dans quel ordre se déroule la soirée ?

1. Les invités arrivent sur une musique instrumentale discrète.
2. Une courte annonce dans toutes les langues des invités : ce qui vient et combien de temps cela
   dure.
3. Le service s’arrête, la musique s’efface. Viennent la récitation et la doua.
4. Le repas commence. Un ou deux ilahis font le lien.
5. Suivent les discours, le gâteau et la takı.
6. Si vous le souhaitez, la piste de danse ouvre.

Le moment religieux se place au mieux avant le repas. Tout le monde est là, et aucune série de
danses n’est interrompue.

## Prière, espaces séparés, cuisine : que demander à la salle ?

L’heure de la prière du soir suit le coucher du soleil. À Stuttgart, le soleil se couche vers 21 h
30 fin juin et vers 16 h 30 peu avant Noël. Consultez le calendrier des prières pour votre date et
prévoyez une pause.

| Sujet | Question à la salle |
|---|---|
| Prière | Y a-t-il une pièce calme et de quoi faire ses ablutions ? |
| Espaces séparés | Avez-vous deux salles ou une cloison, y compris à l’entrée et au vestiaire ? |
| Son | Entend-on la récitation et les annonces des deux côtés ? |
| Service | Des serveuses peuvent-elles s’occuper de l’espace des femmes ? |
| Cuisine | Cuisinez-vous halal, et qui le certifie ? |
| Boissons | La soirée reste-t-elle entièrement sans alcool, au bar aussi ? |

## Qu’écrire sur l’invitation ?

- l’heure de la récitation, en demandant d’être ponctuel
- si femmes et hommes sont assis séparément
- vos souhaits pour la tenue
- si l’on dansera et s’il y aura de l’alcool

La collègue de bureau saura ainsi à quoi s’attendre.

## Quelle question à quelle personne ?

1. **L’imam :** quels documents et combien de témoins faut-il ? Venez-vous aussi dans la salle ?
2. **Les deux familles :** qui récite ? Quelle musique convient ?
3. **Le DJ ou l’animateur :** qui annonce le moment religieux, et comment enchaîne-t-on ?

Chez DJ Veys, Veysel Durmuş récite lui-même le Coran. Il assure aussi la doua, les ilahis,
l’animation et le set de DJ. Vous décidez lors de l’entretien de préparation si l’on dansera.

## Questions fréquentes

### Un mariage religieux est-il valable en Allemagne ?

Pas en droit allemand. Les droits et les devoirs du mariage naissent seulement au Standesamt.

### Combien de temps dure le moment religieux ?

C’est vous qui le fixez. Demandez à la personne qui récite et notez les minutes dans le déroulé. Un
mevlit dure bien plus longtemps qu’une courte récitation suivie d’une doua.

### L’ambiance est-elle au rendez-vous sans alcool ?

Oui. On danse sur des chansons que tous connaissent. Un halay n’a pas besoin de bar.

### Les invités non musulmans peuvent-ils venir ?

Oui, invitez-les sans hésiter. Une annonce dans leur langue leur explique ce qui est récité et les
prévient que le silence dure quelques minutes.
`.trim();

export const islamischeHochzeitEs = `
Aclaren primero tres cosas: cuándo es la cita en el registro civil, qué partes religiosas quieren en
el salón y cómo desean celebrar después. Las dudas de religión las responde su imán. Esta guía les
ayuda con la organización.

## Registro civil y nikah: ¿qué rige en Alemania?

Solo estarán casados ante la ley tras la boda en el Standesamt, el registro civil alemán. Así lo
establece el § 1310 del Código Civil alemán. La boda religiosa se llama nikah, en turco İmam nikâhı.
Por sí sola no tiene efectos en el derecho matrimonial alemán.

Antiguamente, la boda civil tenía que celebrarse primero. Esa norma ya no existe en Alemania desde
el 1 de enero de 2009. Aun así, algunos imanes y mezquitas quieren ver antes el certificado de
matrimonio. Pregunten
pronto.

## ¿Qué partes religiosas caben en la fiesta?

| Parte | ¿Quién la hace? | Aclarar antes |
|---|---|---|
| Recitación del Corán (tilawet) | un hoca (maestro religioso), alguien de la familia o DJ Veys | duración, micrófono propio |
| Dua (oración de súplica) | normalmente la misma persona | idioma y momento |
| İlahi (canto religioso turco) | en vivo o grabado | qué piezas, con saz (laúd turco) o sin él |
| Mevlit (poema sobre el nacimiento del Profeta) | alguien que lo recite con regularidad | duración, en el salón u otro día |
| Nikah | el imán | antes en un círculo pequeño o en el salón |

No hace falta incluirlo todo. Guíense por lo que es habitual en sus familias.

## ¿Qué se desea a una pareja musulmana?

La colección de at-Tirmidhi transmite una bendición con el número 1091: «Barakallahu laka wa baraka
alaika wa yamaa bainakuma fil-jair». En español, más o menos: que Dios te bendiga, derrame sobre ti
su
bendición y los una a ambos en el bien.

En turco, los invitados suelen decir «Allah mübarek etsin» o «Hayırlı olsun». Diyanet, la
presidencia
de Asuntos Religiosos de Turquía, escribe que estas frases expresan el mismo deseo. Qué dua se lee
esa
noche lo decide la familia con el imán.

## ¿Se permite la música en una boda islámica?

Hay distintas opiniones. Diyanet cita tradiciones según las cuales en la boda conviene tocar el def,
un pandero, y cantar. También señala límites, como el alcohol y el exceso. Otros son más estrictos
con
los instrumentos. Pregunten a su imán y decidan después en familia.

Hay tres caminos posibles:

- **Con baile:** tras la dua y la cena suenan ilahi o un saz tranquilo, y más tarde halay (baile en
  fila) y pop.
- **Sin baile:** ilahi, música clásica turca, saz instrumental, discursos y takı (entrega de
  regalos)
  llenan la noche.
- **Por partes:** se baila cuando los mayores se han ido, o en zonas separadas.

## ¿En qué orden transcurre la noche?

1. Llegan los invitados con música instrumental suave.
2. Un anuncio breve en todos los idiomas de los presentes: qué viene ahora y cuánto dura.
3. El servicio se detiene y la música se apaga poco a poco. Siguen la recitación y la dua.
4. Empieza la cena. Uno o dos ilahi enlazan ambas partes.
5. Después vienen discursos, tarta y takı.
6. Si lo desean, se abre la pista.

El mejor momento para la parte religiosa es antes de cenar. Todos están presentes y no hay que
interrumpir ninguna ronda de baile.

## Oración, zonas separadas y cocina: preguntas para el salón

La oración del atardecer depende de la puesta del sol. En Stuttgart, el sol se pone a finales de
junio
hacia las 21:30 y poco antes de Navidad hacia las 16:30. Miren el calendario de oraciones para su
fecha y prevean una pausa.

| Tema | Pregunta al salón |
|---|---|
| Oración | ¿Hay una sala tranquila y un lugar para hacer las abluciones? |
| Zonas separadas | ¿Tienen dos salas o un tabique, también en la entrada y el guardarropa? |
| Sonido | ¿Se oyen la recitación y los anuncios en ambas zonas? |
| Servicio | ¿Pueden trabajar camareras en la zona de mujeres? |
| Cocina | ¿Cocinan halal y quién lo certifica? |
| Bebidas | ¿Será toda la noche sin alcohol, también en la barra? |

## ¿Qué poner en la invitación?

- La hora de la recitación, pidiendo puntualidad
- Si mujeres y hombres se sientan por separado
- Indicaciones sobre la ropa
- Si habrá baile y si habrá alcohol

Así, hasta la compañera de la oficina sabrá qué esperar.

## ¿A quién preguntar qué?

1. **Al imán:** ¿qué documentos necesita y cuántos testigos? ¿Vendrá también al salón?
2. **A las dos familias:** ¿quién recita y qué música les parece bien?
3. **Al DJ o presentador:** ¿quién anuncia la parte religiosa y cómo se continúa?

Con DJ Veys, el propio Veysel Durmuş hace la recitación. También se encarga de la dua, los ilahi, la
presentación y la sesión de DJ. Si se baila o no, lo deciden ustedes en la conversación de
planificación.

## Preguntas frecuentes

### ¿Vale legalmente una boda islámica en Alemania?

En el derecho alemán, no. Los derechos y deberes del matrimonio nacen en el registro civil.

### ¿Cuánto dura la parte religiosa?

Lo deciden ustedes. Pregunten a quien vaya a recitar y anoten los minutos en el programa. Un mevlit
dura bastante más que una recitación corta con dua.

### ¿Habrá ambiente sin alcohol?

Sí. Se baila con canciones que todos conocen. Un halay no necesita barra.

### ¿Pueden asistir invitados no musulmanes?

Invítenlos con gusto. Un breve anuncio en alemán o inglés les explica qué se va a leer y que habrá
unos minutos de
silencio.
`.trim();

/**
 * ⚠️ Kurmancî — zur Prüfung durch einen Muttersprachler markiert, wie die
 * kurdischen Slugs in `src/i18n/routing.ts` und der `islamic`-Namespace in
 * `messages/ku.json`. Auf Kundenwunsch geschrieben statt weiter zurückgestellt;
 * der Vorbehalt steht hier, damit er beim Gegenlesen nicht übersehen wird.
 */
export const islamischeHochzeitKu = `
## Du şahî di şeveke de — û çima ev dilê plansaziyê ye

Daweteke îslamî erkekî datîne ber cotan ku şahiyeke tenê fermî nas nake: divê du hawayên
pir cuda di şeveke de li tenişta hev bijîn. Beşa olî hêminî, baldarî û têgihîştinê dixwaze.
Şahiya piştî wê enerjî, deng û meydaneke govendê ya tijî dixwaze. Herdu bê guman bi hev re
dibin — lê ne bi xwe. Ev pirseke rêza bernameyê ye.

Ji ber vê yekê xeletiya herî pirûbêj ne ya muzîkê ye, lê ya rêxistinê ye: beşa olî û şahî
cuda tên fikirîn, gelek caran cuda tên rezervekirin, û kes bi zelalî ji derbasbûnê berpirs
nîne. Şev tam li wir xera dibe — muzîk di nîvê strana de tê birrîn, mêvan nizanin ka dê
rûnin an na, û piştî duayê salon sar dibe, ji ber ku kes wê dîsa nade tevgerê.

## Kî çi dike: rolan zû zelal bikin

Berî ku behsa demjimêran bê kirin, lîsteyeke sade ya kî kîjan beşê digire dest bêtir kêrhatî ye:

| Erk | Bi gelemperî kî dike | Divê zû zelal be |
|---|---|---|
| Tilaweta Qur’anê | Mele, kesek ji malbatê — an DJ/pêşkêşvan bi xwe, eger bixwîne | Bi rastî kî, û çiqas dirêj |
| Dua | Bi piranî heman kesê ku tilawetê dixwîne | Cihê wê di rêzê de, ne “berî xwarinê carekê” |
| Îlahî | Zindî tê gotin an ji tomarê | Zindî an playback, bi saz an bê saz |
| Daxuyanî û derbasbûn | Pêşkêşî | Bi kîjan zimanan, û kî salonê dîsa dide tevgerê |
| Teknîka beşa olî | Deng û ronahî | Mîkrofona serbixwe, ast, bê efekt |

Rêza çaremîn ya herî zêde tê ji bîr kirin û ya herî diyarker e. Tilawetek ku berî wê
daxuyaniyeke ji her kesî re fêmbar nehatibe kirin, beşek ji mêvanan bêamade digire — û
salonek ku nîvê wê hîn li ber bûfeyê ye, wê kêliyê nade heqê wê.

## Rêzika ku di pratîkê de xwe îspat kiriye

Rêzikeke mecbûrî tune ye, û malbat cuda cuda dikin. Lê ya ku di pratîkê de her carê xurt
derdikeve: beşa olî **di destpêka şevê de**, berî xwarinê, ne di navbera du gerên govendê de.

Sê sedemên pratîkî hene. Ya yekem, mêvan hemû hazir in û hîn bala wan heye. Ya duyem, asta
dengê şevê wê demê jixwe nizm e, ango derbasbûn biçûk e. Ya sêyem — û ya herî girîng —
piştî wê divê enerjî tenê hilkişe. Kesê ku beşa olî datîne nav gerek govendê ya berdewam,
wê gerê dibirre û neçar dimîne cara duyem hewayê ji nû ve ava bike.

## Teknîk: cudahiya di navbera bihîstin û fêmkirinê de

Ji bo beşa olî qaîdeyên teknîkî yên cuda hene. Ew ne balkêş in, lê li ser wan pazar nabe:

- **Mîkrofoneke serbixwe**, bi rêkûpêk hatiye eyarkirin — ne ya destan a ku pêşkêşvan bi
  tesadufî di dest de ye.
- **Bê deng-vegerandin, bê efekt.** Tiştê ku li ser dengekî di seta govendê de xweş e,
  tilawetê zehmettir dike ku bê fêmkirin.
- **Astek diyar nizmtir** ji seta govendê — armanc têgihîştin e li seranserê salonê, ne
  bilindahiya dengê.
- **Ast di kontrola dengî de tê eyarkirin**, ne di wê kêliyê de. Kesê ku di dema tilawetê de
  destê xwe dide ser eyaran, dereng maye.

## Muzîk: berî çi, piştî çi

Muzîka berî beşa olî divê nizm, enstrumantal û bêdeng be — nayê birrîn, hêdî hêdî tê
nizmkirin. Nizmbûneke paqij a çend saniyan cudahiya di navbera derbasbûn û birrînê de ye.

Piştî duayê gaveke navîn ji lêdana rasterast a muzîka govendê çêtir dixebite. Îlahî — zindî,
li ser daxwazê bi sazê — tam ew gav e: hîn ne şahî, êdî ne îbadet. Kesê ku vê blokê derbas
dike, ji salonê dixwaze ku di saniyeyekê de hawayê xwe biguhere, û ev kêm caran dibe.

Türk Sanat Müziği ji ber heman sedemê ji beşa xwarinê re dibe: têra sohbetê aram, lê ne
tiştekî bêqîmet.

## Bê alkol şahî kirin — pirseke ku ne pirs e

Gelek cot dipirsin ka şahiyeke bê alkol “zehmettir tê hawayê”. Ezmûna ji civata alman-tirk,
ku li wir ev tiştekî asayî ye, bi zelalî dibêje na. Meydana govendê bi repertuwar, bi
demjimêr û bi pêşkêşiyê radiweste — ne bi bar. Kesê ku berevajiyê wê dibêje, bi piranî
pirsgirêka repertuwarê heye, ne ya vexwarinê.

## Pirzimanî: cihê ku hawa lê çêdibe an lê winda dibe

Di lîsteyeke mêvanan a ji du cîhanên zimanî de, pêşkêşî bi giranî diyar dike ka her kes xwe
muxatab hîs dike an na. Girîng ne ew e ku her hevok du caran bê gotin, lê ew e ku **herdu
kom bizanin di wê kêliyê de çi diqewime** — nemaze berî beşa olî. Daxuyaniyeke ku komeke
mêvanan bi awayekî pratîk li derve dihêle, hawayê bi awayekî berbiçav kêm dike, muzîk çiqas
baş be jî.

## Pênc xeletiyên ku dubare dibin

1. **Ji bo tilawet û duayê demeke sabit tune** — tenê “berî xwarinê” ya nezelal.
2. **Du pêşkêşkerên cuda bêyî rêzeke bernameyê ya hevpar**, her yek bi têgihîştina xwe ya
   demjimêrê.
3. **Muzîk tê birrîn li şûna ku hêdî bê nizmkirin**, ku derbasbûnê hişk û bêhemdî bêrêz
   dike.
4. **Di navbera dua û meydana govendê de gaveke navîn tune**, ji ber vê yekê salon sekinî
   dimîne.
5. **Asta tilawetê di wê kêliyê de tê lêgerîn** li şûna ku di kontrola dengî de bê diyarkirin.

## Ev ji bo hilbijartina pêşkêşkerî çi tê wateyê

Pirsa diyarker a ji pêşkêşkerekî re ne “tu muzîka tirkî jî lê didî?” ye, lê ev e: **kî
derbasbûnê digire ser xwe?** Eger tilawet, dua, îlahî, pêşkêşî û seta DJ ji yek destî bên,
hevrêzkirina çend bernameyên demê ji holê radibe — û bi wê re çavkaniya xeletiyê ya herî
pirûbêj a şevê jî.

Li cem DJ Veys ev pêkhate bi rastî di destê yek kesî de ne: tilaweta Qur’anê Veysel Durmuş
bi xwe dixwîne, îlahî zindî tê lêdan, pêşkêşî bi almanî, tirkî û îngilîzî tê kirin, û seta
DJ jî heman kes digire dest. Rêzeke nimûne ya berfireh bi demjimêran li ser rûpela daweta
îslamî heye.

## Encam

Daweteke îslamî ne rewşeke taybet e ku tawîzên taybet dixwaze — ew şeveke bi du beşan e ku
li şûna du rezervasyonên cuda yek rêza bernameyê ya bifikirî dixwaze. Kesê ku beşa olî zû
datîne, teknîka wê pêşî amade dike û derbasbûnê bi zanebûn ava dike, herduyan bi qalîteya
tam distîne: çarçoveyeke bi rûmet û meydaneke govendê ya tijî.
`.trim();

/**
 * Arabisch. Zusammen mit tr/ku die einzige Sprache, in der dieser Artikel
 * überhaupt erscheint (siehe `restrictToLocales` unten).
 *
 * ⚠️ Zur Prüfung durch einen Muttersprachler markiert — derselbe Vorbehalt
 * wie beim kurdischen Text darüber.
 */
export const islamischeHochzeitAr = `
## حفلان في أمسية واحدة — ولماذا هذا هو جوهر التخطيط

يضع الزفاف ذو الطابع الإسلامي أمام العروسين مهمةً لا يعرفها حفل مدني بحت: أن يتعايش
مزاجان مختلفان تمامًا في أمسية واحدة. الجزء الديني يطلب الهدوء والانتباه ووضوح الكلمة.
أما الاحتفال الذي يليه فيطلب الطاقة وعلوّ الصوت وحلبة رقص ممتلئة. والجمع بين الاثنين ممكن
بلا شك — لكنه لا يحدث من تلقاء نفسه. إنها مسألة برنامج.

ولهذا فإن أكثر أخطاء التخطيط شيوعًا ليس خطأً موسيقيًا بل خطأ تنظيميًا: يُفكَّر في الجزء
الديني وفي الحفل كلٌّ على حدة، وكثيرًا ما يُحجزان من جهتين مختلفتين، ولا أحد مسؤول صراحةً
عن الانتقال بينهما. وهناك تحديدًا تنقلب الأمسية — تنقطع الموسيقى في منتصف الأغنية، ولا
يدري الضيوف أيبقون جالسين أم لا، وبعد الدعاء تجمد القاعة لأن لا أحد يعيدها إلى الحركة.

## من يفعل ماذا: احسموا الأدوار مبكرًا

قبل الحديث عن التوقيتات، تُجدي قائمةٌ بسيطة تحدّد من يتولّى أيّ جزء:

| المهمة | من يتولّاها عادةً | ما ينبغي حسمه مبكرًا |
|---|---|---|
| تلاوة القرآن الكريم | شيخ أو أحد أفراد العائلة — أو الـ DJ/المقدّم نفسه إن كان يتلو | من بالضبط، وكم تستغرق |
| الدعاء | غالبًا الشخص نفسه الذي يتلو | موضعه في البرنامج، لا "قبل العشاء في وقت ما" |
| الأناشيد | أداء حيّ أو تشغيل من تسجيل | حيّ أم مسجّل، بمصاحبة الساز أم بدونها |
| الإعلانات والانتقالات | التقديم | بأي اللغات، ومن يعيد القاعة إلى الحركة |
| تقنية الجزء الديني | الصوت والإضاءة | ميكروفون مخصّص، مستوى الصوت، بلا مؤثرات |

الصف الرابع هو الأكثر عرضةً للإغفال، وهو الأكثر تأثيرًا في النتيجة. فالتلاوة التي تبدأ دون
إعلان مسبق يفهمه الجميع تباغت جزءًا من الضيوف — وقاعةٌ لا يزال نصف مَن فيها واقفًا عند
البوفيه لا تُعطي تلك اللحظة حقّها.

## الترتيب الذي أثبت نفسه عمليًا

لا يوجد ترتيب مُلزِم، والعائلات تتعامل مع الأمر بطرق مختلفة. لكن ما يثبت متانته مرة بعد
مرة في الواقع العملي هو هذا: الجزء الديني **في وقت مبكر من الأمسية**، قبل العشاء، لا بين
جولتَي رقص.

وهناك ثلاثة أسباب عملية لذلك. أولًا، الضيوف حاضرون بكامل عددهم وما زالوا منتبهين. ثانيًا،
مستوى صوت الأمسية في تلك الساعة منخفض أصلًا، فيكون الانتقال طفيفًا. ثالثًا — وهذه أهم نقطة
— لا يبقى أمام الطاقة بعدها إلا أن ترتفع. أما من يضع الجزء الديني في منتصف جولة رقص جارية
فهو يقطعها، ويضطر إلى بناء الأجواء من جديد مرة ثانية.

## التقنية: الفرق بين أن يُسمع وأن يُفهم

يخضع الجزء الديني لقواعد تقنية غير تلك التي يخضع لها بقية الأمسية، وهي قواعد غير لافتة
لكنها غير قابلة للتفاوض:

- **ميكروفون مخصّص له**، مضبوط المستوى بدقة، لا الميكروفون اليدوي الذي يصادف أنه في يد
  المقدّم.
- **بلا صدى وبلا مؤثرات.** فما يُجمّل الصوت في فقرة الرقص يجعل التلاوة أصعب على الفهم.
- **مستوى صوت أخفض بوضوح** من فقرة الرقص — فالهدف هو الوضوح في كل أرجاء القاعة، لا علوّ
  الصوت.
- **يُضبط المستوى في اختبار الصوت**، لا في اللحظة نفسها. ومن يمدّ يده إلى الأزرار أثناء
  التلاوة فقد تأخّر.

## الموسيقى: ماذا قبل وماذا بعد

الموسيقى التي تسبق الجزء الديني ينبغي أن تكون خافتة وآلية وغير متطفّلة — ويُخفَت صوتها تدريجيًا
حتى يختفي، ولا تُقطع. فتلاشٍ نظيف على مدى ثوانٍ قليلة هو الفرق بين انتقال وبين قطع.

وبعد الدعاء تنجح خطوة وسيطة أكثر من القفز مباشرة إلى موسيقى الرقص. والأناشيد — تُؤدّى
حيّة، وبمصاحبة الساز عند الرغبة — هي تلك الخطوة الوسيطة بالضبط: لم تعد لحظة ابتهال،
ولم تصبح حفلًا بعد. ومن يتخطّى هذه الفقرة يطلب من القاعة أن تغيّر حالها في ثانية واحدة، وهذا نادرًا
ما ينجح.

والموسيقى التركية الكلاسيكية (Türk Sanat Müziği) تناسب فترة العشاء للسبب نفسه: هادئة بما
يكفي للأحاديث، لكنها ليست موسيقى اعتباطية.

## احتفال بلا كحول — سؤال ليس سؤالًا في الحقيقة

يسأل كثير من العرسان إن كان الحفل الخالي من الكحول "أصعب في إشعال الأجواء". والتجربة في
الوسط الألماني التركي، حيث هذا هو الوضع الطبيعي، تقول لا بوضوح. فحلبة الرقص تعيش على
الذخيرة الموسيقية وعلى التوقيت وعلى التقديم — لا على البار. ومن يزعم العكس فمشكلته غالبًا
في الذخيرة الموسيقية لا في المشروبات.

## تعدّد اللغات: النقطة التي تُصنع عندها الأجواء أو تُفقد

مع قائمة ضيوف قادمة من عالمَين لغويَّين، يقرّر التقديم إلى حدّ كبير ما إذا كان الجميع
يشعرون بأنهم مقصودون بالكلام. والمهم ليس أن تُقال كل جملة مرتين، بل أن **تعرف المجموعتان
كلتاهما ما الذي يحدث في تلك اللحظة** — وخصوصًا قبل الجزء الديني. فالإعلان الذي يستبعد
عمليًا مجموعة كاملة من الضيوف يُفقد الأمسية أجواءها بشكل ملموس، مهما كانت الموسيقى جيدة.

## الأخطاء الخمسة التي تتكرّر

1. **لا وقت ثابت للتلاوة والدعاء** — بل مجرد عبارة غامضة: "قبل العشاء".
2. **مزوّدا خدمة منفصلان بلا برنامج مشترك**، لكلٍّ منهما تصوّره الخاص عن التوقيت.
3. **قطع الموسيقى بدل خفضها تدريجيًا**، وهو ما يجعل الانتقال حادًّا ويُظهره قليل
   الاحترام من دون قصد.
4. **غياب خطوة وسيطة بين الدعاء وحلبة الرقص**، فتبقى القاعة جامدة في مكانها.
5. **البحث عن مستوى صوت التلاوة في اللحظة نفسها** بدل تحديده في اختبار الصوت.

## ماذا يعني هذا عند اختيار مزوّد الخدمة

السؤال الحاسم الذي يُطرح على أي مزوّد ليس "هل تشغّل موسيقى تركية أيضًا؟"، بل: **من يتولّى
الانتقال؟** فإذا جاءت التلاوة والدعاء والأناشيد والتقديم وفقرة الـ DJ من جهة واحدة، سقطت
الحاجة إلى التنسيق بين عدة جداول زمنية — وسقط معها أكثر مصادر الخطأ شيوعًا في الأمسية.

وعند DJ Veys تجتمع هذه المكوّنات فعليًا في شخص واحد: القرآن الكريم يتلوه فيسيل دورموش
(Veysel Durmuş) بنفسه، والأناشيد تُؤدّى حيّة، والتقديم بالألمانية والتركية والإنجليزية، والشخص نفسه
يتولّى فقرة الـ DJ بعد ذلك. أما نموذج برنامج مفصّل بالتوقيتات فتجدونه في صفحة الزفاف
الإسلامي.

## الخلاصة

الزفاف ذو الطابع الإسلامي ليس حالة استثنائية تفرض تنازلات خاصة — إنه أمسية من جزأين تحتاج
إلى برنامج واحد مدروس بدل حجزين منفصلين. فمن يضع الجزء الديني مبكرًا، ويجهّز تقنيته سلفًا،
ويصوغ الانتقال بوعي، يحصل على الاثنين بكامل جودتهما: إطار يليق بالمناسبة، وحلبة رقص
ممتلئة.
`.trim();

export const islamischeHochzeitPost: BlogPost = {
  id: 'islamische-hochzeit-planen',
  slug: 'islamische-hochzeit-planen',
  category: 'islamische-hochzeit',
  type: 'guide',
  status: 'published',
  publishedAt: '2026-07-31',
  updatedAt: '2026-08-27',
  tags: ['islamische-hochzeit', 'ablauf', 'dua', 'ilahi', 'planung'],
  readingTimeMinutes: 4,
  /**
   * Kein `restrictToLocales` mehr: Der Kunde hat die religiös geprägte Ebene
   * am 2026-08-27 für alle acht Sprachen freigegeben (Begründung bei
   * `ISLAMIC_SUPPORTED_LOCALES` in `src/content/islamic.ts`). Die deutschen,
   * englischen, niederländischen, französischen und spanischen Bodies unten
   * standen die ganze Zeit geschrieben da — genau dafür wurden sie behalten
   * statt gelöscht.
   */
  links: ['/islamische-hochzeit', '/ablauf', '/anfrage'],
  relatedAnswers: ['islamic-wedding-dj', 'who-recites', 'quran-and-modern-party', 'dua-in-program'],
  relatedPosts: ['tuerkische-hochzeit-ablauf-musik-timing', 'hochzeits-timeline-musterablauf'],
  translations: {
    de: {
      title: 'Islamische Hochzeit planen: Nikah, Dua, Musik und Ablauf',
      updatedAt: '2026-12-31',
      excerpt:
        'Klären Sie zuerst drei Dinge: den Termin beim Standesamt, die religiösen Teile im Saal und die Art der Feier danach. Mit Segenswunsch für das Brautpaar, Reihenfolge des Abends und Fragenliste.',
      body: islamischeHochzeitDe,
      seo: {
        metaTitle: 'Islamische Hochzeit planen: Nikah, Dua, Musik | DJ Veys',
        metaDescription:
          'Islamische Hochzeit planen: Standesamt und Nikah, Rezitation und Dua im Saal, Musik, getrennte Bereiche und Fragen an Imam, Saal und DJ.',
      },
      sources: [
        { label: 'Bürgerliches Gesetzbuch (BGB), § 1310', url: 'https://www.gesetze-im-internet.de/bgb/__1310.html', checkedAt: '2026-12-31' },
        { label: 'Deutscher Bundestag, Wissenschaftliche Dienste (2017)', url: 'https://www.bundestag.de/resource/blob/529868/52a8aee8abbd4e4a6ebf7b4eabeb89b8/WD-10-044-17-pdf-data.pdf', checkedAt: '2026-12-31' },
        { label: 'Diyanet, Hadislerle İslam, Band 4, Kapitel zur Hochzeit ab Seite 71 (türkisch)', url: 'https://hadislerleislam.diyanet.gov.tr/sayfa.php?CILT=4&SAYFA=71', checkedAt: '2026-12-31' },
        { label: 'Daily Hadith Online: Segenswunsch für Brautpaare, Tirmidhi 1091 (englisch)', url: 'https://www.abuaminaelias.com/dailyhadithonline/2019/06/03/dua-newly-wed-couple/', checkedAt: '2026-12-31' },
      ],
    },
    tr: {
      slug: 'islami-dugun-planlama',
      title: 'Almanya’da dini düğün planlamak: nikâh, Kur’an, dua ve ilahi',
      updatedAt: '2026-12-31',
      excerpt:
        'Resmi evlilik Almanya’da yalnızca Standesamt’ta kurulur; imam nikâhı bunun yerine geçmez. Salon akşamında dini bölümün yerini, oturma düzenini ve sonrasında müzik olup olmayacağını önceden kararlaştırın.',
      body: islamischeHochzeitTr,
      seo: {
        metaTitle: 'Almanya’da İslami Düğün: Nikâh, Kur’an, İlahi | DJ Veys',
        metaDescription:
          'Standesamt ve imam nikâhı, Kur’an, dua, ilahi, haremlik selamlık ve “düğünde müzik caiz mi” sorusu. Dini bölümden kutlamaya geçiş için plan.',
      },
      sources: [
        { label: 'Bürgerliches Gesetzbuch (BGB), § 1310', url: 'https://www.gesetze-im-internet.de/bgb/__1310.html', checkedAt: '2026-12-31' },
        { label: 'Deutscher Bundestag, Wissenschaftliche Dienste (2017)', url: 'https://www.bundestag.de/resource/blob/529868/52a8aee8abbd4e4a6ebf7b4eabeb89b8/WD-10-044-17-pdf-data.pdf', checkedAt: '2026-12-31' },
        { label: 'Diyanet, Hadislerle İslam, Cilt 4, 71. sayfadan başlayan düğün bölümü', url: 'https://hadislerleislam.diyanet.gov.tr/sayfa.php?CILT=4&SAYFA=71', checkedAt: '2026-12-31' },
        { label: 'Daily Hadith Online: Tirmizî 1091 (İngilizce)', url: 'https://www.abuaminaelias.com/dailyhadithonline/2019/06/03/dua-newly-wed-couple/', checkedAt: '2026-12-31' },
      ],
    },
    en: {
      slug: 'planning-an-islamic-wedding',
      title: 'Planning an Islamic wedding: nikah, dua, music and running order',
      updatedAt: '2026-12-31',
      excerpt:
        'Settle three things first: the register office date, the religious parts in the hall and how you celebrate afterwards. With a blessing for the couple, an order for the evening and questions to ask.',
      body: islamischeHochzeitEn,
      seo: {
        metaTitle: 'Islamic Wedding Planning: Nikah and Dua | DJ Veys',
        metaDescription:
          'Planning an Islamic wedding in Germany: register office and nikah, recitation and dua in the hall, music, separate areas and questions to ask.',
      },
      sources: [
        { label: 'German Civil Code (BGB), section 1310 (German)', url: 'https://www.gesetze-im-internet.de/bgb/__1310.html', checkedAt: '2026-12-31' },
        { label: 'German Bundestag, research services, 2017 (German)', url: 'https://www.bundestag.de/resource/blob/529868/52a8aee8abbd4e4a6ebf7b4eabeb89b8/WD-10-044-17-pdf-data.pdf', checkedAt: '2026-12-31' },
        { label: 'Diyanet, Hadislerle İslam, volume 4, chapter on weddings from page 71 (Turkish)', url: 'https://hadislerleislam.diyanet.gov.tr/sayfa.php?CILT=4&SAYFA=71', checkedAt: '2026-12-31' },
        { label: 'Daily Hadith Online: blessing for newlyweds, Tirmidhi 1091', url: 'https://www.abuaminaelias.com/dailyhadithonline/2019/06/03/dua-newly-wed-couple/', checkedAt: '2026-12-31' },
      ],
    },
    nl: {
      slug: 'islamitische-bruiloft-plannen',
      title: 'Islamitische bruiloft plannen: nikah, dua, muziek en verloop',
      updatedAt: '2026-12-31',
      excerpt:
        'Regel eerst drie dingen: de datum van het burgerlijk huwelijk, de religieuze onderdelen in de zaal en het soort feest daarna. Met zegenwens, volgorde van de avond en vragenlijst.',
      body: islamischeHochzeitNl,
      seo: {
        metaTitle: 'Islamitische bruiloft plannen: nikah en dua | DJ Veys',
        metaDescription:
          'Islamitische bruiloft plannen: burgerlijk huwelijk en nikah, recitatie en dua in de zaal, muziek, gescheiden ruimtes en vragen aan imam en zaal.',
      },
      sources: [
        { label: 'Duits Burgerlijk Wetboek (BGB), § 1310', url: 'https://www.gesetze-im-internet.de/bgb/__1310.html', checkedAt: '2026-12-31' },
        { label: 'Duitse Bondsdag, wetenschappelijke dienst (2017)', url: 'https://www.bundestag.de/resource/blob/529868/52a8aee8abbd4e4a6ebf7b4eabeb89b8/WD-10-044-17-pdf-data.pdf', checkedAt: '2026-12-31' },
        { label: 'Diyanet, Hadislerle İslam, deel 4, hoofdstuk over het huwelijk vanaf pagina 71 (Turks)', url: 'https://hadislerleislam.diyanet.gov.tr/sayfa.php?CILT=4&SAYFA=71', checkedAt: '2026-12-31' },
        { label: 'Daily Hadith Online: zegenwens voor bruidsparen, Tirmidhi 1091 (Engels)', url: 'https://www.abuaminaelias.com/dailyhadithonline/2019/06/03/dua-newly-wed-couple/', checkedAt: '2026-12-31' },
      ],
    },
    fr: {
      slug: 'organiser-un-mariage-musulman',
      title: 'Organiser un mariage musulman : nikah, doua, musique et déroulé',
      updatedAt: '2026-12-31',
      excerpt:
        'Réglez d’abord trois points : le rendez-vous à l’état civil, les moments religieux dans la salle et le type de fête qui suit. Avec les vœux aux mariés, l’ordre de la soirée et les questions à poser.',
      body: islamischeHochzeitFr,
      seo: {
        metaTitle: 'Mariage musulman : nikah, doua, musique | DJ Veys',
        metaDescription:
          'Organiser un mariage musulman : état civil et nikah en Allemagne, récitation et doua en salle, musique, espaces séparés et questions à poser.',
      },
      sources: [
        { label: 'Code civil allemand (BGB), § 1310 (en allemand)', url: 'https://www.gesetze-im-internet.de/bgb/__1310.html', checkedAt: '2026-12-31' },
        { label: 'Bundestag allemand, services scientifiques, 2017 (en allemand)', url: 'https://www.bundestag.de/resource/blob/529868/52a8aee8abbd4e4a6ebf7b4eabeb89b8/WD-10-044-17-pdf-data.pdf', checkedAt: '2026-12-31' },
        { label: 'Diyanet, Hadislerle İslam, tome 4, chapitre sur le mariage à partir de la page 71 (en turc)', url: 'https://hadislerleislam.diyanet.gov.tr/sayfa.php?CILT=4&SAYFA=71', checkedAt: '2026-12-31' },
        { label: 'Daily Hadith Online : invocation pour les mariés, Tirmidhi 1091 (en anglais)', url: 'https://www.abuaminaelias.com/dailyhadithonline/2019/06/03/dua-newly-wed-couple/', checkedAt: '2026-12-31' },
      ],
    },
    es: {
      slug: 'organizar-una-boda-islamica',
      title: 'Cómo organizar una boda islámica: nikah, dua, música y programa',
      updatedAt: '2026-12-31',
      excerpt:
        'Aclaren primero tres cosas: la cita en el registro civil alemán, las partes religiosas en el salón y el tipo de fiesta posterior. Con bendición para los novios, orden de la noche y preguntas.',
      body: islamischeHochzeitEs,
      seo: {
        metaTitle: 'Boda islámica: nikah, dua y música | DJ Veys',
        metaDescription:
          'Organizar una boda islámica: registro civil y nikah, recitación y dua en el salón, música, zonas separadas y preguntas para el imán, el salón y el DJ.',
      },
      sources: [
        { label: 'Código Civil alemán (BGB), § 1310', url: 'https://www.gesetze-im-internet.de/bgb/__1310.html', checkedAt: '2026-12-31' },
        { label: 'Parlamento Federal alemán, Servicios Científicos, 2017 (en alemán)', url: 'https://www.bundestag.de/resource/blob/529868/52a8aee8abbd4e4a6ebf7b4eabeb89b8/WD-10-044-17-pdf-data.pdf', checkedAt: '2026-12-31' },
        { label: 'Diyanet, Hadislerle İslam, tomo 4, capítulo sobre la boda desde la página 71 (en turco)', url: 'https://hadislerleislam.diyanet.gov.tr/sayfa.php?CILT=4&SAYFA=71', checkedAt: '2026-12-31' },
        { label: 'Daily Hadith Online: bendición para los recién casados, Tirmidhi 1091 (en inglés)', url: 'https://www.abuaminaelias.com/dailyhadithonline/2019/06/03/dua-newly-wed-couple/', checkedAt: '2026-12-31' },
      ],
    },
    ku: {
      slug: 'plansaziya-daweta-islami',
      title: 'Plansaziya daweta îslamî: rêza bernameyê, dua û şahî di şeveke de',
      excerpt:
        'Daweteke îslamî şeveke bi du beşan e — çarçoveya olî û şahiya piştî wê. Ev rêbername nîşan dide kîjan rêzik xwe îspat dike, beşa olî çi teknîkê dixwaze û kîjan pênc xeletî her carê dubare dibin.',
      body: islamischeHochzeitKu,
      seo: {
        metaTitle: 'Plansaziya daweta îslamî: rêz & dua | DJ Veys',
        metaDescription:
          'Tilaweta Qur’anê, dua û şahî di şeveke de plansaz bikin: rêzika ku dixebite, teknîka beşa olî û pênc xeletiyên herî pirûbêj.',
      },
    },
    ar: {
      slug: 'takhtit-zafaf-islami',
      title: 'تخطيط الزفاف الإسلامي: البرنامج والدعاء والحفل في أمسية واحدة',
      excerpt:
        'الزفاف ذو الطابع الإسلامي أمسية من جزأين — الإطار الديني والاحتفال الذي يليه. يوضّح هذا الدليل الترتيب الذي أثبت نفسه عمليًا، والتقنية التي يحتاجها الجزء الديني، والأخطاء الخمسة التي تتكرّر في كل مرة.',
      body: islamischeHochzeitAr,
      seo: {
        metaTitle: 'تخطيط زفاف إسلامي: البرنامج والدعاء | DJ Veys',
        metaDescription:
          'تلاوة القرآن الكريم والدعاء والحفل في أمسية واحدة: الترتيب الذي أثبت نفسه عمليًا، وتقنية الجزء الديني، والأخطاء الخمسة الأكثر شيوعًا.',
      },
    },
  },
};
