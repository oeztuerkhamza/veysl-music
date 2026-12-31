import type { BlogPost } from './types';

/**
 * Primary keyword (DE): "türkische hochzeit als gast" / "was schenkt man auf einer
 * türkischen hochzeit". Written for the *guest*, not the couple — the search intent
 * behind the recurring gutefrage threads ("bin eingeladen, was ziehe ich an, was schenke
 * ich, muss ich tanzen") is purely informational and has no planning angle at all.
 *
 * Deliberately complements, doesn't duplicate, tuerkische-hochzeit-ablauf-musik-timing
 * (the planning guide, written for the couple) and davul-zurna-halay-roman-havasi (the
 * terminology guide). The cultural descriptions here — the Halay chain, Gelin Çıkarma as
 * the entrance moment, Kına Gecesi as a separate evening — are deliberately kept
 * consistent with those two posts.
 *
 * Two hard editorial constraints, both from .claude/BRAND-FACTS.md:
 * 1. **No gift amounts.** The Taki section describes how the ritual works and stops at
 *    "orientieren Sie sich an Ihrer Nähe zur Familie". Any euro or gram figure would be
 *    invented, and inventing one for a ritual that varies by family and region is worse
 *    than saying nothing.
 * 2. **Secular framing in every locale.** This is the general-audience Turkish wedding
 *    piece; the religiously framed layer lives in islamische-hochzeit-planen and is gated
 *    to tr/ku/ar by the client's decision of 2026-08-05.
 */
export const tuerkischeHochzeitAlsGastDe = `
Sie müssen nichts Besonderes können. Ziehen Sie sich festlich an und bringen Sie Geld oder Gold im
beschrifteten Umschlag mit. Zur Takı gehen Sie nach vorn, beim Halay stellen Sie sich ans Ende der
Reihe. Familien feiern unterschiedlich. Im Zweifel fragen Sie die Person, die Sie eingeladen hat.

## Was zieht man auf einer türkischen Hochzeit an?

Festlich. Ein Anzug oder Sakko passt, ebenso ein Kleid, ein Jumpsuit oder ein eleganter Zweiteiler.
Im Saal geht es oft schicker zu als auf einer deutschen Hochzeit.

- Weiß gehört der Braut.
- Bei einer religiösen Familie sind bedeckte Schultern und Knie eine gute Wahl. Ein Kopftuch wird
  von Gästen im Saal üblicherweise nicht erwartet.
- Findet ein Teil in der Moschee statt, ziehen alle die Schuhe aus, und Frauen bedecken das Haar.
- Nehmen Sie Schuhe, in denen Sie tanzen können.
- Zum Kına-Abend tragen viele Rot oder kräftige Farben. Fragen Sie nach, ob es einen Wunsch gibt.

## Wie viel Geld schenkt man?

Eine feste Summe gibt es nicht. Ein guter Maßstab: Geben Sie so viel, wie Sie bei einer deutschen
Hochzeit mit derselben Nähe geben würden. Üblich ist Bargeld im Umschlag. Wer Gold schenken möchte,
kauft beim türkischen Juwelier eine kleine Goldmünze, zum Beispiel einen Çeyrek.

Schreiben Sie Ihren Namen auf den Umschlag, damit sich das Paar später bedanken kann. Geschenke für
die Wohnung sind selten. Fragen Sie vorher.

## Was passiert bei der Takı?

Takı heißt wörtlich Schmuck. Gemeint ist der Teil des Abends, in dem die Gäste dem Paar ihr Geschenk
überreichen. Das Paar steht vorn, die Gäste stellen sich an, gratulieren, geben den Umschlag ab oder
stecken Gold und Geldscheine an ein Band. Danach wird ein Foto gemacht.

In manchen Familien liest jemand Namen und Geschenk am Mikrofon vor. Das ist als Dank gemeint.
Warten Sie mit dem Umschlag bis zu diesem Moment und geben Sie ihn nicht schon am Eingang ab.

## Wann sollten Sie da sein?

Fragen Sie nach zwei Zeiten: Wann öffnet der Saal, und wann zieht das Paar ein? Dazwischen liegt oft
eine Stunde, in der sich die Tische langsam füllen. Seien Sie eine halbe Stunde vor dem Einzug da.
Das Essen kommt meist erst danach, deshalb schadet eine Kleinigkeit am Nachmittag nicht.

## Der Abend aus Gästesicht

| Moment | Was Sie tun |
|---|---|
| Ankunft | Eltern am Eingang begrüßen, Platz suchen |
| Einzug des Paares | aufstehen, klatschen, den Weg frei lassen |
| Erster Tanz | zuschauen, bis alle auf die Tanzfläche gebeten werden |
| Essen und Reden | am Tisch bleiben |
| Halay | mitmachen, am Ende der Reihe |
| Takı | anstellen, gratulieren, Umschlag geben |
| Torte | nach vorn kommen, Fotos aus der zweiten Reihe |
| Abschied | kurz zu Paar und Eltern gehen |

Den ganzen Tag mit Uhrzeiten finden Sie im Ratgeber zum Ablauf einer türkischen Hochzeit.

## Wie tanzt man Halay, wenn man ihn nicht kann?

1. Stellen Sie sich ans Ende der Reihe. Vorn führt jemand mit einem Tuch und gibt die Schritte vor.
2. Nehmen Sie den kleinen Finger oder die Hand der Person neben Ihnen.
3. Schauen Sie auf die Füße neben Ihnen und machen Sie kleine Schritte.
4. Bleiben Sie zwei, drei Runden dabei. Das Muster wiederholt sich.

Es gibt viele regionale Varianten, und auch türkische Gäste kennen nicht jede. Wenn jemand nach
Ihrer Hand greift, ist das eine Einladung. Ein freundliches Kopfschütteln ist ebenso in Ordnung.

## Was sagt man zum Brautpaar?

| Türkisch | Bedeutung | Passt für |
|---|---|---|
| Tebrikler | Glückwunsch | alle |
| Allah mesut etsin | Gott mache euch glücklich | das Paar |
| Bir yastıkta kocayın | Werdet zusammen alt, wörtlich: auf einem Kissen | das Paar |
| Hayırlı olsun | Möge es Gutes bringen | die Eltern |

Ein „Herzlichen Glückwunsch“ ist genauso willkommen.

## Was ist mit Alkohol und Essen?

Das entscheidet jede Familie. Steht kein Wein auf dem Tisch, fragen Sie nicht danach.
Schweinefleisch gibt es bei muslimischen Familien in der Regel nicht. Allergien oder den Wunsch nach
vegetarischem Essen geben Sie am besten schon mit der Zusage an.

## Häufige Fragen

### Darf ich früher gehen?

Ja. Viele ältere Gäste und Familien mit Kindern gehen nach der Takı oder nach der Torte.
Verabschieden Sie sich kurz beim Paar oder bei den Eltern.

### Sind Kinder willkommen?

Meist ja. Wenn auf der Einladung nur Ihr Name steht, fragen Sie kurz nach, weil Plätze und Essen
gezählt werden.

### Brauche ich für den Kına-Abend ein eigenes Geschenk?

Das ist verschieden. In manchen Familien bringt man eine Kleinigkeit mit, in anderen schenkt man
erst zur Hochzeit. Fragen Sie eine Freundin oder Schwester der Braut.

### Verstehe ich die Ansagen ohne Türkisch?

Bei gemischten Gästen wird oft in zwei Sprachen moderiert. DJ Veys moderiert auf Deutsch und
Türkisch. Das Paar kann sich vor Takı und Halay eine kurze Erklärung für die deutschen Gäste
wünschen.
`.trim();

export const tuerkischeHochzeitAlsGastTr = `
Alman misafirler genellikle beş şeyi sorar: saat kaçta gelinir, ne giyilir, ne kadar takılır, takı
nasıl yapılır, halaya girmek gerekir mi. Cevapları düğünden bir iki hafta önce kısa bir mesajla
gönderin.

## Saat kaçta gelmeliler?

Alman misafir davetiyedeki saati dakikasıyla ciddiye alır. Salon o saatte henüz boşsa şaşırabilir.
Davetiyede 17.00 yazıyor ve giriş 18.30’da olacaksa bunu açıkça söyleyin. “Kapılar şu saatte açılır,
girişimiz şu saatte” cümlesi yeter.

Ne zaman ayrılabileceklerini de yazın. Geç saate kadar kalmak zorunda olmadıklarını bilmek onları
rahatlatır. Görmelerini istediğiniz anları belirtin.

## Ne giymeliler?

- Takım elbise ya da şık bir ceket, elbise ya da şık bir takım uygundur.
- Beyaz, Alman düğünlerinde olduğu gibi geline bırakılır.
- Omuz ve dekolte konusunda beklenti aileden aileye değişir. Muhafazakâr bir düğünse bunu baştan
  yazın.
- Dans için rahat ayakkabı işe yarar.
- Kına gecesine de davetlilerse renk isteğinizi ayrıca bildirin.

## Ne kadar takmalı?

En zor soru budur ve sabit bir cevabı yoktur. Miktar yakınlığa, misafirin imkânına ve ailelerin
alışkanlığına göre değişir. Alman arkadaşınıza “Alman bir düğünde bize yakın biri olarak ne verirsen
o uygundur” diyebilirsiniz. Para zarfta verilebilir, altın da olur. Zarfın üzerine isim yazmalarını
rica edin.

Ev eşyası getirmek isterlerse önceden sormalarını söyleyin.

## Takı merasimini nasıl anlatmalı?

Takı, hediyelerin çifte elden verildiği bölümdür. Çift önde durur, misafirler sırayla gelir, tebrik
eder, hediyesini takar ya da verir ve fotoğraf çekilir. Bazı düğünlerde takılanlar mikrofondan
okunur. Sizde okunacaksa Alman misafirlere önceden söyleyin, şaşırmasınlar.

Yüzük töreni de olacaksa iki yüzüğün kırmızı bir kurdeleyle birbirine bağlandığını ve kurdelenin
kesildiğini anlatın. Gelinin beline bağlanan kırmızı kuşak ise ayrı bir âdettir.

## Halaya katılmak zorunda mılar?

Zorunlu değil, ama davet edilirler. Halayda insanlar serçe parmaklarından ya da ellerinden tutuşur
ve sıra hâlinde oynar. Yeni başlayan biri sıranın sonuna geçsin, yanındakinin ayaklarına baksın ve
küçük adım atsın. Yanlarında duracak bir iki akrabayı ya da arkadaşı siz görevlendirin.

## Yemek ve sofrada neyi bilmeliler?

Yemeğin ne zaman ve nasıl geleceğini yazın: masaya servis mi, büfe mi. Alman misafir yemeği erken
bekleyebilir. Programı bilirse ona göre bir şeyler yiyip gelir. Konuşmalar sırasında yerlerinde
olmaları yeterlidir. Ailenin büyükleriyle tanıştırılırlarsa kısa bir selam ve tebrik güzel
karşılanır. Türkçe bir “Tebrikler” ya da “Allah mesut etsin” öğretmek isterseniz metnin altına
ekleyebilirsiniz.

## WhatsApp’tan iletilecek Almanca metin

Aşağıdaki metni kopyalayın, köşeli parantezleri doldurun ve gönderin.

Liebe Gäste, wir freuen uns sehr, dass Sie mit uns feiern. Einlass ist um [Uhrzeit], unser Einzug um
[Uhrzeit] in [Saal]. Ziehen Sie sich gern festlich an, Weiß bleibt der Braut. Bequeme Schuhe lohnen
sich.

Am Abend gibt es die Takı: Sie kommen nach vorn, gratulieren uns und überreichen Ihr Geschenk, meist
Geld im Umschlag oder Gold. Bitte schreiben Sie Ihren Namen darauf. Die Höhe entscheiden Sie selbst.

Beim Halay, unserem Reihentanz, darf jeder mitmachen. Stellen Sie sich ans Ende und machen Sie
kleine Schritte. Niemand erwartet, dass Sie die Schritte kennen.

Bei Fragen melden Sie sich gern. Bis bald, [Namen]

## Metni göndermeden önce neyi kontrol etmeli?

| Konu | Kontrol |
|---|---|
| Saat | Kapı açılışı ve giriş saati ayrı yazıldı mı |
| Adres | Salonun adı, adresi ve park bilgisi eklendi mi |
| Kıyafet | Ailenin özel isteği varsa belirtildi mi |
| Takı | Okunacaksa bu yazıldı mı |
| Yemek | Vejetaryen ya da alerji sorusu soruldu mu |
| İçki | Alkol servisi olup olmayacağı söylendi mi |

Düğün günü anonsların Almanca da yapılması bu mesajı tamamlar. DJ Veys ile çalışırsanız takı ve
halay öncesinde kısa bir Almanca açıklama isteyebilirsiniz; sunuculuğu Almanca ve Türkçe yapıyor.

## Sık sorulanlar

### Alman misafir zarf yerine hediye kartı verebilir mi?

Verebilir. Yine de ismini yazsın ve takı sırasında size elden versin.

### Çocuklar davetli mi, nasıl belirtmeli?

Türk düğünlerinde çocuklar çoğu zaman gelir. Alman misafir bunu bilmeyebilir, davetiyeye açıkça
yazın.

### Kına gecesine de Alman arkadaşlar çağrılır mı?

Aileye bağlıdır. Çağırıyorsanız gecenin kimlere açık olduğunu ve ne giyileceğini ayrıca yazın.
`.trim();

export const tuerkischeHochzeitAlsGastEn = `
You need no special skills. Dress up, bring money or gold in an envelope with your name on it, and
join the end of the line when halay starts. Families celebrate in different ways, so if you are
unsure, ask the person who invited you.

## What should you wear to a Turkish wedding?

Something festive. A suit or jacket works, and so does a dress, a jumpsuit or an elegant two-piece.
The hall is often dressier than you may expect.

- White belongs to the bride.
- With a religious family, covered shoulders and knees are a good choice. A headscarf is not usually
  expected of guests in the hall.
- If part of the day is in a mosque, everyone takes off their shoes and women cover their hair.
- Choose shoes you can dance in.
- For the kına, the henna night, many people pick red or other strong colours.

## How much money should you give?

There is no set amount. Give what you would give at any other wedding of somebody equally close to
you. Cash in an envelope is normal. If you would like to give gold, a Turkish jeweller sells small
gold coins such as the çeyrek.

Write your name on the envelope so the couple can thank you later. Gifts for the home are rare, so
ask first.

## What is the takı?

Takı means jewellery. It is also the name for the part of the evening when guests hand over their
gifts. The couple stand at the front, guests queue, congratulate them and give the envelope or pin
gold and banknotes to a ribbon. Then there is a photo.

In some families, someone reads out names and gifts over the microphone. It is meant as a thank-you.
Hold on to your envelope until this moment instead of leaving it at the door.

## When should you arrive?

Ask for two times: when the doors open and when the couple walk in. There is often an hour in
between while the tables fill up. Aim for half an hour before the entrance. Food usually comes after
that, so a snack in the afternoon is a good idea.

## The evening at a glance

| Moment | What you do |
|---|---|
| Arrival | greet the parents at the door, find your seat |
| The couple walk in | stand up, clap, keep the aisle clear |
| First dance | watch until everybody is invited up |
| Dinner and speeches | stay at your table |
| Halay | join in at the end of the line |
| Takı | queue, congratulate, hand over the envelope |
| Cake | come closer, take photos from the second row |
| Goodbye | a quick word with the couple and the parents |

## How do you dance halay if you have never tried?

1. Stand at the very end. Someone at the front leads with a cloth.
2. Take your neighbour’s little finger or hand.
3. Watch the feet next to you and keep your steps small.
4. Stay for two or three rounds. The pattern repeats.

There are many regional versions, and Turkish guests do not know them all either. If somebody
reaches for your hand, it is an invitation. A friendly shake of the head is fine too.

## What do you say to the couple?

| Turkish | Meaning | Say it to |
|---|---|---|
| Tebrikler | congratulations | anyone |
| Allah mesut etsin | may God make you happy | the couple |
| Bir yastıkta kocayın | grow old together, literally on one pillow | the couple |
| Hayırlı olsun | may it bring good things | the parents |

Plain congratulations are just as welcome.

## What about food and alcohol?

Every family decides for itself. If there is no wine on the table, do not ask for it. Muslim
families do not usually serve pork. Mention allergies or a vegetarian diet when you reply to the
invitation.

## Frequently asked questions

### Can you leave early?

Yes. Many older guests and families with children go after the takı or the cake. Say a quick goodbye
first.

### Are children welcome?

Usually. If only your name is on the invitation, check, because seats and meals are counted.

### Do you need a separate present for the henna night?

It varies. Ask one of the bride’s friends or her sister.
`.trim();

export const tuerkischeHochzeitAlsGastEs = `
No hace falta saber nada especial. Vístanse de fiesta, lleven dinero u oro en un sobre con su nombre
y únanse al final de la fila cuando empiece el halay. Cada familia celebra a su manera. Si dudan,
pregunten a quien les ha invitado.

## ¿Qué ponerse en una boda turca?

Ropa de fiesta. Sirve un traje o una americana, y también un vestido, un mono o un conjunto
elegante. En el salón la gente suele ir más arreglada de lo que imaginan.

- El blanco es para la novia.
- Con una familia religiosa, conviene cubrir hombros y rodillas. En el salón no se suele esperar que
  las invitadas lleven pañuelo.
- Si una parte es en la mezquita, todos se quitan los zapatos y las mujeres se cubren el pelo.
- Elijan zapatos con los que puedan bailar.
- Para la kına, la noche de la henna, muchos eligen rojo u otros colores vivos.

## ¿Cuánto dinero se regala?

No hay una cantidad fija. Den lo mismo que darían en otra boda de alguien igual de cercano. Lo
normal es dinero en efectivo dentro de un sobre. Quien prefiera oro puede comprar una moneda
pequeña, por ejemplo un çeyrek, en una joyería turca.

Escriban su nombre en el sobre para que la pareja pueda darles las gracias. Los regalos para la casa
son poco frecuentes. Pregunten antes.

## ¿Qué es el takı?

Takı significa joya. También se llama así la parte de la noche en que los invitados entregan su
regalo. La pareja se coloca delante, los invitados hacen cola, felicitan y dan el sobre, o prenden
oro y billetes en una cinta. Después se hace una foto.

En algunas familias alguien lee los nombres y los regalos por el micrófono. Es una forma de dar las
gracias. Guarden el sobre hasta ese momento y no lo entreguen en la puerta.

## ¿A qué hora hay que llegar?

Pregunten dos horas: cuándo abre el salón y cuándo entra la pareja. Entre una y otra suele pasar una
hora. Lleguen media hora antes de la entrada. La comida viene normalmente después, así que conviene
picar algo por la tarde.

## La noche en resumen

| Momento | Qué hacer |
|---|---|
| Llegada | saludar a los padres en la entrada, buscar sitio |
| Entrada de la pareja | levantarse, aplaudir, dejar libre el paso |
| Primer baile | mirar hasta que inviten a todos |
| Comida y discursos | quedarse en la mesa |
| Halay | unirse al final de la fila |
| Takı | hacer cola, felicitar, entregar el sobre |
| Tarta | acercarse, fotos desde la segunda fila |
| Despedida | unas palabras a la pareja y a los padres |

## ¿Cómo se baila el halay si es la primera vez?

1. Pónganse al final. Delante, alguien marca los pasos con un pañuelo.
2. Den el meñique o la mano a quien tengan al lado.
3. Miren los pies de los vecinos y den pasos cortos.
4. Quédense dos o tres vueltas. El dibujo se repite.

Hay muchas variantes regionales y tampoco los invitados turcos las conocen todas. Si alguien les
tiende la mano, es una invitación. Decir que no con una sonrisa también está bien.

## ¿Qué se le dice a la pareja?

| Turco | Significado | Para quién |
|---|---|---|
| Tebrikler | felicidades | cualquiera |
| Allah mesut etsin | que Dios los haga felices | la pareja |
| Bir yastıkta kocayın | envejezcan juntos, literalmente en una misma almohada | la pareja |
| Hayırlı olsun | que traiga cosas buenas | los padres |

Un simple felicidades es igual de bienvenido.

## Comida y alcohol

Lo decide cada familia. Si no hay vino en la mesa, no lo pidan. Las familias musulmanas no suelen
servir cerdo. Avisen de alergias o de una dieta vegetariana al confirmar la asistencia.

## Preguntas frecuentes

### ¿Se puede ir uno antes?

Sí. Muchos mayores y familias con niños se marchan después del takı o de la tarta. Despídanse antes.

### ¿Se puede ir con niños?

Casi siempre. Si en la invitación solo aparece su nombre, pregunten, porque se cuentan los
cubiertos.

### ¿Hay que llevar un regalo a la noche de la henna?

Depende de la familia. Pregunten a una amiga o a una hermana de la novia.
`.trim();

export const tuerkischeHochzeitAlsGastFr = `
Vous n’avez rien de spécial à savoir. Habillez-vous pour la fête, apportez de l’argent ou de l’or
dans une enveloppe à votre nom et rejoignez le bout de la ligne quand le halay commence. Chaque
famille a ses usages. En cas de doute, demandez à la personne qui vous a invité.

## Que porter à un mariage turc ?

Une tenue de fête. Un costume ou une veste convient, tout comme une robe, une combinaison ou un
ensemble élégant. Dans la salle, on est souvent plus habillé que vous ne l’imaginez.

- Le blanc est réservé à la mariée.
- Dans une famille pratiquante, mieux vaut couvrir les épaules et les genoux. Un foulard n’est en
  général pas attendu des invitées dans la salle.
- Si une partie a lieu à la mosquée, tout le monde se déchausse et les femmes couvrent leurs
  cheveux.
- Prenez des chaussures pour danser.
- Pour la kına, la soirée du henné, beaucoup choisissent le rouge ou des couleurs vives.

## Combien d’argent offrir ?

Il n’existe pas de montant fixe. Donnez ce que vous donneriez au mariage d’une autre personne aussi
proche. L’usage est de glisser des billets dans une enveloppe. Pour offrir de l’or, un bijoutier
turc vend de petites pièces, par exemple un çeyrek.

Écrivez votre nom sur l’enveloppe, le couple pourra ainsi vous remercier. Les cadeaux pour la maison
sont rares. Renseignez-vous d’abord.

## Qu’est-ce que le takı ?

Takı veut dire bijou. C’est aussi le nom du moment où les invités remettent leur cadeau. Le couple
se tient devant, les invités font la queue, félicitent et donnent l’enveloppe, ou épinglent de l’or
et des billets sur un ruban. Une photo suit.

Dans certaines familles, quelqu’un lit les noms et les cadeaux au micro. C’est une façon de
remercier. Gardez donc votre enveloppe jusque-là au lieu de la déposer à l’entrée.

## À quelle heure arriver ?

Demandez deux horaires : l’ouverture de la salle et l’entrée du couple. Une heure les sépare
souvent. Arrivez une demi-heure avant l’entrée. Le repas vient en général après, un encas dans
l’après-midi est donc une bonne idée.

## La soirée en un coup d’œil

| Moment | Ce que vous faites |
|---|---|
| Arrivée | saluer les parents à l’entrée, trouver sa place |
| Entrée du couple | se lever, applaudir, laisser le passage libre |
| Première danse | regarder jusqu’à ce que tous soient invités |
| Repas et discours | rester à table |
| Halay | rejoindre le bout de la ligne |
| Takı | faire la queue, féliciter, remettre l’enveloppe |
| Gâteau | s’approcher, photos depuis le deuxième rang |
| Départ | un mot au couple et aux parents |

## Comment danser le halay sans l’avoir appris ?

1. Placez-vous tout au bout. Devant, une personne donne les pas avec un mouchoir.
2. Prenez le petit doigt ou la main de votre voisin.
3. Observez les pieds à côté de vous et faites de petits pas.
4. Restez deux ou trois tours. Le motif se répète.

Il existe de nombreuses variantes régionales, et les invités turcs ne les connaissent pas toutes non
plus. Si quelqu’un vous tend la main, c’est une invitation. Refuser d’un signe de tête amical ne
vexe personne.

## Que dire aux mariés ?

| Turc | Sens | À qui |
|---|---|---|
| Tebrikler | félicitations | à tous |
| Allah mesut etsin | que Dieu vous rende heureux | au couple |
| Bir yastıkta kocayın | vieillissez ensemble, mot à mot sur un même oreiller | au couple |
| Hayırlı olsun | que cela apporte du bien | aux parents |

De simples félicitations en français font tout autant plaisir.

## Repas et alcool

Chaque famille décide. S’il n’y a pas de vin sur la table, n’en demandez pas. Les familles
musulmanes ne servent en général pas de porc. Signalez une allergie ou un régime végétarien en
répondant à l’invitation.

## Questions fréquentes

### Peut-on partir plus tôt ?

Oui. Beaucoup d’aînés et de familles avec enfants partent après le takı ou le gâteau. Dites
simplement au revoir.

### Les enfants sont-ils les bienvenus ?

Le plus souvent, oui. Si seul votre nom figure sur l’invitation, posez la question, car les couverts
sont comptés.

### Faut-il un cadeau pour la soirée du henné ?

Cela dépend de la famille. Demandez à une amie ou à une sœur de la mariée.
`.trim();

export const tuerkischeHochzeitAlsGastNl = `
U hoeft niets bijzonders te kunnen. Kleed u feestelijk, neem geld of goud mee in een envelop met uw
naam en doe achteraan mee als de halay begint. Families vieren verschillend. Twijfelt u, vraag het
dan aan degene die u heeft uitgenodigd.

## Wat trekt u aan op een Turkse bruiloft?

Netjes en feestelijk. Een pak of colbert is goed, net als een jurk, een jumpsuit of een elegante
broek met blouse. De zaal is vaak chiquer gekleed dan u gewend bent.

- Wit is voor de bruid.
- Is de familie gelovig, dan zijn bedekte schouders en knieën een goede keuze. Een hoofddoek wordt
  in de zaal meestal niet verwacht.
- Is er een deel in de moskee, dan gaan de schoenen uit en bedekken vrouwen hun haar.
- Neem schoenen waarin u kunt dansen.
- Voor de kına, de hennaavond, kiezen velen rood of andere warme kleuren.

## Hoeveel geld geeft u?

Er is geen vast bedrag. Geef wat u ook zou geven bij een andere bruiloft van iemand die u even na
staat. Contant geld in een envelop is gewoon. Wie goud wil geven, koopt bij een Turkse juwelier een
kleine gouden munt, bijvoorbeeld een çeyrek.

Zet uw naam op de envelop, dan kan het paar u later bedanken. Cadeaus voor in huis zijn zeldzaam.
Vraag er eerst naar.

## Wat is takı?

Takı betekent sieraad. Zo heet ook het deel van de avond waarin gasten hun geschenk geven. Het paar
staat vooraan, de gasten vormen een rij, feliciteren en geven de envelop af. Goud en biljetten
worden vaak aan een lint gespeld. Daarna volgt een foto.

Soms leest iemand namen en geschenken voor door de microfoon. Dat is bedoeld als dank. Bewaar uw
envelop dus tot dit moment en geef hem niet al bij de deur af.

## Hoe laat moet u er zijn?

Vraag naar twee tijden: wanneer gaat de zaal open en wanneer komt het paar binnen? Daar zit vaak een
uur tussen. Kom een halfuur voor de binnenkomst. Het eten volgt meestal pas daarna, dus een hapje
vooraf kan geen kwaad.

## De avond in het kort

| Moment | Wat u doet |
|---|---|
| Aankomst | de ouders bij de ingang begroeten, een plaats zoeken |
| Binnenkomst van het paar | opstaan, klappen, het pad vrijlaten |
| Eerste dans | kijken tot iedereen wordt uitgenodigd |
| Eten en toespraken | aan tafel blijven |
| Halay | achteraan in de rij aansluiten |
| Takı | in de rij staan, feliciteren, envelop geven |
| Taart | dichterbij komen, foto’s vanaf de tweede rij |
| Afscheid | even naar het paar en de ouders |

## Hoe danst u de halay als u hem niet kent?

1. Ga achteraan staan. Vooraan geeft iemand met een doek de passen aan.
2. Pak de pink of de hand van uw buur.
3. Let op de voeten naast u en maak kleine passen.
4. Blijf een paar rondes. Het patroon herhaalt zich.

Ook Turkse gasten kennen niet elke variant. Pakt iemand uw hand, dan is dat een uitnodiging.
Vriendelijk nee schudden mag.

## Wat zegt u tegen het bruidspaar?

| Turks | Betekenis | Voor wie |
|---|---|---|
| Tebrikler | gefeliciteerd | iedereen |
| Allah mesut etsin | moge God jullie gelukkig maken | het paar |
| Bir yastıkta kocayın | word samen oud, letterlijk op één kussen | het paar |
| Hayırlı olsun | moge het goed brengen | de ouders |

Gewoon gefeliciteerd zeggen is net zo welkom.

## Eten en alcohol

Elke familie beslist dat zelf. Staat er geen wijn op tafel, vraag er dan niet naar. Varkensvlees is
er bij islamitische families meestal niet. Geef allergieën of vegetarische wensen door als u uw
komst bevestigt.

## Veelgestelde vragen

### Mag u eerder weggaan?

Ja. Veel ouderen en gezinnen met kinderen gaan na de takı of na de taart. Neem even afscheid.

### Zijn kinderen welkom?

Meestal wel. Staat alleen uw naam op de uitnodiging, vraag het dan na.

### Geeft u ook iets op de hennaavond?

Dat verschilt per familie. Vraag het aan een vriendin of zus van de bruid.
`.trim();

export const tuerkischeHochzeitAlsGastPost: BlogPost = {
  id: 'tuerkische-hochzeit-als-gast',
  slug: 'tuerkische-hochzeit-als-gast',
  category: 'tuerkische-hochzeit',
  type: 'guide',
  status: 'published',
  publishedAt: '2026-08-23',
  updatedAt: '2026-08-23',
  tags: ['tuerkische-hochzeit', 'gaeste', 'etikette', 'halay', 'dresscode'],
  readingTimeMinutes: 4,
  links: ['/tuerkische-hochzeit', '/deutsch-tuerkische-hochzeit', '/hochzeit-events'],
  relatedAnswers: ['halay-repertoire', 'timeline-diff', 'bilingual-hosting'],
  relatedCities: ['esslingen', 'ludwigsburg'],
  relatedPosts: [
    'tuerkische-hochzeit-ablauf-musik-timing',
    'kina-gecesi-henna-abend-planen',
    'davul-zurna-halay-roman-havasi',
  ],
  translations: {
    de: {
      title: 'Als Gast auf einer türkischen Hochzeit: Kleidung, Geschenk, Halay',
      updatedAt: '2026-12-31',
      excerpt:
        'Festlich anziehen, Geld oder Gold im beschrifteten Umschlag mitbringen, zur Takı nach vorn gehen und beim Halay am Ende der Reihe mitlaufen: Viel mehr müssen Sie als Gast auf einer türkischen Hochzeit nicht wissen.',
      body: tuerkischeHochzeitAlsGastDe,
      seo: {
        metaTitle: 'Türkische Hochzeit als Gast: Kleidung & Geschenk | DJ Veys',
        metaDescription:
          'Eingeladen zu einer türkischen Hochzeit? Was Sie anziehen, wie viel Geld passt, wie die Takı abläuft und wie Sie beim Halay mitkommen.',
      },
    },
    tr: {
      slug: 'turk-dugunune-katilan-alman-misafirler',
      title: 'Alman misafirlere Türk düğünü nasıl anlatılır?',
      updatedAt: '2026-12-31',
      excerpt:
        'Alman misafirlerinize saati, kıyafeti, takıyı ve halayı düğünden önce kısaca anlatın. Aşağıda cevaplar ve WhatsApp’tan gönderebileceğiniz Almanca bir metin var.',
      body: tuerkischeHochzeitAlsGastTr,
      seo: {
        metaTitle: 'Alman Misafirler İçin Türk Düğünü Rehberi | DJ Veys',
        metaDescription:
          'Alman misafirlerin en çok sorduğu beş şey: saat, kıyafet, takı miktarı, takı merasimi ve halay. WhatsApp’tan iletilecek Almanca hazır mesajla.',
      },
    },
    en: {
      slug: 'turkish-wedding-as-a-guest',
      title: 'A guest at a Turkish wedding: what to wear, what to give, how to join in',
      updatedAt: '2026-12-31',
      excerpt:
        'Dress up, bring money or gold in an envelope with your name on it and keep it until the takı. For the halay, join at the end of the line. You do not need to know more than that.',
      body: tuerkischeHochzeitAlsGastEn,
      seo: {
        metaTitle: 'Turkish Wedding Guest Guide: Dress & Gifts | DJ Veys',
        metaDescription:
          'Invited to a Turkish wedding? What to wear, how much to give, what takı means, when to arrive and how to join the halay without knowing the steps.',
      },
    },
    es: {
      slug: 'invitado-a-una-boda-turca',
      title: 'Invitado a una boda turca: cómo vestir, qué regalar y cómo bailar',
      updatedAt: '2026-12-31',
      excerpt:
        'Vayan de fiesta y lleven dinero u oro en un sobre con su nombre. Guárdenlo hasta el takı. En el halay, únanse por el final de la fila. No hace falta saber nada más.',
      body: tuerkischeHochzeitAlsGastEs,
      seo: {
        metaTitle: 'Invitado a una boda turca: ropa y regalo | DJ Veys',
        metaDescription:
          'Qué ponerse en una boda turca, cuánto dinero regalar, qué es el takı, a qué hora llegar y cómo unirse al halay sin conocer los pasos.',
      },
    },
    fr: {
      slug: 'invite-a-un-mariage-turc',
      title: 'Invité à un mariage turc : que porter, qu’offrir et comment danser',
      updatedAt: '2026-12-31',
      excerpt:
        'Habillez-vous pour la fête et glissez de l’argent ou de l’or dans une enveloppe à votre nom. Gardez-la jusqu’au takı. Pour le halay, rejoignez le bout de la ligne. Rien d’autre n’est attendu.',
      body: tuerkischeHochzeitAlsGastFr,
      seo: {
        metaTitle: 'Invité à un mariage turc : tenue, cadeau | DJ Veys',
        metaDescription:
          'Que porter à un mariage turc, combien offrir, qu’est-ce que le takı, à quelle heure arriver et comment rejoindre le halay sans connaître les pas.',
      },
    },
    nl: {
      slug: 'uitgenodigd-op-een-turkse-bruiloft',
      title: 'Te gast op een Turkse bruiloft: kleding, cadeau en meedansen',
      updatedAt: '2026-12-31',
      excerpt:
        'Kleed u feestelijk en neem geld of goud mee in een envelop met uw naam. Geef die pas af bij de takı. Bij de halay sluit u achteraan aan. Meer voorkennis hebt u niet nodig.',
      body: tuerkischeHochzeitAlsGastNl,
      seo: {
        metaTitle: 'Te gast op een Turkse bruiloft: kleding, cadeau | DJ Veys',
        metaDescription:
          'Uitgenodigd voor een Turkse bruiloft? Wat u aantrekt, wat u geeft, wat takı is, hoe laat u komt en hoe u meedoet met de halay zonder de passen te kennen.',
      },
    },
  },
};
