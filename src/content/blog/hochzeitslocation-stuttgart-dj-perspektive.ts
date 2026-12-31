import type { BlogPost } from './types';

/**
 * Primary keyword (DE): "hochzeitslocation stuttgart" / "hochzeitslocation umgebung
 * stuttgart worauf achten" — deliberately answered from the technical side, which is the
 * angle no venue directory covers: every portal ranks halls, none of them explains what a
 * DJ actually measures at a viewing.
 *
 * ⚠️ ABSOLUTE RULE for this article, per `.claude/BRAND-FACTS.md` ("venue partners" is on
 * the *do NOT invent* list): **no venue is named anywhere in any locale** — not as a
 * recommendation, not as a warning, not as an example. `site.partnersUnconfirmed` exists
 * precisely because the client has not confirmed that any hall is a current partner, and
 * an article that name-drops one implies exactly the relationship we are not allowed to
 * claim. The body says this out loud once, in every language, rather than leaving the
 * omission to look like an oversight.
 *
 * Deliberate keyword split, see docs/BLOG-PLAN.md "cannibalization notes":
 * `location-akustik-checkliste` owns "location akustik" and goes deep on room sound —
 * this post asks the questions and hands off by name for the sound of the room.
 * `laermschutz-sperrzeiten-baden-wuerttemberg` owns every legal figure; nothing about
 * Sperrzeiten is restated here, only the questions to ask the venue about them.
 *
 * TR slug `stuttgart-dugun-salonu-secimi` carries the diaspora query as actually typed
 * ("düğün salonu", not "düğün mekânı"), which is the phrasing the Turkish-language
 * wedding portals for Germany rank for. EN slug keeps "wedding venue Stuttgart".
 */
export const hochzeitslocationDe = `
Drei Angaben brauchen Sie vor dem Mietvertrag: den Bestuhlungsplan für Ihre Gästezahl, die Uhrzeit,
zu der die Musik enden muss, und den Beginn des Aufbaus. Das meiste andere lässt sich später noch
lösen. Namen von Sälen stehen hier bewusst nicht, weder als Empfehlung noch als Warnung. Welcher
Raum passt, hängt von Ihrer Feier ab.

## Welche Fragen stellt man bei der Besichtigung?

| Thema | Frage an das Haus |
|---|---|
| Plätze | Wie sieht der Bestuhlungsplan für unsere Gästezahl aus? |
| Tanzfläche | Wie viele Quadratmeter bleiben frei, wenn alle Tische stehen? |
| Musikende | Bis wann darf drinnen Musik laufen, bis wann draußen? |
| Lautstärke | Gibt es einen Begrenzer oder einen vereinbarten Höchstwert? |
| Aufbau | Ab wann dürfen Technik und Dekoration hinein, wann muss alles wieder draußen sein? |
| Andere Feiern | Ist am Vorabend oder am selben Tag noch jemand im Haus? |
| Strom | Welche Steckdosen an der Tanzfläche haben eine eigene Sicherung? |
| Anlage | Darf unser DJ seine Anlage aufbauen, oder ist Ihre vorgeschrieben? |
| Wege | Wie weit ist es vom Parkplatz zur Tanzfläche, gibt es Stufen oder einen Aufzug? |
| Catering | Sind wir an eine Küche gebunden, und kocht sie auch halal oder vegetarisch? |
| Getränke | Wird pauschal oder nach Verbrauch abgerechnet, und was gilt nach Mitternacht? |
| Kerzen und Nebel | Was ist erlaubt, und wie reagieren die Rauchmelder? |
| Außenbereich | Dürfen Trauung, Empfang oder Davul und Zurna draußen stattfinden? |
| Ansprechpartner | Wer ist am Abend vor Ort und darf entscheiden? |
| Kosten | Was kommt zur Miete dazu, zum Beispiel Reinigung, Personal und Kaution? |

Lassen Sie sich die Antworten per E-Mail bestätigen. Dann gibt es am Hochzeitstag keine zwei
Erinnerungen.

## Wie groß muss die Tanzfläche sein?

Der Rechner des amerikanischen Portals Giggster geht davon aus, dass 40 bis 50 Prozent der Gäste
gleichzeitig tanzen. Umgerechnet setzt er rund 0,42 Quadratmeter für jede Person an, die tanzt. Bei
150 Gästen sind das etwa 25 bis 32 Quadratmeter.

Für einen Halay ist das knapp. Stehen 40 Menschen in einer Reihe und braucht jeder 60 Zentimeter,
ist die Reihe 24 Meter lang. Sie muss sich im Kreis bewegen können, ohne Säule oder Stufe im Weg.
Zeigen Sie dem Haus deshalb, was Sie vorhaben.

## Was prüfen Sie selbst im Raum?

1. Stellen Sie sich an den Platz des Brautpaars. Sehen Sie die Tanzfläche und die Tür?
2. Gehen Sie zum hintersten Tisch. Was bekommt man dort vom Abend mit?
3. Laufen Sie den Einzug ab. Ist der Weg breit genug, wenn Tische und Stühle stehen?
4. Fotografieren Sie Steckdosen, Sicherungskasten und Zufahrt, und schicken Sie die Bilder Ihrem DJ.
5. Schauen Sie, wo ältere Gäste sitzen könnten: mit Blick zur Fläche, aber nicht vor einem
   Lautsprecher.

Wie Sie den Klang testen, steht im Ratgeber zur Akustik.

## Was unterscheidet die Arten von Häusern?

| Haus | Spricht dafür | Vorher klären |
|---|---|---|
| Stadt- oder Gemeindehalle | viel Platz, feste Nutzungsordnung | Endzeit, Küche, Reinigung |
| Hotel | Zimmer im Haus, geübtes Personal | eigener DJ erlaubt, Rücksicht auf Hotelgäste |
| Kelter oder Weingut | Ausblick und Atmosphäre | Strom, Zufahrt, Ruhe im Freien |
| Hochzeits- oder Eventsaal | Bühne und Licht vorhanden | Pflichtpakete, zweite Feier am selben Tag |
| Restaurant | kurze Wege zur Küche | Platz zum Tanzen, andere Gäste |

## Was ändert sich bei einer großen türkischen Hochzeit?

- Vor dem Paar braucht es Platz, damit sich die Gäste zur Takı anstellen können.
- Zum Einzug laufen oft Familie, Musiker und Kamera mit. Der Weg muss breiter sein als für zwei
  Personen.
- Fragen Sie, ob Davul und Zurna im Saal gespielt werden dürfen oder der Begrenzer dann abschaltet.
- Soll die Kına am Vorabend im selben Haus sein, fragen Sie nach einem Preis für beide Tage.

## Was gehört in den Mietvertrag?

- Uhrzeiten für Zutritt, Musikende und Räumung
- alle Nebenkosten mit Betrag
- der Satz, dass Ihr DJ eigene Technik aufbauen darf
- Regeln für Verlängerung und Absage
- Name und Handynummer der Person, die am Abend zuständig ist

Welche gesetzlichen Schlusszeiten in Baden-Württemberg gelten, steht im Ratgeber zu Sperrzeit und
Lärmschutz.

## Häufige Fragen

### Zuerst die Location oder zuerst der DJ?

Zuerst die Location, denn sie bestimmt das Datum. Fragen Sie den DJ an, sobald Sie zwei mögliche
Termine haben.

### Darf der DJ zur Besichtigung mitkommen?

Meist ja, fragen Sie das Haus. Im Prestige-Paket von DJ Veys ist ein Besuch der Location enthalten.
Sonst genügen Grundriss, Fotos und eine Telefonnummer.

### Was tun, wenn die Anlage des Hauses Pflicht ist?

Lassen Sie sich Marke, Modell und eine Kontaktperson nennen, und geben Sie das an den DJ weiter. Er
kann einschätzen, ob sie für Ihre Gästezahl reicht.

### Kostet die Anfahrt zu Sälen außerhalb von Stuttgart extra?

Bei DJ Veys sind 50 Kilometer rund um Stuttgart enthalten. Weitere Strecken stehen als eigener
Posten im Angebot.
`.trim();

export const hochzeitslocationTr = `
Stuttgart ve çevresinde düğün salonu tutarken fiyat ve tarih kadar şunları da sorun: müzik kaçta
bitiyor, dışarıdan DJ getirilebiliyor mu, ses sınırlayıcı var mı ve halay için ne kadar yer kalıyor?
Bu yazı salona ses ve ışık kuran kişinin gözünden hazırlandı.

## Mietvertrag imzalamadan önce hangi sorular sorulmalı?

Keşfe giderken bu tabloyu telefonunuza alın. Cevapları sözleşmeye ya da bir e-postaya yazdırın.

| Konu | Salona sorulacak soru |
|---|---|
| Müzik | Kendi DJ’imizi ve ses sistemimizi getirebilir miyiz, ek ücreti var mı? |
| Saat | Müzik kaçta susmalı, salon kaçta boşalmalı? |
| Ses | Ses sınırlayıcı cihaz var mı, aşılınca ne oluyor? |
| Kurulum | Ekipman aracı kaçta yanaşabilir, giriş hangi kapıdan? |
| Elektrik | Sahne tarafında kaç ayrı hat var, DJ için biri ayrılabilir mi? |
| Alan | Bizim misafir sayımızla dans alanı kaç metrekare kalıyor? |
| Davul zurna | Girişte ve salonun içinde çalınabilir mi? |
| Sis ve efekt | Sis makinesine izin var mı, yangın alarmı etkilenir mi? |
| Ertesi gün | Ekipman ve süsleme aynı gece mi çıkmalı? |

## Salonun türüne göre ne değişir?

| Salon | İyi yanı | Önceden sorun |
|---|---|---|
| Düğün salonu | sahne ve ışık hazırdır | paket zorunluluğu, aynı gün ikinci düğün |
| Belediye salonu | geniş alan, yazılı kullanım kuralları | bitiş saati, mutfak, temizlik |
| Otel | uzaktan gelenler aynı yerde kalır | dışarıdan DJ, otel müşterileri için ses sınırı |
| Bağ evi ya da Kelter | manzara ve bahçe | elektrik, araç yolu, dışarıda sessizlik saati |
| Restoran | mutfak yanınızdadır | oynayacak yer, diğer müşteriler |

Burada bilerek salon adı yazmıyoruz, ne öneri ne de uyarı olarak. Hangi salonun uyduğu sizin
düğününüze bağlıdır.

## Kapasite yazan sayı sizin düğününüze yeter mi?

Salonun söylediği sayı çoğu zaman oturma düzeni içindir. Sahne, orkestra, DJ masası, pasta ve hediye
masası bu alandan yer alır. Halay ise zincir uzadıkça genişler.

Bu yüzden kendi davetli sayınızla çizilmiş bir oturma planı isteyin. Planda şunlara bakın:

- Dans alanı salonun ortasında mı, yoksa bir ucunda mı?
- Arka masalar gelin damat girişini görebiliyor mu?
- Halay alanında kolon ya da basamak var mı?
- Büyüklerin masaları hoparlörlerden uzakta durabiliyor mu?

## Ses ve ışık için salonda neye bakılır?

Yüksek tavan, geniş cam cephe ve çıplak duvar sesi yankılandırır. Yankılı salonda sesi açmak
anonsları daha da anlaşılmaz yapar. Boş salonda bir kez el çırpın ve sesin ne kadar uzadığını
dinleyin.

Salonun kendi ses sistemi varsa ne için kurulduğunu sorun. Konuşmaya yeten tavan hoparlörleri halay
için yetmeyebilir. Sistemi kullanmak zorunlu mu, ücreti kiraya dahil mi, bunu da öğrenin.

Elektrik sorusunu atlamayın. Mutfak cihazları, kahve makinesi ve ses sistemi aynı hatta olursa akşam
ortasında sigorta atabilir. Cevabı en iyi binanın teknik sorumlusu bilir.

## Müzik kaçta susmalı?

Kapalı salon ile bahçe ya da teras için farklı saatler geçerli olabilir. Sperrzeit yasal çerçevedir,
sizin için salonla yaptığınız sözleşme belirleyicidir. “Gece geç saate kadar” gibi bir ifade yerine
net bir saat yazdırın.

Uzatma mümkünse ücretini ve buna o akşam kimin karar vereceğini de sorun.

## Keşfe ne zaman ve kimle gitmeli?

Mümkünse salonu bir düğün günü kurulu haldeyken görün. Masalar, ışık ve sahne yerindeyken mesafeleri
anlamak kolaylaşır. Ses sınırlayıcı ve kurulum saati gibi teknik soruları DJ’iniz de salona
iletebilir.

DJ Veys kendi ses ve ışık sistemiyle gelir. Stuttgart merkezli 50 kilometre içinde ulaşım pakete
dahildir. Prestige paketine salonda yerinde keşif de dahildir.

## Sık sorulanlar

### Önce salon mu, önce DJ mi ayarlanmalı?

Çoğu aile önce salonu tutar, çünkü tarihi salon belirler. Tarih netleşir netleşmez DJ’e sorun.

### Salon yalnızca kendi DJ’ini kabul ediyorsa ne yapılır?

Bunu imzadan önce öğrenmeniz gerekir. Başka bir DJ istiyorsanız maddeyi değiştirmelerini isteyin ya
da başka salona bakın.

### Belediye salonu tutmak daha mı kolay?

Kurallar salondan salona değişir. Belediye salonlarında bitiş saati, temizlik ve dışarıdan catering
için ayrı şartlar olabilir; kullanım koşullarını isteyin.
`.trim();

export const hochzeitslocationEn = `
Before you sign the hire contract you need three things: the seating plan for your guest numbers,
the time the music must end and the time set-up can start. Most other points can still be solved
later. This guide names no venues, either to recommend them or to warn you off, because the right
room depends on your party.

## What should you ask a wedding venue?

| Topic | Question for the venue |
|---|---|
| Seating | What does the seating plan look like for our guest numbers? |
| Dance floor | How many square metres stay free once all tables are in? |
| End of music | How late may music play indoors, and how late outdoors? |
| Volume | Is there a sound limiter or an agreed maximum level? |
| Set-up | From when can equipment and decoration come in, and when must everything be out? |
| Other events | Is anyone else in the building the evening before or on the day? |
| Power | Which sockets by the dance floor have their own fuse? |
| Sound system | May our DJ set up their own, or must we use yours? |
| Access | How far is it from the car park to the dance floor, and are there steps or a lift? |
| Catering | Are we tied to one kitchen, and does it cook halal or vegetarian food? |
| Drinks | Is it a flat rate or charged by consumption, and what applies after midnight? |
| Candles and haze | What is allowed, and how do the smoke alarms react? |
| Outdoors | Can the ceremony, drinks or davul and zurna take place outside? |
| Contact | Who is there on the night and allowed to decide? |
| Costs | What comes on top of the hire fee, such as cleaning, staff and a damage deposit? |

Davul and zurna are the large drum and reed pipe of Turkish and Kurdish weddings. Ask for the
answers by email. Then nobody remembers them differently on the wedding day.

## How big should the dance floor be?

The calculator on the American site Giggster assumes that 40 to 50 per cent of guests dance at the
same time. In metric terms, it allows about 0.42 square metres for each person dancing. For 150
guests that is roughly 25 to 32 square metres.

For a halay, the line dance, that is tight. Picture 40 people in a row, each needing 60 centimetres.
The line is then 24 metres long. It has to move round in a circle with no pillar or step in the way,
so show the venue what you have in mind.

## What should you check in the room yourself?

1. Stand where the couple will sit. Can you see the dance floor and the door?
2. Walk to the table furthest back. How much of the evening would someone there see and hear?
3. Walk your entrance. Is the path wide enough with tables and chairs in place?
4. Photograph sockets, fuse box and delivery access, and send the pictures to your DJ.
5. Look for seats for older guests: facing the floor, but not in front of a speaker.

Our acoustics guide shows how to test the sound.

## How do the types of venue differ?

| Venue | In its favour | Clear up first |
|---|---|---|
| Town or village hall | lots of space, fixed rules of use | end time, kitchen, cleaning |
| Hotel | rooms on site, experienced staff | own DJ allowed, hotel guests to consider |
| Kelter (old wine press house) or wine estate | views and atmosphere | power, access, quiet outdoors |
| Wedding or event hall | stage and lights in place | compulsory packages, a second party the same day |
| Restaurant | short way to the kitchen | space to dance, other diners |

## What changes for a large Turkish wedding?

- Guests need room in front of the couple to queue for the takı, the giving of gold and money.
- Family, musicians and camera crew often walk in with the couple. The path must be wider than for
  two.
- Ask whether davul and zurna may play in the hall, or whether the limiter will then cut the power.
- If the kına, the henna night, is in the same building the evening before, ask for a price for both
  days.

## What belongs in the hire contract?

- Times for access, end of music and clearing out
- Every extra cost with its amount
- A sentence saying your DJ may set up their own equipment
- Rules for extending and cancelling
- Name and mobile number of the person in charge on the night

Our guide to how late a wedding can go on in Baden-Württemberg covers the legal limits.

## Frequently asked questions

### Do you book the venue or the DJ first?

The venue, because it fixes the date. Contact the DJ once you have two possible dates.

### Can the DJ come to the viewing?

Usually yes, but ask the venue. DJ Veys’s Prestige package includes a site visit. Otherwise a floor
plan, photos and a phone number will do.

### What if the venue’s sound system is compulsory?

Ask for make, model and a contact person, and pass this on to the DJ, who can judge whether it is
enough for your guest numbers.

### Does travel outside Stuttgart cost extra?

With DJ Veys, 50 kilometres around Stuttgart are included. Longer distances appear as a separate
item in the quote.
`.trim();

export const hochzeitslocationStuttgartEs = `
Antes de firmar el alquiler necesitan tres datos: el plano de mesas para su número de invitados, la
hora a la que debe terminar la música y cuándo empieza el montaje. Casi todo lo demás tiene arreglo
después. Aquí no se nombra ningún salón, ni para recomendarlo ni para desaconsejarlo. El que les
conviene
depende de su fiesta.

## ¿Qué preguntar en la visita?

| Tema | Pregunta al local |
|---|---|
| Aforo | ¿Cómo quedan las mesas para nuestro número de invitados? |
| Pista | ¿Cuántos metros cuadrados libres quedan con todas las mesas puestas? |
| Fin de la música | ¿Hasta qué hora puede sonar dentro y hasta qué hora fuera? |
| Volumen | ¿Hay un limitador o un máximo acordado? |
| Montaje | ¿Desde cuándo entran equipo y decoración y cuándo debe salir todo? |
| Otras fiestas | ¿Habrá alguien más la víspera o el mismo día? |
| Electricidad | ¿Qué enchufes junto a la pista tienen fusible propio? |
| Equipo de sonido | ¿Puede montar nuestro DJ el suyo o es obligatorio el de la casa? |
| Accesos | ¿Qué distancia hay del aparcamiento a la pista y hay escalones o ascensor? |
| Catering | ¿Estamos obligados a una cocina concreta y prepara halal o vegetariano? |
| Bebidas | ¿Se cobra tarifa fija o por consumo, y qué rige pasada la medianoche? |
| Velas y humo | ¿Qué se permite y cómo reaccionan los detectores? |
| Exterior | ¿Pueden hacerse fuera la ceremonia, el cóctel o el davul y la zurna (tambor y oboe)? |
| Contacto | ¿Quién estará esa noche y podrá decidir? |
| Costes | ¿Qué se suma al alquiler, como limpieza, personal y fianza? |

Pidan las respuestas confirmadas por correo electrónico. Así no habrá dos versiones el día de la
boda.

## ¿Qué tamaño debe tener la pista?

La calculadora del portal estadounidense Giggster parte de que baila a la vez entre el 40 y el 50
por
ciento de los invitados. Convertido a metros, calcula unos 0,42 metros cuadrados
por persona que baila. Con 150 invitados son aproximadamente de 25 a 32 metros cuadrados.

Para un halay, el baile turco en fila, se queda justo. Con 40 personas en fila y 60 centímetros cada
una, la
fila mide 24 metros. Debe poder moverse en círculo sin columnas ni escalones en medio. Expliquen al
local lo que piensan hacer.

## ¿Qué comprobar ustedes mismos en la sala?

1. Colóquense en el sitio de los novios. ¿Ven la pista y la puerta?
2. Vayan a la mesa más alejada. ¿Qué se percibe desde allí?
3. Recorran el camino de la entrada. ¿Es ancho con mesas y sillas puestas?
4. Fotografíen enchufes, cuadro eléctrico y acceso, y envíen las imágenes a su DJ.
5. Busquen dónde sentar a los mayores: viendo la pista, pero no delante de un altavoz.

Cómo probar el sonido se explica en la guía de acústica.

## ¿En qué se diferencian los tipos de local?

| Local | A favor | Aclarar antes |
|---|---|---|
| Sala municipal | mucho espacio y normas de uso fijas | hora de cierre, cocina, limpieza |
| Hotel | habitaciones y personal con práctica | si admiten su DJ, respeto a los huéspedes |
| Antiguo lagar o bodega | vistas y ambiente | electricidad, acceso, silencio fuera |
| Salón de bodas o eventos | ya tiene escenario y luces | paquetes obligatorios, otra fiesta el mismo día |
| Restaurante | cocina cerca | sitio para bailar, otros clientes |

## ¿Qué cambia en una boda turca grande?

- Delante de la pareja hace falta sitio para la cola del takı, la entrega de regalos.
- A la entrada suelen acompañar familia, músicos y cámara. El paso debe ser más ancho que para dos.
- Pregunten si se permite tocar davul y zurna dentro o si salta el limitador.
- Si quieren la kına, la noche de la henna, en el mismo local la víspera, pidan precio por los dos
  días.

## ¿Qué debe recoger el contrato de alquiler?

- Horas de acceso, fin de la música y desalojo
- Todos los gastos extra con su importe
- Una cláusula que diga que su DJ puede montar su propio equipo
- Condiciones de prolongación y cancelación
- Nombre y móvil de la persona responsable esa noche

Los horarios legales de cierre en Baden-Württemberg se tratan en la guía sobre la Sperrzeit, la hora
de cierre obligatoria, y la protección contra el ruido.

## Preguntas frecuentes

### ¿Primero el local o primero el DJ?

Primero el local, porque fija la fecha. Consulten al DJ en cuanto tengan dos fechas posibles.

### ¿Puede venir el DJ a la visita?

Normalmente sí, pregunten al local. El paquete Prestige de DJ Veys incluye una visita. En los demás
casos bastan un plano, fotos y un teléfono.

### ¿Y si el equipo de la casa es obligatorio?

Pidan marca, modelo y una persona de contacto y pásenlos al DJ. Él podrá valorar si basta para sus
invitados.

### ¿Se paga aparte el desplazamiento fuera de Stuttgart?

Con DJ Veys están incluidos 50 kilómetros alrededor de Stuttgart. Los trayectos más largos figuran
como partida propia en el presupuesto.
`.trim();

export const hochzeitslocationStuttgartFr = `
Avant de signer la location, obtenez trois informations : le plan de table pour votre nombre
d’invités, l’heure à laquelle la musique doit s’arrêter et le début de l’installation. Presque tout
le reste peut se régler plus tard. Ce guide ne cite aucune salle, ni pour la recommander ni pour la
déconseiller. La salle qui convient dépend de votre fête.

## Quelles questions poser pendant la visite ?

Ces questions visent une salle à Stuttgart ou dans les environs, en Allemagne.

| Sujet | Question à la salle |
|---|---|
| Places | Quel est le plan de table pour notre nombre d’invités ? |
| Piste de danse | Combien de mètres carrés restent libres avec toutes les tables ? |
| Fin de la musique | Jusqu’à quelle heure à l’intérieur, et à l’extérieur ? |
| Volume | Y a-t-il un limiteur ou un niveau maximal convenu ? |
| Installation | À partir de quand le matériel et la décoration peuvent-ils entrer, et quand tout doit-il être sorti ? |
| Autres fêtes | Y a-t-il quelqu’un d’autre la veille ou le jour même ? |
| Courant | Quelles prises près de la piste ont leur propre fusible ? |
| Sono | Notre DJ peut-il installer la sienne, ou la vôtre est-elle imposée ? |
| Accès | Quelle distance du parking à la piste, avec marches ou ascenseur ? |
| Traiteur | Sommes-nous liés à une cuisine, et fait-elle du halal ou du végétarien ? |
| Boissons | Forfait ou consommation réelle, et que se passe-t-il après minuit ? |
| Bougies et brouillard | Qu’est-ce qui est autorisé, et comment réagissent les détecteurs ? |
| Extérieur | Cérémonie, vin d’honneur ou davul et zurna (tambour et hautbois) peuvent-ils avoir lieu dehors ? |
| Contact | Qui est présent le soir et peut décider ? |
| Frais | Qu’est-ce qui s’ajoute au loyer, comme ménage, personnel et caution ? |

Faites confirmer les réponses par e-mail. Ainsi, le jour du mariage, personne n’aura une version
différente.

## Quelle taille pour la piste de danse ?

Le calculateur du site américain Giggster part du principe que 40 à 50 % des invités dansent en même
temps. Après conversion, il prévoit environ 0,42 mètre carré par personne qui danse. Pour 150
invités, cela fait environ 25 à 32 mètres carrés.

Pour un halay, la danse en ligne turque, c’est juste. Quarante personnes à 60 centimètres chacune
font une ligne de 24 mètres. Elle doit pouvoir tourner en rond sans pilier ni marche sur son chemin.
Montrez donc à la salle ce que vous prévoyez.

## Que vérifier vous-mêmes sur place ?

1. Placez-vous à l’endroit prévu pour les mariés. Voyez-vous la piste et la porte ?
2. Allez à la table la plus éloignée. Que perçoit-on de la soirée depuis là ?
3. Refaites le trajet de l’entrée. Est-il assez large avec tables et chaises ?
4. Photographiez les prises, le tableau électrique et l’accès, puis envoyez les images à votre DJ.
5. Cherchez une place pour les aînés : avec vue sur la piste, mais pas devant une enceinte.

Le guide sur l’acoustique explique comment tester le son.

## Quelles différences entre les types de lieux ?

| Lieu | Atout | À régler avant |
|---|---|---|
| Salle municipale ou communale | beaucoup de place, règlement fixe | heure de fin, cuisine, ménage |
| Hôtel | chambres sur place, personnel rodé | DJ extérieur autorisé, respect des clients de l’hôtel |
| Ancien pressoir ou domaine viticole | vue et ambiance | courant, accès, calme dehors |
| Salle de mariage ou d’événements | scène et lumières en place | forfaits imposés, seconde fête le même jour |
| Restaurant | cuisine toute proche | place pour danser, autres clients |

## Et pour un grand mariage turc ?

- Il faut de la place devant le couple pour la file de la takı, la remise des cadeaux.
- À l’entrée, famille, musiciens et caméra accompagnent souvent. Le passage doit dépasser la largeur
  de deux personnes.
- Demandez si davul et zurna peuvent jouer dans la salle ou si le limiteur coupe alors.
- Si la kına, la soirée du henné, a lieu la veille au même endroit, demandez un prix pour les deux
  jours.

## Que doit contenir le contrat de location ?

- les heures d’accès, de fin de la musique et de libération des lieux
- tous les frais annexes avec leur montant
- la phrase autorisant votre DJ à installer son matériel
- les règles de prolongation et d’annulation
- le nom et le numéro de portable du responsable le soir

Les horaires légaux de fermeture dans le Bade-Wurtemberg sont traités dans le guide sur la Sperrzeit
(heure de fermeture obligatoire) et le bruit.

## Questions fréquentes

### Faut-il réserver d’abord la salle ou le DJ ?

D’abord la salle, qui fixe la date. Contactez le DJ dès que vous avez deux dates possibles.

### Le DJ peut-il venir à la visite ?

Le plus souvent oui, demandez à la salle. La formule Prestige de DJ Veys comprend une visite du
lieu. Sinon, un plan, des photos et un numéro de téléphone suffisent.

### Que faire si la sono de la salle est imposée ?

Demandez la marque, le modèle et un contact, et transmettez-les au DJ. Il pourra juger si elle
suffit pour vos invités.

### Le déplacement hors de Stuttgart est-il en supplément ?

Chez DJ Veys, un rayon de 50 kilomètres autour de Stuttgart est compris. Au-delà, le trajet figure
sur une ligne à part dans le devis.
`.trim();

export const hochzeitslocationStuttgartNl = `
Drie gegevens hebt u nodig voor u het huurcontract tekent: de tafelopstelling voor uw aantal gasten,
het tijdstip waarop de muziek moet stoppen en het begin van de opbouw. Het meeste andere lost u
later nog op. We noemen hier bewust geen namen van zalen, niet als aanrader en niet als
waarschuwing. Welke ruimte past, hangt van uw feest af.

## Welke vragen stelt u bij de bezichtiging?

| Onderwerp | Vraag aan de zaal |
|---|---|
| Plaatsen | Hoe ziet de tafelopstelling voor ons aantal gasten eruit? |
| Dansvloer | Hoeveel vierkante meter blijft vrij als alle tafels staan? |
| Muziekstop | Tot hoe laat mag er binnen muziek zijn, en tot hoe laat buiten? |
| Volume | Is er een geluidsbegrenzer of een afgesproken maximum? |
| Opbouw | Vanaf wanneer mogen techniek en versiering naar binnen, wanneer moet alles weg zijn? |
| Andere feesten | Zijn er de avond ervoor of dezelfde dag nog anderen in het pand? |
| Stroom | Welke stopcontacten bij de dansvloer hebben een eigen zekering? |
| Installatie | Mag onze dj zijn apparatuur opbouwen, of is die van u verplicht? |
| Looproute | Hoe ver is het van de parkeerplaats naar de dansvloer, zijn er treden of een lift? |
| Catering | Zitten wij vast aan een keuken, en kookt die ook halal of vegetarisch? |
| Dranken | Rekent u een vast bedrag of naar verbruik, en wat geldt na middernacht? |
| Kaarsen en rook | Wat is toegestaan, en hoe reageren de rookmelders? |
| Buiten | Mogen ceremonie, ontvangst of davul en zurna buiten? |
| Contactpersoon | Wie is er die avond ter plaatse en mag beslissen? |
| Kosten | Wat komt bij de huur, zoals schoonmaak, personeel en borg? |

Laat de antwoorden per e-mail bevestigen. Dan bestaan er op de trouwdag geen twee versies van wat is
afgesproken. De davul uit de tabel is een trom, de zurna een blaasinstrument.

## Hoe groot moet de dansvloer zijn?

De rekenhulp van het Amerikaanse platform Giggster gaat ervan uit dat 40 tot 50 procent van de
gasten tegelijk danst. Omgerekend gaat die uit van ongeveer 0,42 vierkante meter per persoon die
danst. Bij 150 gasten is dat circa 25 tot 32 vierkante meter.

Voor een halay, de Turkse rijdans, is dat krap. Staan er 40 mensen in een rij en heeft ieder 60
centimeter nodig, dan is de rij 24 meter lang. Ze moet in een cirkel kunnen bewegen, zonder pilaar
of trede in de weg. Laat de zaal daarom zien wat u van plan bent.

## Wat controleert u zelf in de zaal?

1. Ga op de plek van het bruidspaar staan. Ziet u de dansvloer en de deur?
2. Loop naar de achterste tafel. Wat krijgt u daar van de avond mee?
3. Loop de route van de binnenkomst na. Is de weg breed genoeg als tafels en stoelen staan?
4. Fotografeer stopcontacten, zekeringkast en oprit, en stuur de foto’s naar uw dj.
5. Kijk waar oudere gasten kunnen zitten: met zicht op de vloer, maar niet voor een speaker.

Hoe u de klank test, staat in de gids over akoestiek.

## Wat is het verschil tussen de soorten locaties?

| Soort | Pluspunt | Vooraf regelen |
|---|---|---|
| Stadshal of gemeentezaal | veel ruimte, vaste gebruiksregels | eindtijd, keuken, schoonmaak |
| Hotel | kamers in huis, ervaren personeel | eigen dj toegestaan, rekening houden met hotelgasten |
| Wijnpershuis of wijngoed | uitzicht en sfeer | stroom, oprit, rust buiten |
| Trouw- of feestzaal | podium en licht aanwezig | verplichte pakketten, tweede feest dezelfde dag |
| Restaurant | korte lijnen met de keuken | ruimte om te dansen, andere gasten |

## Wat verandert er bij een grote Turkse bruiloft?

- Voor het paar is ruimte nodig, zodat gasten in de rij kunnen staan voor de takı, het geven van
  goud of geld.
- Bij de binnenkomst lopen vaak familie, muzikanten en camera mee. De weg moet breder zijn dan voor
  twee personen.
- Vraag of davul en zurna in de zaal mogen spelen, of dat de begrenzer dan afslaat.
- Wilt u de kına, de hennaavond, een dag eerder in hetzelfde pand, vraag dan een prijs voor beide
  dagen.

## Wat hoort in het huurcontract?

- tijden voor toegang, einde van de muziek en ontruiming
- alle bijkomende kosten met bedrag
- de zin dat uw dj eigen apparatuur mag opbouwen
- regels voor verlenging en annulering
- naam en mobiel nummer van wie die avond verantwoordelijk is

Welke wettelijke sluitingstijden in Baden-Württemberg gelden, staat in de gids over Sperrzeit, het
Duitse sluitingsuur, en geluidsregels.

## Veelgestelde vragen

### Eerst de locatie of eerst de dj?

Eerst de locatie, want die bepaalt de datum. Benader de dj zodra u twee mogelijke data hebt.

### Mag de dj mee naar de bezichtiging?

Meestal wel, vraag het aan de zaal. In het Prestige-pakket van DJ Veys zit een locatiebezoek. Anders
zijn een plattegrond, foto’s en een telefoonnummer genoeg.

### Wat als de installatie van de zaal verplicht is?

Vraag merk, type en een contactpersoon, en geef die aan de dj door. Hij kan inschatten of ze voor uw
aantal gasten voldoet.

### Kost de reis naar zalen buiten Stuttgart extra?

Bij DJ Veys is 50 kilometer rond Stuttgart inbegrepen. Langere afstanden staan als aparte post in de
offerte.
`.trim();

export const hochzeitslocationStuttgartPost: BlogPost = {
  id: 'hochzeitslocation-stuttgart-dj-perspektive',
  slug: 'hochzeitslocation-stuttgart-dj-perspektive',
  category: 'planung',
  type: 'guide',
  status: 'published',
  publishedAt: '2026-08-23',
  updatedAt: '2026-08-23',
  tags: ['location', 'planung', 'besichtigung', 'technik', 'stuttgart'],
  readingTimeMinutes: 4,
  links: ['/hochzeits-dj-baden-wuerttemberg', '/tuerkischer-dj-stuttgart', '/anfrage'],
  relatedAnswers: ['power-requirements', 'venue-site-visit', 'outdoor-weather'],
  relatedCities: ['esslingen', 'ludwigsburg', 'heilbronn'],
  relatedPosts: ['location-akustik-checkliste', 'laermschutz-sperrzeiten-baden-wuerttemberg'],
  translations: {
    de: {
      title: 'Hochzeitslocation in Stuttgart: 15 Fragen für die Besichtigung',
      updatedAt: '2026-12-31',
      excerpt:
        'Fragen Sie bei der Besichtigung zuerst nach Bestuhlungsplan, Musikende und Aufbauzeit. Diese drei Punkte lassen sich nach der Unterschrift kaum noch ändern. Mit Fragenliste zum Kopieren.',
      body: hochzeitslocationDe,
      seo: {
        metaTitle: 'Hochzeitslocation Stuttgart: Fragenliste | DJ Veys',
        metaDescription:
          'Hochzeitssaal in Stuttgart und Umgebung besichtigen: 15 Fragen zu Tanzfläche, Musikende, Strom, Aufbau und Kosten. Zum Kopieren, aus DJ-Sicht.',
      },
      sources: [
        { label: 'Giggster: Rechner für die Größe der Tanzfläche (englisch)', url: 'https://giggster.com/guide/portions/dance-floor/', checkedAt: '2026-12-31' },
      ],
    },
    tr: {
      slug: 'stuttgart-dugun-salonu-secimi',
      title: 'Stuttgart’ta düğün salonu tutarken ne sorulmalı?',
      updatedAt: '2026-12-31',
      excerpt:
        'Mietvertrag imzalamadan önce müziğin bitiş saatini, dışarıdan DJ kabul edilip edilmediğini, ses sınırlayıcıyı ve halay alanını yazılı olarak sorun. Aşağıdaki liste keşif ziyareti için hazır.',
      body: hochzeitslocationTr,
      seo: {
        metaTitle: 'Stuttgart Düğün Salonları: Tutarken Ne Sorulmalı? | DJ Veys',
        metaDescription:
          'Stuttgart ve çevresinde düğün salonu tutmadan önce ses, ışık, elektrik, bitiş saati ve halay alanı için sorulacak sorular ve salon örnekleri.',
      },
    },
    en: {
      slug: 'wedding-venue-stuttgart-dj-perspective',
      title: 'Wedding venues in Stuttgart: 15 questions to ask at the viewing',
      updatedAt: '2026-12-31',
      excerpt:
        'At the viewing, ask first for the seating plan, the time the music has to stop and when set-up can begin. These three are hard to change once you have signed.',
      body: hochzeitslocationEn,
      seo: {
        metaTitle: 'Wedding Venue Stuttgart: Viewing Questions | DJ Veys',
        metaDescription:
          'Viewing a wedding venue in or near Stuttgart? 15 questions on dance floor, music curfew, power, set-up and extra costs, from a DJ’s point of view.',
      },
      sources: [
        { label: 'Giggster: dance floor size calculator', url: 'https://giggster.com/guide/portions/dance-floor/', checkedAt: '2026-12-31' },
      ],
    },
    es: {
      slug: 'elegir-lugar-de-boda-stuttgart-perspectiva-dj',
      title: 'Salón de boda en Stuttgart: 15 preguntas para la visita',
      updatedAt: '2026-12-31',
      excerpt:
        'En la visita pregunten primero por el plano de mesas, la hora en que debe parar la música y desde cuándo se puede montar. Con lista de preguntas para copiar.',
      body: hochzeitslocationStuttgartEs,
      seo: {
        metaTitle: 'Salón de boda en Stuttgart: preguntas | DJ Veys',
        metaDescription:
          'Visitar un salón de boda en Stuttgart y alrededores: 15 preguntas sobre pista, fin de la música, electricidad, montaje y costes, vistas por un DJ.',
      },
      sources: [
        { label: 'Giggster: calculadora del tamaño de la pista de baile (en inglés)', url: 'https://giggster.com/guide/portions/dance-floor/', checkedAt: '2026-12-31' },
      ],
    },
    fr: {
      slug: 'choisir-lieu-mariage-stuttgart-regard-dj',
      title: 'Salle de mariage à Stuttgart : 15 questions pour la visite',
      updatedAt: '2026-12-31',
      excerpt:
        'Pendant la visite, demandez d’abord le plan de table, l’heure de fin de la musique et l’heure d’installation. Ces trois points ne se changent presque plus après la signature. Avec les questions à copier.',
      body: hochzeitslocationStuttgartFr,
      seo: {
        metaTitle: 'Salle de mariage à Stuttgart : les questions | DJ Veys',
        metaDescription:
          'Visiter une salle de mariage près de Stuttgart : 15 questions à copier sur la piste, la fin de la musique, le courant, l’installation et les frais.',
      },
      sources: [
        { label: 'Giggster : calculateur de surface de piste de danse (en anglais)', url: 'https://giggster.com/guide/portions/dance-floor/', checkedAt: '2026-12-31' },
      ],
    },
    nl: {
      slug: 'trouwlocatie-kiezen-stuttgart-dj-perspectief',
      title: 'Trouwlocatie in Stuttgart: 15 vragen voor de bezichtiging',
      updatedAt: '2026-12-31',
      excerpt:
        'Vraag bij de bezichtiging eerst naar de tafelopstelling, het einde van de muziek en de opbouwtijd. Na de handtekening zijn die nauwelijks nog te veranderen. Met vragenlijst.',
      body: hochzeitslocationStuttgartNl,
      seo: {
        metaTitle: 'Trouwlocatie Stuttgart: vragenlijst | DJ Veys',
        metaDescription:
          'Trouwzaal in en rond Stuttgart bezichtigen: 15 vragen over dansvloer, muziekstop, stroom, opbouw en kosten. Om over te nemen, vanuit de dj.',
      },
      sources: [
        { label: 'Giggster: rekenhulp voor de grootte van de dansvloer (Engels)', url: 'https://giggster.com/guide/portions/dance-floor/', checkedAt: '2026-12-31' },
      ],
    },
  },
};
