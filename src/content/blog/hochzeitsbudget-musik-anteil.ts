import type { BlogPost } from './types';

/**
 * Primary keyword (DE): "wie viel budget für musik hochzeit" / "hochzeitsbudget musik anteil".
 *
 * Sits deliberately UPSTREAM of was-kostet-ein-hochzeits-dj in the funnel: that post
 * answers "what does it cost", this one answers the question couples ask before it —
 * "how much of our budget should this be at all". No cannibalization, because this post
 * carries no market figures at all and never competes for the price keyword.
 *
 * HARD EDITORIAL CONSTRAINT on this article, tighter than the rest of the cluster:
 * zero percentages and zero euro figures anywhere, not even as attributed market
 * observations. The entire budget-share question is answered through mechanism —
 * fixed vs. guest-scaling cost behaviour — precisely because every number that could
 * be given here would be an invented norm. See .claude/BRAND-FACTS.md and CONTRACT.md:
 * prices stay "auf Anfrage", and guest-count or budget-share norms are never stated
 * as fact.
 */
export const hochzeitsbudgetMusikDe = `
Eine feste Regel gibt es nicht, auch wenn im Netz oft eine steht. Essen und Getränke wachsen mit
jedem Gast. Die Musik hängt vor allem von den Stunden und vom Raum ab. Bei 300 Gästen ist ihr Anteil
deshalb kleiner als bei 80, auch wenn der Abend gleich lang ist.

## Welche Kosten wachsen mit der Gästezahl?

| Posten | Wenn doppelt so viele Gäste kommen |
|---|---|
| Essen und Getränke | fast doppelt so teuer |
| Saal | steigt sprunghaft, sobald Sie den nächstgrößeren brauchen |
| Einladungen, Gastgeschenke, Tischschmuck | doppelt so teuer |
| Torte | teurer, aber nicht doppelt |
| Foto und Video | bleibt gleich, es zählt die Länge des Tages |
| DJ, Ton und Licht | etwas mehr, wenn der Raum eine größere Anlage braucht |
| Kleid und Anzug | bleibt gleich |

Zwanzig Gäste weniger entlasten das Budget deshalb spürbar. Eine Stunde Musik weniger spart wenig
und verkürzt dafür den Abend.

## Was steckt im Preis für die Musik?

- **Spielzeit:** vom Empfang bis zum letzten Lied
- **Technik:** Lautsprecher, Licht und Mikrofone, passend zum Raum
- **Aufbau, Abbau und Anfahrt**
- **Vorbereitung:** Gespräche, Liederliste, Ablauf
- **Moderation:** in einer oder mehreren Sprachen
- **Live-Musik:** falls Sie welche möchten

Welche Beträge auf dem Markt üblich sind, steht mit Quellen im Ratgeber zu den Kosten eines
Hochzeits-DJs.

## So vergleichen Sie drei Angebote

| Punkt | Angebot 1 | Angebot 2 | Angebot 3 |
|---|---|---|---|
| Spielzeit in Stunden |  |  |  |
| Preis für jede weitere Stunde |  |  |  |
| Ton und Licht enthalten? |  |  |  |
| Anfahrt und Übernachtung |  |  |  |
| Moderation, in welchen Sprachen |  |  |  |
| Live-Musik |  |  |  |
| Regelung bei Krankheit |  |  |  |
| Anzahlung und Absage |  |  |  |

Jedes leere Feld ist eine Frage, die Sie noch stellen sollten. Buchen Sie DJ, Moderation und
Tontechnik einzeln, rechnen Sie drei Verträge und drei Anfahrten mit.

## Wo fällt Sparen kaum auf?

- Freitag, Sonntag oder ein Termin im Winter: Fragen Sie überall nach dem Unterschied.
- Einladungen per Nachricht statt gedruckt
- ein Gastgeschenk pro Tisch
- Blumen von der Trauung im Saal weiter nutzen
- beim Empfang eine eigene Playlist, der DJ beginnt mit dem Einzug

An der Anlage sollten Sie nicht sparen. Ist sie zu klein, hört das jeder Gast den ganzen Abend.

## Wann reicht ein kleines Musikbudget?

Endet die Feier nach dem Essen oder sitzen nur dreißig Menschen an einem Tisch, brauchen Sie keine
große Technik. Eine gute Playlist und ein Mikrofon für die Reden genügen. Worauf Sie dabei achten,
steht im Ratgeber zu Spotify und DJ.

## Prioritäten finden in zehn Minuten

1. Jeder schreibt für sich auf: An welche drei Momente möchte ich mich in zehn Jahren erinnern?
2. Legen Sie die Zettel nebeneinander. Was auf beiden steht, hat Vorrang.
3. Notieren Sie hinter jedem Moment, wofür er Geld braucht: Essen, Musik, Fotos oder Raum.
4. Kürzen Sie bei zwei Posten, die auf keinem Zettel vorkommen.
5. Fragen Sie Angebote in dieser Reihenfolge an.

Zahlen die Eltern mit, bitten Sie auch sie um einen Zettel. Streit entsteht selten über Beträge,
meist über Erwartungen.

## Wann legen Sie das Geld für die Musik fest?

Sobald Datum und Saal feststehen. Ein DJ kann an einem Samstag nur eine Hochzeit übernehmen, der
Termin ist also schnell vergeben. Halten Sie zusätzlich etwas für eine Verlängerung frei, falls um
Mitternacht noch niemand gehen will.

## Häufige Fragen

### Ist ein DJ günstiger als eine Band?

Meistens, weil weniger Menschen anreisen und spielen. Den Vergleich mit Pausen und Platzbedarf
finden Sie im Ratgeber zu DJ und Band.

### Können wir mit den Geldgeschenken rechnen?

Besser nicht. Saal, Küche und DJ möchten meist vor der Feier oder am selben Abend bezahlt werden.
Planen Sie so, dass es auch ohne Geschenke reicht.

### Warum kommt der Preis erst nach einem Gespräch?

Ohne Ort, Dauer, Gästezahl und Wünsche wäre er geschätzt. DJ Veys sagt innerhalb von 24 Stunden, ob
Ihr Termin frei ist. Das schriftliche Angebot folgt nach dem Planungsgespräch.
`.trim();

export const hochzeitsbudgetMusikTr = `
Müzik için geçerli tek bir yüzde yoktur. Yemek ve salon misafir sayısıyla büyür, müzik ise daha çok
saate ve kurulacak sisteme bağlıdır. 300 kişilik bir düğünde müziğin payı bu yüzden 100 kişilik
düğündekinden küçük çıkar.

## Hangi kalem misafirle artar, hangisi artmaz?

| Kalem | Misafir iki katına çıkarsa |
|---|---|
| Yemek ve içecek | neredeyse iki katı |
| Salon | bir üst boya geçilirse sıçrar |
| Davetiye, hediyelik, masa süsü | iki katı |
| Pasta | artar |
| Fotoğraf ve video | aynı kalır, günün uzunluğuna bağlıdır |
| DJ, ses ve ışık | saat aynıysa az artar, daha büyük sistem gerekebilir |
| Gelinlik, damatlık | aynı kalır |

Davetli listesini yirmi kişi kısaltmak bütçeyi rahatlatır. Müzikten bir saat kısmak ise akşamı
kısaltır, bütçeye etkisi çoğu zaman daha azdır.

## Müzik için ödediğiniz paranın içinde ne var?

- **Saat.** Karşılamadan son şarkıya kadar kaç saat çalınacak?
- **Sistem.** Salona ve misafir sayısına göre hoparlör, ışık, mikrofon.
- **Kurulum ve yol.** DJ misafirlerden iki üç saat önce gelir, gece de toplar.
- **Hazırlık.** Planlama görüşmesi, şarkı listesi, iki ailenin istekleri.
- **Sunuculuk.** Anonslar tek dilde mi, iki dilde mi?
- **Canlı müzik.** Saz, davul zurna, nefesliler ya da orkestra.

Piyasada hangi fiyatların görüldüğünü düğün DJ’i fiyatları rehberimizde kaynaklarıyla topladık.

## Teklifler nasıl karşılaştırılır?

Üç teklif alın ve bu tabloyu doldurun. Boş kalan satır, sormanız gereken sorudur.

| Kalem | Teklif 1 | Teklif 2 | Teklif 3 |
|---|---|---|---|
| Çalma süresi |  |  |  |
| Uzatma saati ücreti |  |  |  |
| Ses ve ışık dahil mi |  |  |  |
| Yol ve konaklama |  |  |  |
| Sunuculuk, hangi dilde |  |  |  |
| Davul zurna ya da canlı müzik |  |  |  |
| DJ hastalanırsa ne olur |  |  |  |
| Ödeme ve iptal şartları |  |  |  |

DJ, sunucu ve ses firmasını ayrı ayrı tutarsanız üç sözleşme, üç kurulum ve üç muhatap olur.
Fiyatları toplarken bunu da hesaba katın.

## Takıyı bütçeye yazmalı mı?

Yazmayın. Ne kadar takılacağını kimse önceden bilemez ve salon, yemek, DJ düğünden önce ya da aynı
akşam ödeme ister. Düğünü takı olmadan da karşılayabileceğiniz bir çerçevede planlayın. Gelen para
ondan sonrasına kalsın.

## Bütçe daraldıysa nereden kısılır?

Önce misafirin fark etmeyeceği yerlerden:

- Kişi başı hediyelik yerine masaya tek bir ikram
- Basılı davetiye yerine dijital davetiye
- Cumartesi yerine cuma ya da pazar
- Yaz yerine sonbahar ya da kış
- Az kullanılan ek süslemeler

Müzikte kısacaksanız sistemi değil, ek hizmetleri azaltın. Örneğin karşılamada kendi listeniz
çalsın, DJ girişten itibaren başlasın. Küçük kalan bir ses sistemi ise bütün gece duyulur.

## Az bütçe ne zaman gerçekten yeter?

Akşam yemekten sonra bitiyorsa, dans planlanmıyorsa ya da kırk kişilik bir aile yemeği yapılıyorsa
büyük bir sisteme gerek yoktur. İyi hazırlanmış bir çalma listesi ve bir mikrofon yeter. Bunu ayrı
bir rehberde anlattık.

## On dakikada öncelik belirleme

1. Gelin ve damat ayrı ayrı yazsın: Bu düğünden hatırlamak istediğim üç an ne?
2. Listeleri yan yana koyun. İkinizde de olanlar önceliğinizdir.
3. Her anın yanına ona para gerektiren kalemi yazın. “Herkes oynadı” müziktir, “fotoğraflar güzel”
   fotoğrafçıdır.
4. İki listede de olmayan iki kalemi seçin. Kısacağınız yer orasıdır.
5. Teklifleri bu sıraya göre isteyin.

İki ailenin büyükleri de katkı veriyorsa onların üç anını da sorun. Kavga çoğu zaman paradan değil,
önceliğin konuşulmamasından çıkar.

## Sık sorulanlar

### DJ mi, orkestra mı daha hesaplı?

Çoğu zaman tek kişilik DJ, kalabalık bir orkestradan az masraf çıkarır, çünkü daha az kişi, yol ve
yemek vardır. Tam karşılaştırma DJ mi orkestra mı rehberimizde.

### Müzik ne zaman ödenir?

Sözleşmede yazar. Kaparo, kalan tutar ve iptal koşullarını imzadan önce okuyun.

### Fiyat neden görüşmeden sonra geliyor?

Saat, şehir, misafir sayısı ve istekler belli olmadan verilen rakam sonradan değişir. DJ Veys
müsaitliği 24 saat içinde bildirir, teklifi planlama görüşmesinden sonra yazar.
`.trim();

export const hochzeitsbudgetMusikEn = `
There is no fixed rule, even if you often see one online. Food and drink grow with every guest.
Music depends mainly on the hours and the room. With 300 guests its share is therefore smaller than
with 80, even if the evening is just as long.

## Which wedding costs grow with guest numbers?

| Item | If twice as many guests come |
|---|---|
| Food and drink | almost twice the cost |
| Hall | the cost jumps as soon as you need the next size up |
| Invitations, favours, table decoration | twice the cost |
| Cake | more expensive, but not double |
| Photo and video | unchanged, the length of the day counts |
| DJ, sound and light | a little more if the room needs a bigger system |
| Dress and suit | unchanged |

So inviting twenty fewer people relieves the budget noticeably. Cutting an hour of music saves
little and shortens your evening.

## What does the price of wedding music include?

- **Playing time:** from the drinks reception to the last song
- **Equipment:** speakers, lights and microphones to suit the room
- **Setting up, packing away and travel**
- **Preparation:** calls, song list, running order
- **Hosting:** in one or more languages
- **Live music:** if you want it

For usual market amounts in Germany, with sources, see our guide to wedding DJ costs.

## How do you compare three quotes?

| Point | Quote 1 | Quote 2 | Quote 3 |
|---|---|---|---|
| Playing time in hours |  |  |  |
| Price of each extra hour |  |  |  |
| Sound and light included? |  |  |  |
| Travel and overnight stay |  |  |  |
| Hosting, in which languages |  |  |  |
| Live music |  |  |  |
| What happens in case of illness |  |  |  |
| Deposit and cancellation |  |  |  |

Every empty box is a question you still need to ask. If you book DJ, host and sound technician
separately, count on three contracts and three journeys.

## Where can you save with hardly anyone noticing?

- A Friday, Sunday or winter date: ask every supplier about the difference.
- Invitations sent by message instead of printed
- One favour per table
- Using the ceremony flowers again in the hall
- Your own playlist at the reception, with the DJ starting at your entrance

Do not save on the sound system. If it is too small, every guest hears that all evening.

## When is a small music budget enough?

If the party ends after dinner, or thirty people sit at one table, you need no large equipment. A
good playlist and a microphone for speeches will do. Our guide to a wedding without a DJ shows what
to watch out for.

## How do you set priorities in ten minutes?

1. Each of you writes down separately: which three moments do I want to remember in ten years?
2. Lay the notes side by side. What appears on both comes first.
3. Next to each moment, note what it needs money for: food, music, photos or the room.
4. Cut back on two items that appear on neither note.
5. Ask for quotes in this order.

If your parents help pay, ask them for a note as well. Arguments are seldom about amounts and mostly
about expectations.

## When should you set the music budget?

As soon as date and hall are settled. A DJ can take only one wedding on a Saturday, so the date goes
quickly. Keep a little extra aside for overtime, in case nobody wants to leave at midnight.

## Frequently asked questions

### Is a DJ cheaper than a band?

Usually, because fewer people travel and play. Our DJ or band guide compares breaks and space.

### Can we count on money gifts to pay for it?

Better not. Hall, kitchen and DJ usually want to be paid before the party or the same evening. Plan
so that it works without presents.

### Why does the price only come after a call?

Without place, length, guest numbers and wishes it would be a guess. DJ Veys tells you within 24
hours whether your date is free. The written quote follows after the planning call.
`.trim();

export const hochzeitsbudgetMusikAnteilEs = `
No existe una regla fija, aunque en internet se lea a menudo una. La comida y la bebida crecen con
cada
invitado. La música depende sobre todo de las horas y de la sala. Por eso, con 300 invitados pesa
menos
en el total que con 80, aunque la noche dure igual.

## ¿Qué gastos crecen con el número de invitados?

| Partida | Si viene el doble de invitados |
|---|---|
| Comida y bebida | cuesta casi el doble |
| Salón | sube de golpe cuando hace falta el siguiente tamaño |
| Invitaciones, detalles y decoración de mesas | cuesta el doble |
| Tarta | cuesta más, pero no el doble |
| Foto y vídeo | igual, cuenta la duración del día |
| DJ, sonido y luz | algo más si la sala pide un equipo mayor |
| Vestido y traje | igual |

Por eso, veinte invitados menos alivian bastante el presupuesto. Una hora menos de música ahorra
poco
y acorta la noche.

## ¿Qué incluye el precio de la música?

- **Tiempo de música:** desde el cóctel hasta la última canción
- **Equipo:** altavoces, luces y micrófonos acordes a la sala
- **Montaje, desmontaje y desplazamiento**
- **Preparación:** conversaciones, lista de canciones y programa
- **Presentación:** en uno o varios idiomas
- **Música en vivo:** si la desean

Las cifras habituales en el mercado alemán figuran, con sus fuentes, en la guía sobre cuánto cuesta
un
DJ de bodas.

## ¿Cómo comparar tres presupuestos?

| Punto | Oferta 1 | Oferta 2 | Oferta 3 |
|---|---|---|---|
| Horas de música |  |  |  |
| Precio de cada hora extra |  |  |  |
| ¿Incluye sonido y luz? |  |  |  |
| Desplazamiento y alojamiento |  |  |  |
| Presentación y en qué idiomas |  |  |  |
| Música en vivo |  |  |  |
| Qué pasa en caso de enfermedad |  |  |  |
| Anticipo y cancelación |  |  |  |

Cada casilla vacía es una pregunta pendiente. Si contratan DJ, presentador y técnico de sonido por
separado, cuenten con tres contratos y tres desplazamientos.

## ¿Dónde se nota poco el ahorro?

- Viernes, domingo o una fecha en invierno: pregunten en todas partes cuál es la diferencia
- Invitaciones por mensaje en lugar de impresas
- Un detalle por mesa
- Reutilizar en el salón las flores de la ceremonia
- Lista propia en el cóctel y DJ a partir de la entrada

En el equipo de sonido no conviene ahorrar. Si se queda corto, todos los invitados lo oyen toda la
noche.

## ¿Cuándo basta un presupuesto pequeño para música?

Si la fiesta termina después de comer o son treinta personas en una mesa, no necesitan mucha
técnica.
Bastan una buena lista y un micrófono para los discursos. En la guía sobre DJ o lista de Spotify
verán
en qué fijarse.

## ¿Cómo fijar prioridades en diez minutos?

1. Cada uno escribe por su cuenta: ¿qué tres momentos quiero recordar dentro de diez años?
2. Junten las notas. Lo que aparezca en las dos va primero.
3. Anoten junto a cada momento para qué necesita dinero: comida, música, fotos o sala.
4. Recorten en dos partidas que no salgan en ninguna nota.
5. Pidan presupuestos en ese orden.

Si los padres pagan una parte, pídanles también una nota. Las discusiones rara vez nacen de las
cifras
y casi siempre de las expectativas.

## ¿Cuándo decidir el dinero para la música?

En cuanto tengan fecha y salón. Un DJ solo puede hacer una boda un sábado, así que la fecha se ocupa
pronto. Reserven además algo para alargar la fiesta por si a medianoche nadie quiere irse.

## Preguntas frecuentes

### ¿Es más barato un DJ que un grupo?

Por lo general, sí, porque viajan y tocan menos personas. La comparación de pausas y espacio está en
la guía
sobre DJ y grupo en directo.

### ¿Podemos contar con el dinero regalado?

Mejor no. El salón, la cocina y el DJ suelen querer cobrar antes de la fiesta o esa misma noche.
Planifiquen de modo que alcance también sin regalos.

### ¿Por qué el precio llega después de hablar?

Sin lugar, duración, invitados y deseos sería una estimación a ciegas. DJ Veys dice en 24 horas si
su
fecha está libre. El presupuesto escrito llega tras la conversación de planificación.
`.trim();

export const hochzeitsbudgetMusikAnteilFr = `
Il n’y a pas de règle fixe pour la part de la musique, même si l’on en trouve souvent une sur
internet. Le repas et les boissons augmentent avec chaque invité. La musique dépend surtout des
heures et de la salle. Avec 300 invités, sa part est donc plus petite qu’avec 80, pour une soirée de
même durée.

## Quels postes augmentent avec le nombre d’invités ?

| Poste | Si le nombre d’invités double |
|---|---|
| Repas et boissons | presque deux fois plus cher |
| Salle | augmente d’un coup dès qu’il faut une salle plus grande |
| Faire-part, cadeaux aux invités, décoration de table | deux fois plus cher |
| Gâteau | plus cher, sans doubler |
| Photo et vidéo | inchangé, seule la durée de la journée compte |
| DJ, son et lumière | un peu plus si la salle demande une sono plus grande |
| Robe et costume | inchangé |

Vingt invités de moins soulagent donc nettement le budget. Une heure de musique en moins rapporte
peu et raccourcit la soirée.

## Que comprend le prix de la musique ?

- **Le temps de jeu :** du vin d’honneur au dernier titre
- **Le matériel :** enceintes, lumières et micros adaptés à la salle
- **Le montage, le démontage et le déplacement**
- **La préparation :** entretiens, liste de titres, déroulé
- **L’animation :** en une ou plusieurs langues
- **La musique en direct :** si vous en souhaitez

Les montants courants sur le marché allemand figurent, avec leurs sources, dans le guide sur le prix
d’un DJ de mariage.

## Comment comparer trois devis ?

| Point | Devis 1 | Devis 2 | Devis 3 |
|---|---|---|---|
| Heures de jeu |  |  |  |
| Prix de chaque heure en plus |  |  |  |
| Son et lumière compris ? |  |  |  |
| Déplacement et nuitée |  |  |  |
| Animation, en quelles langues |  |  |  |
| Musique en direct |  |  |  |
| Règle en cas de maladie |  |  |  |
| Acompte et annulation |  |  |  |

Chaque case vide est une question à poser. Si vous réservez séparément DJ, animateur et technicien
du son, comptez trois contrats et trois déplacements.

## Où économiser sans que cela se remarque ?

- Un vendredi, un dimanche ou une date en hiver : demandez partout la différence.
- Des invitations envoyées par message plutôt qu’imprimées
- Un cadeau par table
- Les fleurs de la cérémonie réutilisées dans la salle
- Votre propre playlist au vin d’honneur, le DJ commençant à l’entrée

N’économisez pas sur la sono. Si elle est trop petite, chaque invité l’entend toute la soirée.

## Quand un petit budget musique suffit-il ?

Si la fête s’arrête après le repas ou réunit trente personnes à une seule table, un gros matériel
est inutile. Une bonne playlist et un micro pour les discours font l’affaire. Le guide sur Spotify
et le DJ explique à quoi veiller.

## Comment fixer vos priorités en dix minutes ?

1. Chacun note de son côté : quels sont les trois moments dont j’ai envie de me souvenir dans dix
   ans ?
2. Posez les feuilles côte à côte. Ce qui figure sur les deux passe en premier.
3. Notez derrière chaque moment ce qu’il coûte : repas, musique, photos ou salle.
4. Réduisez deux postes qui ne sont sur aucune feuille.
5. Demandez les devis dans cet ordre.

Si les parents participent, demandez-leur aussi une feuille. Les disputes naissent rarement des
montants, le plus souvent des attentes.

## Quand arrêter la somme pour la musique ?

Dès que la date et la salle sont fixées. Un DJ ne prend qu’un mariage par samedi, les dates partent
donc vite. Gardez aussi une petite réserve pour une prolongation, au cas où personne ne veut partir
à minuit.

## Questions fréquentes

### Un DJ coûte-t-il moins cher qu’un groupe ?

Le plus souvent, car moins de personnes se déplacent et jouent. La comparaison, avec les pauses et
la place nécessaire, se trouve dans le guide DJ ou groupe.

### Peut-on compter sur l’argent offert en cadeau ?

Mieux vaut éviter. Salle, traiteur et DJ veulent généralement être payés avant la fête ou le soir
même. Prévoyez un budget qui tient sans les cadeaux.

### Pourquoi le prix n’arrive-t-il qu’après un entretien ?

Sans lieu, durée, nombre d’invités et souhaits, il ne serait qu’une estimation. DJ Veys indique sous
24 heures si la date est libre. Le devis écrit suit après l’entretien de préparation.
`.trim();

export const hochzeitsbudgetMusikAnteilNl = `
Een vaste regel is er niet, ook al staat er op internet vaak een. Eten en drinken groeien met elke
gast. De muziek hangt vooral af van de uren en de zaal. Bij 300 gasten is haar aandeel daarom
kleiner dan bij 80, ook als de avond even lang duurt.

## Welke kosten groeien met het aantal gasten?

| Post | Als er twee keer zoveel gasten komen |
|---|---|
| Eten en drinken | bijna twee keer zo duur |
| Zaal | stijgt sprongsgewijs zodra u een grotere nodig hebt |
| Uitnodigingen, bedankjes, tafeldecoratie | twee keer zo duur |
| Taart | duurder, maar niet dubbel |
| Foto en video | blijft gelijk, de lengte van de dag telt |
| Dj, geluid en licht | iets meer als de ruimte een grotere installatie vraagt |
| Jurk en pak | blijft gelijk |

Twintig gasten minder merkt u daarom goed in het budget. Een uur muziek minder bespaart weinig en
maakt de avond korter.

## Wat zit er in de prijs voor muziek?

- **Speeltijd:** van de ontvangst tot het laatste nummer
- **Techniek:** speakers, licht en microfoons, passend bij de ruimte
- **Opbouw, afbouw en reiskosten**
- **Voorbereiding:** gesprekken, nummerlijst, programma
- **Presentatie:** in één of meer talen
- **Livemuziek:** als u die wilt

Welke bedragen in de Duitse markt gebruikelijk zijn, staat met bronnen in de gids over de kosten van
een bruiloft-dj.

## Zo vergelijkt u drie offertes

| Punt | Offerte 1 | Offerte 2 | Offerte 3 |
|---|---|---|---|
| Speeltijd in uren |  |  |  |
| Prijs per extra uur |  |  |  |
| Geluid en licht inbegrepen? |  |  |  |
| Reiskosten en overnachting |  |  |  |
| Presentatie, in welke talen |  |  |  |
| Livemuziek |  |  |  |
| Regeling bij ziekte |  |  |  |
| Aanbetaling en annulering |  |  |  |

Elk leeg vakje is een vraag die u nog moet stellen. Boekt u dj, presentator en geluidstechniek
apart, reken dan op drie contracten en drie keer reiskosten.

## Waar valt besparen nauwelijks op?

- Vrijdag, zondag of een datum in de winter: vraag overal naar het verschil.
- Uitnodigingen per bericht in plaats van gedrukt
- Eén bedankje per tafel
- Bloemen van de ceremonie in de zaal hergebruiken
- Bij de ontvangst een eigen playlist, de dj begint bij de binnenkomst

Bespaar niet op de geluidsinstallatie. Is die te klein, dan hoort elke gast dat de hele avond.

## Wanneer is een klein muziekbudget genoeg?

Eindigt het feest na het eten of zitten er dertig mensen aan één tafel, dan hebt u geen grote
techniek nodig. Een goede playlist en een microfoon voor de toespraken zijn genoeg. Waar u dan op
let, staat in de gids over Spotify en dj.

## Prioriteiten vinden in tien minuten

1. Ieder schrijft voor zichzelf op: welke drie momenten wil ik mij over tien jaar herinneren?
2. Leg de briefjes naast elkaar. Wat op beide staat, gaat voor.
3. Noteer bij elk moment waarvoor het geld nodig heeft: eten, muziek, foto’s of ruimte.
4. Bezuinig op twee posten die op geen enkel briefje voorkomen.
5. Vraag offertes aan in deze volgorde.

Betalen de ouders mee, vraag dan ook hen om een briefje. Ruzie gaat zelden over bedragen, meestal
over verwachtingen.

## Wanneer legt u het geld voor de muziek vast?

Zodra datum en zaal vaststaan. Een dj kan op een zaterdag maar één bruiloft aannemen, dus de datum
is snel weg. Houd daarnaast iets achter voor verlenging, voor als om middernacht niemand naar huis
wil.

## Veelgestelde vragen

### Is een dj goedkoper dan een band?

Meestal wel, omdat er minder mensen reizen en spelen. Een vergelijking van pauzes en benodigde
ruimte vindt u in de gids over dj en band.

### Kunnen wij op de geldcadeaus rekenen?

Beter niet. Zaal, keuken en dj willen meestal voor het feest of dezelfde avond betaald worden. Plan
zo dat het ook zonder cadeaus lukt. Dat geldt ook als u op de takı rekent, het geven van goud of
geld.

### Waarom komt de prijs pas na een gesprek?

Zonder plaats, duur, aantal gasten en wensen zou het een schatting zijn. DJ Veys laat binnen 24 uur
weten of uw datum vrij is. De schriftelijke offerte volgt na het planningsgesprek.
`.trim();

export const hochzeitsbudgetMusikAnteilPost: BlogPost = {
  id: 'hochzeitsbudget-musik-anteil',
  slug: 'hochzeitsbudget-musik-anteil',
  category: 'kosten',
  type: 'guide',
  status: 'published',
  publishedAt: '2026-08-23',
  updatedAt: '2026-08-23',
  tags: ['budget', 'kosten', 'planung', 'prioritaeten'],
  readingTimeMinutes: 3,
  links: ['/pakete', '/anfrage'],
  relatedAnswers: ['cost-drivers', 'package-inclusions', 'weekday-discount'],
  relatedPosts: ['was-kostet-ein-hochzeits-dj', 'dj-live-band-oder-beides'],
  translations: {
    de: {
      title: 'Hochzeitsbudget: Wie viel für die Musik einplanen?',
      updatedAt: '2026-12-31',
      excerpt:
        'Eine feste Regel für den Anteil der Musik gibt es nicht. Essen und Saal wachsen mit der Gästezahl, die Musik vor allem mit den Stunden. Mit Tabelle, Angebotsvergleich und einer Übung für zehn Minuten.',
      body: hochzeitsbudgetMusikDe,
      seo: {
        metaTitle: 'Hochzeitsbudget: Wie viel für Musik und DJ? | DJ Veys',
        metaDescription:
          'Wie viel vom Hochzeitsbudget geht in die Musik? Welche Posten mit den Gästen wachsen, was im DJ-Preis steckt und wo Sparen kaum auffällt.',
      },
    },
    tr: {
      slug: 'dugun-butcesinde-muzik-payi',
      title: 'Düğün bütçesi: müziğe ne kadar ayırmalı?',
      updatedAt: '2026-12-31',
      excerpt:
        'Müzik için sabit bir yüzde yoktur. Yemek ve salon her misafirle büyür, DJ ücreti ise büyük ölçüde saate bağlıdır. Bu yüzden 300 kişilik düğünde müziğin payı 100 kişilik düğündekinden düşüktür.',
      body: hochzeitsbudgetMusikTr,
      seo: {
        metaTitle: 'Düğün Bütçesi: Müziğe Ne Kadar Ayırmalı? | DJ Veys',
        metaDescription:
          'Düğün bütçesinde müziğin payı neden sabit değildir? Misafirle artan ve artmayan kalemler, teklif karşılaştırma tablosu ve kısılacak yerler.',
      },
    },
    en: {
      slug: 'wedding-budget-music-share',
      title: 'Wedding budget: how much should you set aside for music?',
      updatedAt: '2026-12-31',
      excerpt:
        'There is no fixed rule for the share of music. Food and hall grow with guest numbers, music mainly with hours. Includes a quote comparison and a ten-minute exercise.',
      body: hochzeitsbudgetMusikEn,
      seo: {
        metaTitle: 'Wedding Budget: How Much for Music? | DJ Veys',
        metaDescription:
          'How much of a wedding budget goes on music? Which costs grow with guest numbers, what a DJ’s price contains and where saving is hardly noticed.',
      },
    },
    es: {
      slug: 'presupuesto-boda-cuanto-para-la-musica',
      title: 'Presupuesto de boda: ¿cuánto reservar para la música?',
      updatedAt: '2026-12-31',
      excerpt:
        'No hay una regla fija sobre la parte del presupuesto para la música. La comida y el salón crecen con los invitados; la música, sobre todo con las horas.',
      body: hochzeitsbudgetMusikAnteilEs,
      seo: {
        metaTitle: 'Presupuesto de boda: música y DJ | DJ Veys',
        metaDescription:
          'Qué gastos de la boda crecen con los invitados, qué incluye el precio de un DJ, cómo comparar tres presupuestos y dónde ahorrar sin que se note.',
      },
    },
    fr: {
      slug: 'budget-mariage-part-de-la-musique',
      title: 'Budget mariage : combien prévoir pour la musique ?',
      updatedAt: '2026-12-31',
      excerpt:
        'Il n’existe pas de règle fixe pour la part de la musique. Repas et salle montent avec le nombre d’invités, la musique surtout avec les heures. Avec un tableau, une comparaison de devis et un exercice.',
      body: hochzeitsbudgetMusikAnteilFr,
      seo: {
        metaTitle: 'Budget mariage : quelle part pour la musique ? | DJ Veys',
        metaDescription:
          'Quel budget musique pour un mariage ? Les postes qui montent avec les invités, ce que comprend le prix du DJ et où économiser sans que cela se voie.',
      },
    },
    nl: {
      slug: 'bruiloftsbudget-aandeel-muziek',
      title: 'Bruiloftsbudget: hoeveel reserveert u voor de muziek?',
      updatedAt: '2026-12-31',
      excerpt:
        'Een vaste regel voor het aandeel van de muziek bestaat niet. De kosten van eten en zaal groeien met het aantal gasten, die van muziek vooral met de uren. Met tabel, offertevergelijking en een oefening.',
      body: hochzeitsbudgetMusikAnteilNl,
      seo: {
        metaTitle: 'Bruiloftsbudget: hoeveel voor de muziek? | DJ Veys',
        metaDescription:
          'Hoeveel van het bruiloftsbudget gaat naar muziek? Welke posten met de gasten groeien, wat in de dj-prijs zit en waar besparen nauwelijks opvalt.',
      },
    },
  },
};
