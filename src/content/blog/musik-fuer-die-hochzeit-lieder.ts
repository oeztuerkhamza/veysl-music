import type { BlogPost } from './types';

/**
 * Primary keyword (DE): "lieder bei hochzeit" (Keyword Planner 5 000/Monat) /
 * "musik für die hochzeit" (500/Monat, fünf Varianten) — siehe
 * docs/SEO-KEYWORD-MAP.md §00, wo dieser Cluster als einzige Lücke ohne Seite stand.
 *
 * Herkunft der Titel: Keine Liste hier ist eine Statistik und keine behauptet,
 * „die meistgespielten" zu sein. Jeder Titel stammt aus mindestens einer öffentlichen
 * Hochzeits-/Halay-Liste (Recherche 2026-10-27: Milliyet-Halayliste, Spotify-
 * Hochzeitsplaylist-Auswertung via log.com.tr, Holzschuh „Deutsche Party-Hits",
 * kuechenfibel.de) oder ist ein allgemein dokumentiertes Volkslied. Interpreten
 * stehen nur dort, wo die Zuordnung belegt ist — bei Volksliedern steht „trad." oder
 * „traditionell“.
 * Veysel soll die Listen gegen seine eigenen Sets prüfen; danach dürfen sie als
 * „aus unseren Sets" formuliert werden, vorher nicht (.claude/BRAND-FACTS.md).
 *
 * Keine Liedtexte, nur Titel und Interpreten.
 */
export const musikHochzeitDe = `
Auf einer türkischen Hochzeit gehören Halay, Oyun Havası, Roman Havası und türkischer Pop dazu, auf
einer kurdischen der Govend, auf einer deutschen Schlager und Pop zum Mitsingen. Die drei Listen
nennen bekannte Titel und den Moment, zu dem sie passen. Es sind Vorschläge zum Auswählen, keine
Rangliste.

## Türkische Hochzeitslieder: zehn Klassiker

| Titel | Interpret | Passender Moment |
|---|---|---|
| Yüksek Yüksek Tepelere | traditionell | Kına-Abend, beim Henna-Ritual |
| Damat Halayı | traditionell | Halay für den Bräutigam |
| Halayımız Bitmesin | Yurtseven Kardeşler | Halay |
| Kara Üzüm Habbesi | Kardeş Türküler | Halay |
| Erik Dalı | traditionell, Gaziantep | Oyun Havası, früh am Abend |
| Ankara’nın Bağları | Ankaralı Coşkun | Oyun Havası |
| Misket | traditionell, Ankara | Oyun Havası |
| Kasap Havası | traditionell, Thrakien | Reihentanz zwischen zwei Halays |
| Rakkas | Sezen Aksu | Pop für alle Generationen |
| Gül Döktüm Yollarına | Tarkan | Pop |

Halay ist der Reihentanz, bei dem sich alle an den Händen oder am kleinen Finger halten. Oyun Havası
tanzt man allein oder zu zweit mit erhobenen Armen. Roman Havası ist schnell und kommt aus der Musik
der Roma. Mehr dazu steht im Ratgeber zu Davul-Zurna, Halay und Roman Havası.

## Welche Musik passt zu Einzug, Takı und Torte?

| Moment | Was gut funktioniert | Darauf achten |
|---|---|---|
| Abholung der Braut | Davul und Zurna, danach ein langsames Lied zum Abschied | den Nachbarn Bescheid sagen |
| Einzug in den Saal | ein Lied, das sofort erkennbar ist | dem DJ die Startsekunde nennen |
| Essen | Türk Sanat Müziği, ruhiger Pop, Saz | leise genug für Gespräche |
| Takı | Instrumentalmusik, zum Beispiel Klavier oder Saz | Namen müssen zu verstehen sein |
| Torte | ein kurzes, fröhliches Lied | Startzeichen mit der Küche absprechen |
| Letztes Lied | etwas, das alle zusammen singen | die Endzeit des Saals kennen |

## Kurdische Hochzeitslieder: acht Titel für den Govend

| Titel | Interpret | Passender Moment |
|---|---|---|
| Delilo | traditionell, u. a. İzzet Yıldızhan | erster Govend, öffnet die Tanzfläche |
| Şemame (Sexanî) | traditionell, u. a. İbrahim Tatlıses | schneller Govend |
| Lorke Lorke | Beşir Kaya | Halay und Govend |
| Le Buke | Rojda | Einzug oder Govend |
| Zer Mircan | Agire Jiyan | Govend |
| Şilele | Servet Kocakaya | Govend |
| Midigo Me | Maral | Govend |
| Govenda Azadî | Şivan Perwer | später am Abend |

Kurdische Hochzeitsmusik ist stark von der Region geprägt. Ein Govend aus Amed klingt anders als
einer aus Serhat oder Behdinan. Schreiben Sie dem DJ deshalb, aus welcher Gegend die Familie kommt.

## Deutsche Hochzeitslieder: zehn Titel zum Mitsingen

| Titel | Interpret | Passender Moment |
|---|---|---|
| Atemlos durch die Nacht | Helene Fischer | Haupttanzphase |
| Die immer lacht | Stereoact feat. Kerstin Ott | Haupttanzphase |
| Hulapalu | Andreas Gabalier | Haupttanzphase |
| Cordula Grün | Josh. | Haupttanzphase |
| Ein Stern (der deinen Namen trägt) | DJ Ötzi & Nik P. | Schlager |
| Skandal im Sperrbezirk | Spider Murphy Gang | 80er |
| 99 Luftballons | Nena | 80er |
| Major Tom (völlig losgelöst) | Peter Schilling | 80er |
| Tage wie diese | Die Toten Hosen | später Abend |
| Auf uns | Andreas Bourani | gemeinsamer Moment oder letztes Lied |

## Wie mischt man die Musik auf einer deutsch-türkischen Hochzeit?

- **In Blöcken spielen.** Drei Halays, dann vier deutsche Lieder, dann türkischer Pop. Ein einzelnes
  fremdes Lied leert die Fläche eher, als dass es verbindet.
- **Mit Pop überleiten.** Tarkan kennen viele auch auf der deutschen Seite.
- **Kurz erklären.** Ein Satz in beiden Sprachen vor dem ersten Halay genügt, damit sich auch die
  Kollegen aus dem Büro trauen.
- **Beide Familien fragen.** Drei Lieder von jeder Seite, die auf keinen Fall fehlen dürfen, reichen
  als Grundlage.

## So geben Sie Ihre Liste an den DJ weiter

1. Zu jedem Titel einen Link, weil es von vielen Liedern mehrere Fassungen gibt.
2. Feste Momente getrennt aufschreiben: Einzug, erster Tanz, Torte, Schluss.
3. Eine zweite Liste mit Liedern, die nicht laufen sollen.
4. Spätestens zwei bis drei Wochen vor der Feier schicken.

## Häufige Fragen

### Welches Lied läuft beim Kına-Abend?

Sehr oft Yüksek Yüksek Tepelere, während die Braut mit dem Henna in der Mitte sitzt. Danach wird die
Musik schneller, und es wird getanzt.

### Wie viele Lieder sollten wir uns wünschen?

Zwanzig bis vierzig genügen, davon höchstens zehn als Muss. So bleibt Platz für das, was am Abend
gut ankommt.

### Spielt ein DJ auch Lieder, die er nicht kennt?

Mit etwas Vorlauf ja. Schicken Sie den Link mit der Wunschliste mit, dann kann er den Titel besorgen
und vorher anhören.
`.trim();

export const musikHochzeitTr = `
Listeyi türe göre değil, akşamın anlarına göre yapın: giriş, yemek, takı, halay, ilk dans, pasta ve
kapanış. Her an için birkaç örnek yeter. Aşağıdaki parçalar seçmeniz için öneridir, sıralama ya da
istatistik değildir.

## Gelin alma ve çıkış için hangi şarkılar?

Kapıda kısa ve sokakta duyulan parçalar gerekir. Varışta hareketli, vedalaşmada yavaş müzik olsun.

- Damat Halayı – anonim
- Erik Dalı – anonim
- Ankara’nın Bağları – Ankaralı Coşkun
- Yüksek Yüksek Tepelere – anonim

Sık görülen hata: hüzünlü parçanın kuşak bağlanırken bitmeden kesilmesi. Başlatma işaretini bir
kişiye verin.

## Gelin damat giriş müziği

Giriş bir iki dakika sürer. Parça ilk saniyeden belli olmalı, ses yüksek ama anons duyulur kalmalı.

- Best Day of My Life – American Authors
- J’y suis jamais allé – Yann Tiersen
- And the Waltz Goes On – André Rieu
- Hadi Hadi – Fatih Ürek

Sık görülen hata: şarkının uzun sakin girişi çalarken çiftin kapıda beklemesi. Başlangıç saniyesini
yazın.

## Yemekte ne çalınmalı?

Masada konuşulabilmeli. Sesi düşük, temposu sakin parçalar seçin.

- Gülümse – Sezen Aksu
- L-O-V-E – Nat King Cole
- What a Wonderful World – Louis Armstrong
- The Way You Look Tonight – Frank Sinatra
- Better Together – Jack Johnson

Türk Sanat Müziği seviyorsanız aile büyüklerine hangi eserleri istediklerini sorun. Sık görülen
hata: oyun havalarının yemek bitmeden başlaması.

## Takı töreninde çalınacak müzikler

Takı uzun sürer ve isimler anons edilir. Sözsüz ya da sakin parçalar en rahatıdır; anons sırasında
ses kısılır.

- Ballade pour Adeline – Richard Clayderman
- River Flows in You – Yiruma
- Reflections of Passion – Yanni
- Somewhere in Time – John Barry

Sık görülen hata: dört parçayla yetinip aynılarının dönmesi. DJ’den aynı tarzda uzun bir blok
hazırlamasını isteyin. Saz ile canlı sözsüz türkü de bir seçenektir; DJ Veys saz ve gitar çalıyor.

## Halay şarkıları listesi

Halay bölümü kesintisiz akmalı, tempo yavaştan hızlıya gidebilir. Takıdan sonra kısa bir anons
herkesi piste çağırır.

- Halayımız Bitmesin – Yurtseven Kardeşler
- Makaram Sarı Bağlar – Yurtseven Kardeşler
- Kara Üzüm Habbesi – Kardeş Türküler
- Delilo – İzzet Yıldızhan
- Şemmame – İbrahim Tatlıses
- Lorke Lorke – Beşir Kaya
- Hele Meryem – Pınar Sağ

Kürt govendi için ayrıca Le Buke (Rojda), Zer Mircan (Agire Jiyan) ve Şilele (Servet Kocakaya)
yazılabilir. Sık görülen hata: ailenin yöresini sormamak.

## Yörenizi yazın: horon, zeybek, çiftetelli, govend

Aşağıdaki soruları iki aileye de sorun:

| Soru | Örnek cevap |
|---|---|
| Hangi yöredensiniz? | Karadeniz, Ege, Doğu, Trakya |
| Hangi oyun mutlaka olsun? | Horon, zeybek, çiftetelli, govend |
| Kim başlatacak? | Babam, dayım, arkadaş grubu |
| Canlı mı, kayıttan mı? | Davul zurna, saz, kayıt |

Pop tarafında Rakkas (Sezen Aksu) ya da Gül Döktüm Yollarına (Tarkan); Alman misafirler için Atemlos
durch die Nacht (Helene Fischer), 99 Luftballons (Nena) ya da Cordula Grün (Josh.) iyi örneklerdir.

## İlk dans ve pasta kesimi

İlk dansta iki üç dakika çoğu çifte yeter. Pastada parça kesim anında en bilinen yerinden başlamalı.

İlk dans için:

- Lucky – Jason Mraz
- Stand By Me – Ben E. King
- Lover – Taylor Swift
- Make You Feel My Love – Adele

Pasta için:

- Celebration – Kool & The Gang
- Everything – Michael Bublé
- Love Never Felt So Good – Michael Jackson
- Sugar – Maroon 5

Daha fazla seçenek ilk dans rehberimizde. Sık görülen hata: pasta gelmeden müziğin başlaması.
İşareti salon ekibiyle kararlaştırın.

## Kapanış şarkısı

Son parçayı herkes birlikte söyleyebilmeli. Ardından ses yavaşça kapanır.

- Hayat Bayram Olsa – Şenay
- Tage wie diese – Die Toten Hosen
- Auf uns – Andreas Bourani
- Happy Together – The Turtles

Sık görülen hata: salonun bitiş saatini unutmak. Son şarkının saatini DJ’e yazın.

## Listeyi DJ’e nasıl göndermelisiniz?

- Şarkı adının yanına bağlantısını ekleyin; aynı parçanın farklı versiyonları olur.
- Her aile üç “mutlaka çalsın” parçası yazsın.
- İstenmeyen şarkıları ayrı bir listede verin.
- Son tarih koyun: düğünden iki üç hafta önce.

Listenin nasıl toplanacağı şarkı listesi ve istenmeyen şarkılar rehberimizde anlatılıyor.

## Sık sorulanlar

### Kaç şarkı yazmalıyız?

Toplam yirmi ile kırk şarkı yeter. Hangilerinin mutlaka çalınacağını işaretleyin, aradaki boşlukları
DJ salona bakarak doldurur.

### Takıda davul zurna çalmalı mı?

İsimler duyulacaksa çalmaması daha iyidir.

### Türk ve Alman misafirler birlikteyse ne yapmalı?

Halay ve Almanca parçaları bölümler hâlinde yazın. Geçişlerde iki dilde kısa bir anons yardımcı
olur.
`.trim();

export const musikHochzeitEn = `
A Turkish wedding has halay, oyun havası, Roman Havası and Turkish pop. A Kurdish one has govend,
and a German one Schlager (German-language hit songs) and pop to sing along to. These three lists
give well-known titles and when to play them. Pick what you like; they are not a ranking.

## Which Turkish wedding songs are classics?

| Title | Artist | Good moment |
|---|---|---|
| Yüksek Yüksek Tepelere | traditional | henna night, during the henna ritual |
| Damat Halayı | traditional | halay for the groom |
| Halayımız Bitmesin | Yurtseven Kardeşler | halay |
| Kara Üzüm Habbesi | Kardeş Türküler | halay |
| Erik Dalı | traditional, Gaziantep | oyun havası, early in the evening |
| Ankara’nın Bağları | Ankaralı Coşkun | oyun havası |
| Misket | traditional, Ankara | oyun havası |
| Kasap Havası | traditional, Thrace | line dance between two halays |
| Rakkas | Sezen Aksu | pop for all ages |
| Gül Döktüm Yollarına | Tarkan | pop |

In a halay the dancers form one line and hook little fingers or hold hands. Oyun havası is danced
alone or in pairs with raised arms. Roman Havası is fast and comes from Roma music. Our guide to
davul-zurna, halay and Roman Havası explains more.

## What should you play for the entrance, takı and cake?

| Moment | What works well | Watch out for |
|---|---|---|
| Collecting the bride | davul (drum) and zurna (reed pipe), then a slow farewell song | tell the neighbours |
| Entrance into the hall | a song people recognise at once | give the DJ the starting second |
| Dinner | Turkish classical music, gentle pop, saz (long-necked lute) | quiet enough to talk |
| Takı (gifts of gold and money) | instrumentals, such as piano or saz | names must be audible |
| Cake | a short, cheerful song | agree the cue with the kitchen |
| Last song | something everyone sings together | know the hall’s finishing time |

## Which Kurdish wedding songs work for govend?

| Title | Artist | Good moment |
|---|---|---|
| Delilo | traditional, among others İzzet Yıldızhan | first govend, opens the floor |
| Şemame (Sexanî) | traditional, among others İbrahim Tatlıses | fast govend |
| Lorke Lorke | Beşir Kaya | halay and govend |
| Le Buke | Rojda | entrance or govend |
| Zer Mircan | Agire Jiyan | govend |
| Şilele | Servet Kocakaya | govend |
| Midigo Me | Maral | govend |
| Govenda Azadî | Şivan Perwer | later in the evening |

Govend is the Kurdish line dance. Kurdish wedding music differs strongly by region: a govend from
Amed sounds unlike one from Serhat or Behdinan. So tell your DJ which area the family comes from.

## Which German wedding songs does everyone sing?

| Title | Artist | Good moment |
|---|---|---|
| Atemlos durch die Nacht | Helene Fischer | main dancing |
| Die immer lacht | Stereoact feat. Kerstin Ott | main dancing |
| Hulapalu | Andreas Gabalier | main dancing |
| Cordula Grün | Josh. | main dancing |
| Ein Stern (der deinen Namen trägt) | DJ Ötzi & Nik P. | Schlager |
| Skandal im Sperrbezirk | Spider Murphy Gang | eighties |
| 99 Luftballons | Nena | eighties |
| Major Tom (völlig losgelöst) | Peter Schilling | eighties |
| Tage wie diese | Die Toten Hosen | late evening |
| Auf uns | Andreas Bourani | a shared moment or the last song |

## How do you mix music at a German-Turkish wedding?

- **Play in blocks.** Three halays, then four German songs, then Turkish pop. One lone song from the
  other side tends to empty the floor.
- **Use pop as a bridge.** Many guests on the German side know Tarkan too.
- **Explain briefly.** One sentence in both languages before the first halay helps colleagues from
  the office join in.
- **Ask both families.** Three must-play songs from each side are enough to build on.

## How do you pass your list to the DJ?

1. Add a link to each title, because many songs have several versions.
2. List the fixed moments separately: entrance, first dance, cake, finish.
3. Make a second list of songs that must not be played.
4. Send everything at least two to three weeks before the day.

## Frequently asked questions

### Which song is played at the henna night?

Very often Yüksek Yüksek Tepelere, while the bride sits in the middle with her henna. After that the
music speeds up and people dance.

### How many songs should we request?

Twenty to forty are enough, with no more than ten as must-plays. That leaves room for what goes down
well on the night.

### Will a DJ play songs they do not know?

With some notice, yes. Send the link with your wish list so the DJ can get the track and listen to
it first.
`.trim();

export const musikHochzeitPost: BlogPost = {
  id: 'musik-fuer-die-hochzeit-lieder',
  slug: 'musik-fuer-die-hochzeit-lieder',
  category: 'musik',
  type: 'guide',
  status: 'published',
  publishedAt: '2026-10-27',
  updatedAt: '2026-10-27',
  tags: ['musik', 'playlist', 'tuerkische-hochzeit', 'kurdische-hochzeit', 'deutsch-tuerkisch'],
  readingTimeMinutes: 4,
  links: ['/tuerkische-hochzeit', '/kurdische-hochzeit', '/deutsch-tuerkische-hochzeit', '/anfrage'],
  relatedPosts: [
    'davul-zurna-halay-roman-havasi',
    'musikwuensche-no-go-liste',
    'eroeffnungstanz-songauswahl',
    'kina-gecesi-henna-abend-planen',
  ],
  translations: {
    de: {
      title: 'Musik für die Hochzeit: 28 türkische, kurdische und deutsche Lieder',
      updatedAt: '2026-12-31',
      excerpt:
        'Damat Halayı und Rakkas auf der türkischen Hochzeit, Delilo auf der kurdischen, Atemlos auf der deutschen: 28 bekannte Lieder mit dem Moment, zu dem sie passen, und Tipps für eine gemischte Feier.',
      body: musikHochzeitDe,
      seo: {
        metaTitle: 'Hochzeitslieder: türkisch, kurdisch & deutsch | DJ Veys',
        metaDescription:
          'Türkische Hochzeitslieder für Halay, Einzug und Takı, acht kurdische Titel für den Govend und zehn deutsche zum Mitsingen, jeweils mit passendem Moment.',
      },
    },
    tr: {
      slug: 'dugun-sarkilari-listesi',
      title: 'Düğünde çalınacak şarkılar listesi: girişten kapanışa an an',
      updatedAt: '2026-12-31',
      excerpt:
        'Listeyi akşamın anlarına göre yapın: giriş, yemek, takı, halay, ilk dans, pasta ve kapanış. Takıda sakin parçalar seçin ki isimler duyulsun; halayda ailenizin yöresini yazın.',
      body: musikHochzeitTr,
      seo: {
        metaTitle: 'Düğünde Çalınacak Şarkılar: An An Liste | DJ Veys',
        metaDescription:
          'Düğün giriş müziği, takı töreni müzikleri, halay şarkıları, ilk dans, pasta ve kapanış: her an için kısa şarkı listesi ve DJ’e gönderme ipuçları.',
      },
    },
    en: {
      slug: 'wedding-songs-turkish-kurdish-german',
      title: 'Wedding music: 28 Turkish, Kurdish and German wedding songs',
      updatedAt: '2026-12-31',
      excerpt:
        'Damat Halayı and Rakkas at Turkish weddings, Delilo at Kurdish ones, Atemlos at German ones: 28 well-known songs with the moment each one suits.',
      body: musikHochzeitEn,
      seo: {
        metaTitle: 'Wedding Songs: Turkish, Kurdish, German | DJ Veys',
        metaDescription:
          'Turkish wedding songs for halay, entrance and takı, eight Kurdish titles for govend and ten German sing-alongs, each with the moment it suits.',
      },
    },
  },
};
