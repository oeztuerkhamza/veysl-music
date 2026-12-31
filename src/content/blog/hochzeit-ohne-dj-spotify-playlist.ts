import type { BlogPost } from './types';

/**
 * Primary keyword (DE): "hochzeit ohne dj" / "spotify playlist statt dj hochzeit".
 * Top-of-funnel decision query — the reader has not yet decided whether to book anyone at
 * all. At least five competing DJs in this market run a dedicated page on it, and the same
 * question runs as a standing thread on hochzeitsforum.de and gutefrage.net.
 *
 * Editorially this post is deliberately the most concessive in the corpus: it names the
 * cases in which a playlist is genuinely the better answer and says so without hedging.
 * That is the strategy, not a weakness — a page that only argues for booking a DJ loses
 * the query to the forum threads that do concede. The sub-query "ein Freund will bei uns
 * auflegen" gets its own H2 because it is the second-most-asked variant of the same
 * decision and no competitor page in this market answers it fairly.
 *
 * Cannibalization note: was-kostet-ein-hochzeits-dj owns the cost query and
 * dj-live-band-oder-beides owns the "which kind of act" query. This post sits one step
 * earlier — "any act at all?" — and therefore names no figures whatsoever, not even the
 * attributed market ranges the cost article carries.
 */
export const hochzeitOhneDjDe = `
Für ein Essen im kleinen Kreis reicht eine Playlist völlig. Soll der Abend auf der Tanzfläche
stattfinden, reicht sie meist nicht. Der Unterschied liegt selten an den Liedern. Er liegt daran,
dass eine Playlist nicht merkt, was im Raum passiert.

## DJ oder Playlist: die Entscheidung in einer Tabelle

Zählen Sie, welche Spalte öfter auf Ihre Feier zutrifft.

| Frage | Playlist | DJ |
|---|---|---|
| Was machen die Gäste vor allem? | essen und reden | tanzen |
| Wie viele kommen? | eine oder zwei Tafeln | ein ganzer Saal |
| Gibt es Einzug, ersten Tanz, Reden, Torte? | kaum etwas davon | mehrere Punkte mit Musik |
| Wer feiert mit? | ein Freundeskreis | drei Generationen oder zwei Kulturen |
| Hat die Location eine passende Anlage? | ja, und Sie haben sie getestet | nein oder unklar |
| Wer kümmert sich den Abend über? | eine Person, die es gern macht | niemand möchte das übernehmen |

Bei drei oder mehr Treffern rechts wird eine Playlist den Abend wahrscheinlich nicht tragen.
Überwiegt die linke Spalte, können Sie sich das Geld für den DJ sparen.

## Hochzeit ohne DJ: Für welche Feiern passt das?

- Mittagessen oder Kaffee nach dem Standesamt
- Abendessen mit der engsten Familie
- Gartenfeier, bei der Musik nur im Hintergrund läuft
- Sektempfang, wenn die große Feier an einem anderen Tag stattfindet

In diesen Fällen wäre ein DJ zu viel. Eine gute Playlist und ein ordentlicher Lautsprecher genügen.

## Was macht ein DJ, was eine Playlist nicht kann?

**Er sieht die Tanzfläche.** Gehen nach dem dritten Lied alle zurück an die Tische, spielt die
Playlist trotzdem das vierte aus derselben Reihe. Ein DJ wechselt.

**Er gleicht die Lautstärke aus.** Alte und neue Aufnahmen sind unterschiedlich laut. Auf einer
großen Anlage hört man das deutlich.

**Er sagt an.** Jemand muss die Gäste zum ersten Tanz bitten, die Torte ankündigen und das Mikrofon
für die Rede bereithalten. Ohne DJ landet das bei den Trauzeugen.

**Er nimmt Wünsche an und lehnt sie ab.** Am Handy entscheidet, wer gerade daneben steht.

**Er bringt die Technik mit.** Dazu gehören Ersatzgeräte, falls etwas ausfällt.

## Playlist für die Hochzeit erstellen: Schritt für Schritt

1. **Drei Listen statt einer.** Je eine für Empfang, Essen und Tanz. So läuft beim Hauptgang kein
   Partyhit.
2. **Genug Titel sammeln.** Bei dreieinhalb Minuten pro Lied brauchen Sie etwa 17 Titel pro Stunde.
   Für vier Stunden Tanz sind das rund 70. Nehmen Sie ein Drittel mehr, falls es länger geht.
3. **Gästewünsche vorher einholen.** Eine Zeile in der Einladung genügt: „Zu welchem Lied tanzt ihr
   garantiert?“ Sie wählen aus und sortieren ein. Eine offene Liste, in die jeder schreiben kann,
   wird schnell unübersichtlich.
4. **Reihenfolge festlegen.** Zufallswiedergabe aus. Beginnen Sie mit Liedern, die alle kennen, und
   legen Sie nach drei oder vier schnellen Titeln einen langsameren ein.
5. **Herunterladen.** Bei Spotify geht das für Playlists nur mit Premium. Ihr Gerät muss außerdem
   mindestens alle 30 Tage online gewesen sein.
6. **Pausen entfernen.** In den Einstellungen zur Wiedergabe gibt es eine Funktion, die Titel
   ineinander überblendet.
7. **Handy vorbereiten.** Flugmodus an, Benachrichtigungen aus, Ladekabel angeschlossen,
   Bildschirmsperre bekannt.
8. **Eine Person bestimmen.** Sie startet die Listen, regelt die Lautstärke und weiß, wo der
   Sicherungskasten ist. Das Brautpaar sollte es nicht sein.

## Welche Technik brauchen Sie?

Ein Bluetooth-Lautsprecher reicht für einen Tisch auf der Terrasse. Für einen Saal, in dem getanzt
wird, brauchen Sie zwei große Lautsprecher auf Stativen, ein kleines Mischpult und ein Mikrofon. Das
kann man mieten.

Fragen Sie bei der Location nach der Hausanlage: Ist sie für Hintergrundmusik gedacht oder zum
Tanzen? Welcher Anschluss ist vorhanden? Probieren Sie alles vor der Feier mit Ihrem Handy und einem
Kabel aus. Stehen Sie dabei auch hinten im Raum.

## Müssen Sie die Feier bei der GEMA anmelden?

Eine private Feier braucht laut GEMA keine Lizenz. Für „privat“ spricht, dass Sie alle Gäste
persönlich eingeladen haben. Öffentlich wird eine Veranstaltung, wenn jeder kommen kann, zum
Beispiel über Plakate oder verkaufte Karten.

Spotify erlaubt nur die persönliche, nicht kommerzielle Nutzung und schließt das Abspielen in
Betrieben wie Bars und Restaurants aus. Was das für eine private Feier im gemieteten Raum bedeutet,
steht dort nicht ausdrücklich. Fragen Sie im Zweifel die Location, wie andere Paare es lösen.

## Ein Freund legt auf: Geht das?

Ja, wenn er schon vor Publikum gespielt hat. Klären Sie drei Dinge vorher:

- **Will er das wirklich?** Er isst dann nebenbei und tanzt kaum mit.
- **Woher kommt die Anlage?** Laptop und Controller reichen für einen Saal nicht.
- **Was passiert, wenn er krank wird?** Mit einem DJ regeln Sie das im Vertrag. Bei einem Freund
  brauchen Sie eine Liste in der Hinterhand.

Eine gute Aufteilung: Der Freund übernimmt den Empfang oder die letzte Stunde, der DJ alles
dazwischen.

## Beides verbinden: Playlist am Nachmittag, DJ am Abend

Sie können beim Empfang selbst Musik laufen lassen und den DJ erst ab dem Einzug oder nach dem Essen
buchen. Das verkürzt die Spielzeit. Bei DJ Veys gehören Ton, Licht, Aufbau und Abbau dazu. Für den
Aufbau kommt er zwei bis drei Stunden vorher. Diese Zeit zählt nicht zur Spielzeit.

## Häufige Fragen

### Wie viele Lieder braucht man für eine Hochzeit?

Für Empfang, Essen und vier Stunden Tanz kommen leicht 130 bis 150 Titel zusammen. Entscheidend ist,
dass sie nach Abschnitten sortiert sind.

### Reicht ein kostenloses Spotify-Konto?

Dafür nicht. Ohne Premium lassen sich Playlists nicht herunterladen, und zwischen den Liedern läuft
Werbung.

### Was ist mit türkischer oder kurdischer Musik?

Halays leben davon, dass jemand sie verlängert, solange die Reihe tanzt. In einer Playlist endet der
Halay nach vier Minuten, auch wenn gerade alle aufgestanden sind.

### Kann der DJ unsere eigene Playlist spielen?

Ja. Schicken Sie Ihre Lieblingslieder und die Lieder, die Sie nicht hören möchten. Der DJ baut sie
an der passenden Stelle ein.
`.trim();

export const hochzeitOhneDjTr = `
Nikâhtan sonra yakın aileyle yenen bir yemekte çalma listesi fazlasıyla yeter. Halay çekilecek bir
salon düğününde çoğu zaman yetmez. Liste, halayın başındaki teyzenin yorulduğunu da pistin
boşaldığını da görmez.

## DJ mi, çalma listesi mi? Karar tablosu

| Soru | Liste yeter | DJ gerekir |
|---|---|---|
| Misafirler ne yapacak? | yemek, sohbet | halay, dans |
| Kaç kişi? | bir iki uzun masa | bir salon dolusu |
| Giriş, takı, pasta, konuşma var mı? | neredeyse hiç | birkaçı var |
| Kimler geliyor? | tek bir arkadaş grubu | üç kuşak ya da iki kültür |
| Salonun sistemi | denendi, çalışıyor | yok ya da belirsiz |
| Kim ilgilenecek? | istekli biri var | kimse istemiyor |

Sağda üç ya da daha fazla satır işaretlediyseniz liste geceyi büyük ihtimalle taşımaz.

## Hangi kutlamalarda DJ’e gerek yok?

- Standesamt çıkışında yemek ya da kahve
- Evde, yakın akrabayla söz ya da nişan
- Bahçede, müziğin fonda kaldığı bir davet

Bu kutlamalarda parayı başka yere ayırabilirsiniz.

## Listenin yapamadığı beş şey

1. **Halayı uzatmak.** Herkes yeni kalkmışken şarkı biter. DJ parçayı döndürür ya da aynı havada
   devam eder.
2. **Yön değiştirmek.** Üç parça tutmadıysa dördüncüsü de tutmaz. Liste yine de çalar.
3. **Sesi ayarlamak.** Eski kayıtla yeni kayıt aynı yükseklikte değildir.
4. **Anons yapmak.** Takıya kim gelecek, pasta ne zaman, bunu biri söylemeli. İki dil gerekiyorsa iş
   daha da zorlaşır.
5. **İstek geri çevirmek.** Telefonun başında kim duruyorsa onun dediği olur.

## Düğün için çalma listesi nasıl hazırlanır?

1. Üç liste yapın: karşılama, yemek, dans.
2. Üç buçuk dakikalık şarkılarla saatte yaklaşık 17 parça gerekir. Dört saatlik dans için 70 parça
   toplayın, üçte bir de yedek ekleyin.
3. Halayları art arda koyun, aralarına pop bölümleri girsin.
4. Karışık çalmayı kapatın.
5. Listeleri indirin. Spotify’da bunun için Premium gerekir, telefonun da 30 günde en az bir kez
   internete bağlanmış olması gerekir.
6. Şarkıların birbirine geçişini oynatma ayarlarından açın.
7. Telefonu uçak moduna alın, şarja takın, bildirimleri kapatın.
8. Listeyi başlatacak ve sesi ayarlayacak bir kişi seçin. Gelin ya da damat olmasın.
9. Düğünden önce salonda, salonun kendi sistemiyle deneyin.

## GEMA’ya bildirmek gerekir mi?

GEMA’nın sayfasına göre özel kutlama için lisans gerekmez. Misafirleri tek tek siz davet ettiyseniz
bu özel kutlamaya işaret eder. Afişle duyurulan ya da biletli bir gece ise halka açık sayılır (31
Aralık 2026’da okundu).

Spotify hesabı yalnız kişisel ve ticari olmayan kullanım içindir. Kiralık salonda yapılan özel düğün
hakkında orada açık bir cümle yok. Emin değilseniz salona sorun.

## Arkadaşımız çalsa olur mu?

Kalabalık önünde çalmışsa olur. Önce şunları konuşun:

- Bütün gece masaya oturamayacağını biliyor mu?
- Hoparlör ve mikrofonu kim getiriyor? Dizüstü bilgisayar salona yetmez.
- Hastalanırsa kim çalacak?
- Halay ve oyun havası arşivi var mı, yoksa yalnız kulüp müziği mi çalıyor?

Güzel bir ara yol: Karşılamayı ya da son saati arkadaşınız çalar, arasını DJ üstlenir.

## İkisini birleştirmek

Karşılamada kendi listeniz çalabilir, DJ çiftin girişinden itibaren başlar. Böylece çalma süresi
kısalır. DJ Veys’te ses, ışık, kurulum ve toplama hizmete dahildir. Kurulum süresi çalma süresinden
sayılmaz.

## Sık sorulanlar

### Ücretsiz Spotify hesabı yeter mi?

Yetmez. Listeleri indiremezsiniz ve şarkıların arasına reklam girer.

### DJ bizim listemizi çalar mı?

Evet. Sevdiğiniz ve duymak istemediğiniz parçaları gönderin. DJ onları yeri gelince çalar.

### Kınada çalma listesi olur mu?

Evde yapılan küçük bir kınada olur. Gelin girişi ve kına türküsü için ayrı bir liste hazırlayın ki
tam o anda reklam ya da yanlış şarkı girmesin.
`.trim();

export const hochzeitOhneDjEn = `
For a meal with a small group, a playlist is all you need. If the evening is meant to happen on the
dance floor, it is usually not enough. The songs are rarely the problem. A playlist simply does not
notice what is going on in the room.

## Playlist or DJ: which suits your wedding?

Count which column describes your party more often.

| Question | Playlist | DJ |
|---|---|---|
| What will guests mostly do? | eat and talk | dance |
| How many are coming? | one or two long tables | a whole hall |
| Entrance, first dance, speeches, cake? | hardly any of these | several moments with music |
| Who is celebrating? | a circle of friends | three generations or two cultures |
| Does the venue have a suitable sound system? | yes, and you have tested it | no, or not sure |
| Who looks after it all evening? | one person who enjoys it | nobody wants the job |

With three or more answers on the right, a playlist will probably not carry the evening. If the left
column wins, you can do without a DJ and keep the money.

## Which weddings work without a DJ?

- Lunch or coffee after the register office
- Dinner with the closest family
- A garden party with music only in the background
- A drinks reception when the big party is on another day

A DJ would be too much here. A good playlist and a decent speaker will do.

## What can a DJ do that a playlist cannot?

**Watch the floor.** If everyone sits down after the third song, a playlist still plays a fourth of
the same kind. A DJ changes direction.

**Even out the volume.** Old and new recordings differ in loudness, and a large system makes that
obvious.

**Make announcements.** Someone has to call guests to the first dance, announce the cake and have
the microphone ready for speeches. Without a DJ, your wedding party gets the job.

**Take and refuse requests.** With a phone, whoever is standing next to it decides.

**Bring the equipment.** That includes spares in case something fails.

## How do you make a wedding playlist?

1. **Make three lists.** One each for reception, dinner and dancing, so no party hit plays over the
   main course.
2. **Collect enough titles.** At three and a half minutes a song you need about 17 per hour. Four
   hours of dancing means around 70. Add a third in case you go on longer.
3. **Gather guest requests early.** One line in the invitation will do: ‘Which song will definitely
   get you dancing?’ You choose and sort. A list anyone can edit soon gets messy.
4. **Fix the order.** Turn shuffle off. Start with songs everyone knows, and after three or four
   fast ones add a slower one.
5. **Download.** On Spotify, downloading playlists needs Premium. Your device must also go online at
   least once every 30 days.
6. **Remove gaps.** The playback settings can fade one track into the next.
7. **Prepare the phone.** Flight mode on, notifications off, charger plugged in, screen lock code
   known.
8. **Name one person.** They start the lists, set the volume and know where the fuse box is. It
   should not be either of you.

## What equipment do you need?

A Bluetooth speaker is enough for one table on a terrace. For a hall with dancing you need two large
speakers on stands, a small mixer and a microphone, all of which can be hired.

Ask the venue about its own system. Is it meant for background music or for dancing? Which
connection does it have? Try everything beforehand with your phone and a cable, and listen from the
back of the room too.

## Do you have to register the party with GEMA?

GEMA is Germany’s music rights society. It says a private party needs no licence. Having invited all
guests personally points to ‘private’. An event becomes public when anyone can come, for instance
through posters or ticket sales.

Spotify allows personal, non-commercial use only and rules out playing it in businesses such as bars
and restaurants. It does not say expressly what that means for a private party in a hired room. If
in doubt, ask the venue how other couples handle it.

## Can a friend be your DJ?

Yes, if they have played to an audience before. Settle three things first:

- **Do they really want to?** They will grab their food in between and hardly dance.
- **Where does the sound system come from?** A laptop and controller are not enough for a hall.
- **What if they are ill?** With a DJ the contract covers this. With a friend you need a list in
  reserve.

A good split gives the friend the reception or the last hour and a DJ everything in between.

## Can you combine a playlist and a DJ?

Yes. Run your own music at the reception and book a DJ from the entrance or from after dinner, which
shortens the playing time. With DJ Veys, sound, lights, setting up and packing away are included. He
arrives two to three hours early to set up, and this is not counted as playing time.

## Frequently asked questions

### How many songs do you need for a wedding?

Reception, dinner and four hours of dancing easily add up to 130 to 150 titles. What counts is
sorting them by part of the day.

### Is a free Spotify account enough?

Not for this. Without Premium you cannot download playlists, and adverts run between songs.

### What about Turkish or Kurdish music?

A halay, the line dance, depends on someone stretching it while the line keeps going. On a playlist
it ends after four minutes, even if everyone has just stood up.

### Can a DJ play our own playlist?

Yes. Send your favourites and the songs you do not want. The DJ will work them in where they fit.
`.trim();

export const hochzeitOhneDjSpotifyPlaylistEs = `
Para una comida con pocas personas, una lista de canciones basta de sobra. Si la fiesta va a vivirse
en
la pista, casi nunca es suficiente. La diferencia rara vez está en las canciones: la lista no se
entera
de lo que pasa en la sala.

## ¿DJ o lista de canciones? La decisión en una tabla

Cuenten qué columna describe más veces su fiesta.

| Pregunta | Lista | DJ |
|---|---|---|
| ¿Qué harán sobre todo los invitados? | comer y charlar | bailar |
| ¿Cuántos vienen? | una o dos mesas largas | un salón entero |
| ¿Hay entrada, primer baile, discursos, tarta? | casi nada de eso | varios momentos con música |
| ¿Quiénes celebran? | un grupo de amigos | tres generaciones o dos culturas |
| ¿El local tiene un equipo adecuado? | sí, y lo han probado | no o no está claro |
| ¿Quién se ocupa toda la noche? | alguien que lo hace con gusto | nadie quiere encargarse |

Con tres o más respuestas en la columna derecha, es probable que la lista no sostenga la noche. Si
gana la izquierda, pueden ahorrarse el dinero del DJ.

## Boda sin DJ: ¿en qué celebraciones funciona?

- Comida o café después de la boda civil
- Cena con la familia más cercana
- Fiesta en el jardín con la música solo de fondo
- Cóctel, si la gran fiesta es otro día

En estos casos un DJ sobraría. Bastan una buena lista y un altavoz decente.

## ¿Qué hace un DJ que una lista no puede?

**Ve la pista.** Si tras la tercera canción todos vuelven a las mesas, la lista pone igualmente la
cuarta del mismo tipo. Un DJ cambia.

**Iguala el volumen.** Las grabaciones antiguas y nuevas suenan distinto de fuerte, y en un equipo
grande se nota mucho.

**Hace los anuncios.** Alguien debe llamar al primer baile, anunciar la tarta y tener listo el
micrófono para el discurso. Sin DJ, les toca a los testigos.

**Acepta y rechaza peticiones.** En un móvil decide quien esté al lado en ese momento.

**Trae la técnica.** Incluidos los aparatos de repuesto por si algo falla.

## Cómo preparar la lista paso a paso

1. **Tres listas en vez de una.** Cóctel, cena y baile. Así no suena un éxito de fiesta durante el
   plato principal.
2. **Reunir suficientes títulos.** Con tres minutos y medio por canción, salen unas 17 por hora.
   Para
   cuatro horas de baile son unas 70. Añadan un tercio por si se alarga.
3. **Pedir antes las sugerencias.** Basta una línea en la invitación: «¿Con qué canción salen a
   bailar
   seguro?». Ustedes eligen y ordenan. Una lista abierta donde todos escriben se desordena pronto.
4. **Fijar el orden.** Desactiven la reproducción aleatoria. Empiecen con canciones conocidas y,
   tras
   tres o cuatro rápidas, pongan una más lenta.
5. **Descargar.** En Spotify, las listas solo se pueden descargar con Premium. Además, el aparato
   debe
   haberse conectado a internet al menos cada 30 días.
6. **Quitar los silencios.** En los ajustes de reproducción hay una función que funde una canción
   con
   la siguiente.
7. **Preparar el móvil.** Modo avión, notificaciones apagadas, cargador puesto y código de bloqueo
   conocido.
8. **Nombrar a una persona.** Pone las listas, regula el volumen y sabe dónde está el cuadro
   eléctrico.
   No deberían ser los novios.

## ¿Qué equipo hace falta?

Un altavoz Bluetooth basta para una mesa en la terraza. Para un salón donde se baila hacen falta dos
altavoces grandes en trípodes, una pequeña mesa de mezclas y un micrófono. Todo eso se puede
alquilar.

Pregunten al local por su equipo: ¿está pensado para música de fondo o para bailar? ¿Qué conexión
tiene? Pruébenlo antes con su móvil y un cable, y escuchen también desde el fondo de la sala.

## ¿Hay que registrar la fiesta en la GEMA?

La GEMA es la entidad alemana de gestión de derechos de autor. Según ella, una fiesta privada no
necesita licencia. Haber invitado personalmente a todos habla a favor de que sea privada. Un acto es
público cuando puede
entrar cualquiera, por ejemplo anunciado con carteles o con entradas a la venta.

Spotify solo permite el uso personal y no comercial, y excluye reproducirlo en negocios como bares y
restaurantes. No dice expresamente qué significa eso para una fiesta privada en un salón alquilado.
En
caso de duda, pregunten al local cómo lo resuelven otras parejas.

## ¿Puede pinchar un amigo?

Sí, si ya ha pinchado ante público. Aclaren antes tres cosas:

- **¿De verdad quiere?** Cenará sobre la marcha y apenas bailará.
- **¿De dónde sale el equipo?** Un portátil y una controladora no bastan para un salón.
- **¿Y si enferma?** Con un DJ se regula en el contrato. Con un amigo necesitan una lista de
  reserva.

Un buen reparto es que el amigo se ocupe del cóctel o de la última hora, y el DJ de todo lo demás.

## Combinar: lista por la tarde y DJ por la noche

Pueden poner su propia música en el cóctel y contratar al DJ desde la entrada o después de cenar.
Así
se acortan sus horas. Con DJ Veys se incluyen sonido, luces, montaje y desmontaje. Llega de dos a
tres
horas antes para montar, y ese tiempo no cuenta como tiempo de música.

## Preguntas frecuentes

### ¿Cuántas canciones necesita una boda?

Para cóctel, cena y cuatro horas de baile salen fácilmente de 130 a 150. Lo decisivo es que estén
ordenadas por momentos.

### ¿Sirve una cuenta gratuita de Spotify?

Para esto no. Sin Premium no se pueden descargar listas y suena publicidad entre canciones.

### ¿Qué pasa con la música turca o kurda?

El halay, baile en fila, necesita que alguien lo alargue mientras la gente sigue bailando. En una
lista
acaba a los cuatro minutos, aunque todos se acaben de levantar.

### ¿Puede el DJ usar nuestra propia lista?

Sí. Envíen sus canciones favoritas y las que no quieren oír. El DJ las coloca en su momento.
`.trim();

export const hochzeitOhneDjSpotifyPlaylistFr = `
Pour un repas en petit comité, une playlist suffit. Si la soirée doit se passer sur la piste, elle
ne suffit souvent pas. La différence tient rarement aux chansons. Une playlist ne remarque pas ce
qui se passe dans la salle.

## DJ ou playlist : comment décider ?

Regardez quelle colonne correspond le plus souvent à votre fête.

| Question | Playlist | DJ |
|---|---|---|
| Que font surtout les invités ? | manger et discuter | danser |
| Combien sont-ils ? | une ou deux tablées | toute une salle |
| Entrée, ouverture de bal, discours, gâteau ? | presque rien de cela | plusieurs moments en musique |
| Qui fait la fête ? | un groupe d’amis | trois générations ou deux cultures |
| Le lieu a-t-il une sono adaptée ? | oui, et vous l’avez testée | non ou incertain |
| Qui s’en occupe toute la soirée ? | une personne qui aime le faire | personne ne le souhaite |

À partir de trois réponses à droite, une playlist ne portera probablement pas la soirée. Si la
colonne de gauche domine, vous pouvez économiser le DJ.

## Pour quelles fêtes un mariage sans DJ convient-il ?

- déjeuner ou goûter après le Standesamt, le mariage civil en Allemagne
- dîner avec la famille proche
- fête au jardin avec de la musique en fond seulement
- vin d’honneur, quand la grande fête a lieu un autre jour

Dans ces cas, un DJ serait de trop. Une bonne playlist et une enceinte correcte suffisent.

## Que fait un DJ qu’une playlist ne fait pas ?

**Il voit la piste.** Si tout le monde retourne s’asseoir après le troisième titre, la playlist
enchaîne quand même le quatrième de la même série. Un DJ change.

**Il égalise le volume.** Anciens et nouveaux enregistrements n’ont pas le même niveau, et une
grosse sono le fait entendre.

**Il annonce.** Quelqu’un doit appeler à l’ouverture de bal, annoncer le gâteau et tenir le micro
prêt. Sans DJ, cela revient aux témoins.

**Il accepte ou refuse les demandes.** Sur un téléphone, décide la personne qui se trouve à côté.

**Il apporte le matériel,** avec des appareils de secours en cas de panne.

## Comment préparer une playlist de mariage ?

1. **Trois listes au lieu d’une.** Accueil, repas, danse. Ainsi, aucun tube de fête ne tombe pendant
   le plat principal.
2. **Réunir assez de titres.** À trois minutes et demie par chanson, il en faut environ 17 par
   heure. Quatre heures de danse en demandent près de 70, plus un tiers en réserve.
3. **Demander les souhaits avant.** Une ligne sur l’invitation suffit : « Sur quelle chanson
   danserez-vous à coup sûr ? » Vous triez ensuite. Une liste ouverte à tous devient vite confuse.
4. **Fixer l’ordre.** Désactivez la lecture aléatoire. Commencez par des titres connus et glissez un
   morceau plus lent après trois ou quatre rapides.
5. **Télécharger.** Sur Spotify, les playlists ne se téléchargent qu’avec Premium. L’appareil doit
   aussi s’être connecté au moins tous les 30 jours.
6. **Supprimer les blancs.** Les réglages de lecture proposent un fondu enchaîné.
7. **Préparer le téléphone.** Mode avion, notifications coupées, chargeur branché, code d’écran
   connu.
8. **Désigner une personne.** Elle lance les listes, règle le volume et sait où est le tableau
   électrique. Ce ne doit pas être le couple.

## De quel matériel avez-vous besoin ?

Une enceinte Bluetooth suffit pour une table en terrasse. Pour une salle où l’on danse, il faut deux
grandes enceintes sur pieds, une petite table de mixage et un micro. Tout cela se loue.

Demandez au lieu si sa sono sert au fond sonore ou à la danse, et quel branchement elle propose.
Essayez avant la fête avec votre téléphone et un câble, en écoutant aussi du fond de la salle.

## Faut-il déclarer la fête à la GEMA en Allemagne ?

La GEMA est la société allemande de droits musicaux. Selon elle, une fête privée ne demande pas de
licence. Avoir invité chaque personne vous-mêmes plaide pour le caractère privé. Une fête devient
publique quand n’importe qui peut venir, par exemple par des affiches ou des billets en vente.

Spotify n’autorise que l’usage personnel, non commercial, et exclut la diffusion dans des commerces
comme les bars et les restaurants. Le texte ne dit pas expressément ce que cela implique pour une
fête privée en salle louée. En cas de doute, demandez au lieu comment font les autres couples. Hors
d’Allemagne, renseignez-vous sur les règles du pays.

## Un ami aux platines : est-ce possible ?

Oui, s’il a déjà joué devant un public. Réglez trois points :

- **En a-t-il vraiment envie ?** Il mangera sur le pouce et dansera peu.
- **D’où vient la sono ?** Un ordinateur et un contrôleur ne suffisent pas pour une salle.
- **Et s’il tombe malade ?** Avec un DJ, le contrat le prévoit. Avec un ami, gardez une liste en
  réserve.

Un bon partage : l’ami prend l’accueil ou la dernière heure, le DJ le reste.

## Peut-on combiner les deux ?

Vous pouvez gérer vous-mêmes le vin d’honneur et ne prendre le DJ qu’à partir de l’entrée ou après
le repas. Le temps de jeu diminue. Chez DJ Veys, son, lumière, montage et démontage sont compris. Il
installe deux à trois heures avant, hors temps de jeu.

## Questions fréquentes

### Combien de chansons faut-il pour un mariage ?

Accueil, repas et quatre heures de danse font facilement 130 à 150 titres. L’essentiel est de les
classer par moment.

### Un compte Spotify gratuit suffit-il ?

Pas pour cela. Sans Premium, impossible de télécharger les playlists, et de la publicité passe entre
les titres.

### Et la musique turque ou kurde ?

Un halay, la danse en ligne, dépend de quelqu’un qui le prolonge tant que la ligne tourne. Dans une
playlist, il s’arrête après quatre minutes, même quand tout le monde vient de se lever.

### Le DJ peut-il passer notre playlist ?

Oui. Envoyez vos titres préférés et ceux que vous refusez. Il les place au bon moment.
`.trim();

export const hochzeitOhneDjSpotifyPlaylistNl = `
Voor een etentje in kleine kring is een playlist ruim voldoende. Moet de avond zich op de dansvloer
afspelen, dan meestal niet. Het verschil zit zelden in de nummers. Een afspeellijst merkt niet wat
er in de zaal gebeurt.

## Dj of playlist: de keuze in één tabel

Tel welke kolom vaker op uw feest past.

| Vraag | Playlist | Dj |
|---|---|---|
| Wat doen de gasten vooral? | eten en praten | dansen |
| Hoeveel komen er? | een of twee tafels | een volle zaal |
| Zijn er binnenkomst, eerste dans, toespraken, taart? | nauwelijks | meerdere momenten met muziek |
| Wie viert mee? | een vriendengroep | drie generaties of twee culturen |
| Heeft de locatie een passende installatie? | ja, en u hebt haar getest | nee of onduidelijk |
| Wie zorgt er de hele avond voor? | iemand die het graag doet | niemand wil dat op zich nemen |

Komt u drie keer of vaker rechts uit, dan draagt een playlist de avond waarschijnlijk niet. Wint de
linkerkolom, dan kunt u het geld voor een dj uitsparen.

## Bruiloft zonder dj: bij welke feesten past dat?

- Lunch of koffie na het burgerlijk huwelijk
- Diner met de naaste familie
- Tuinfeest waar de muziek alleen op de achtergrond klinkt
- Borrel met bubbels, als het grote feest op een andere dag is

Hier is een dj te veel. Een goede playlist en een degelijke speaker zijn genoeg.

## Wat kan een dj wat een playlist niet kan?

**Hij ziet de dansvloer.** Gaat iedereen na het derde nummer weer zitten, dan speelt de lijst toch
het vierde uit dezelfde hoek. Een dj schakelt om.

**Hij trekt het volume gelijk.** Oude en nieuwe opnames zijn niet even luid. Op een grote
installatie hoort u dat duidelijk.

**Hij kondigt aan.** Iemand moet de gasten voor de eerste dans uitnodigen, de taart aankondigen en
de microfoon voor de toespraak klaarhouden. Zonder dj komt dat bij de getuigen terecht.

**Hij neemt verzoekjes aan en wijst ze af.** Bij een telefoon beslist wie er toevallig naast staat.

**Hij brengt de techniek mee.** Daarbij horen reserveapparaten voor als iets uitvalt.

## Een playlist voor uw bruiloft maken: stap voor stap

1. **Drie lijsten in plaats van één.** Eén voor de ontvangst, één voor het eten en één om te dansen.
   Dan klinkt er geen feesthit bij het hoofdgerecht.
2. **Genoeg nummers verzamelen.** Bij drieënhalve minuut per nummer hebt u ongeveer 17 nummers per
   uur nodig. Voor vier uur dansen zijn dat er circa 70. Neem een derde meer voor uitloop.
3. **Verzoekjes vooraf vragen.** Eén regel in de uitnodiging is genoeg: ‘Op welk nummer staat u
   beslist op?’ U kiest en sorteert. Een open lijst waarin iedereen kan schrijven, wordt snel
   rommelig.
4. **Volgorde vastleggen.** Zet willekeurig afspelen uit. Begin met nummers die iedereen kent en zet
   na drie of vier snelle een rustiger nummer.
5. **Downloaden.** Bij Spotify kan dat voor playlists alleen met Premium. Uw toestel moet bovendien
   minstens elke 30 dagen online zijn geweest.
6. **Stiltes wegnemen.** Bij de afspeelinstellingen zit een functie die nummers in elkaar laat
   overvloeien.
7. **Telefoon klaarmaken.** Vliegtuigstand aan, meldingen uit, oplader erin, de schermcode bekend.
8. **Iemand aanwijzen.** Die persoon start de lijsten, regelt het volume en weet waar de
   zekeringkast is. Niet het bruidspaar zelf.

## Welke apparatuur hebt u nodig?

Een bluetoothspeaker volstaat voor een tafel op het terras. Voor een zaal waarin gedanst wordt, hebt
u twee grote speakers op statieven, een klein mengpaneel en een microfoon nodig. Die kunt u huren.

Vraag de locatie naar de eigen installatie: is die voor achtergrondmuziek bedoeld of om te dansen?
Welke aansluiting is er? Test alles vooraf met uw telefoon en een kabel, en luister ook achter in de
zaal.

## Moet u het feest aanmelden bij de GEMA?

De GEMA is de Duitse organisatie voor muziekrechten. Volgens haar heeft een privéfeest geen licentie
nodig. Dat u alle gasten persoonlijk hebt uitgenodigd, wijst erop dat het feest privé is. Openbaar
wordt het als iedereen kan komen, bijvoorbeeld via affiches of kaartverkoop. In Nederland en België
gelden eigen regels.

Spotify staat alleen persoonlijk, niet-commercieel gebruik toe en sluit afspelen in zaken zoals bars
en restaurants uit. Wat dat voor een privéfeest in een gehuurde ruimte betekent, staat daar niet
uitdrukkelijk. Vraag bij twijfel de locatie hoe andere paren dat oplossen.

## Een vriend als dj: kan dat?

Ja, als hij al eens voor publiek heeft gedraaid. Bespreek drie dingen vooraf:

- **Wil hij dit echt?** Hij eet dan tussendoor en danst nauwelijks mee.
- **Waar komt de installatie vandaan?** Laptop en controller zijn niet genoeg voor een zaal.
- **Wat als hij ziek wordt?** Met een dj regelt u dat in het contract. Bij een vriend hebt u een
  lijst achter de hand nodig.

Een goede verdeling: de vriend doet de ontvangst of het laatste uur, de dj alles daartussen.

## Combineren: overdag een playlist, ’s avonds een dj

U kunt bij de ontvangst zelf muziek laten lopen en de dj pas vanaf de binnenkomst of na het eten
boeken. Dat scheelt speeltijd. Bij DJ Veys horen geluid, licht, opbouw en afbouw erbij. Hij komt
twee tot drie uur eerder om op te bouwen, en die uren rekent hij niet als speeltijd.

## Veelgestelde vragen

### Hoeveel nummers hebt u voor een bruiloft nodig?

Voor ontvangst, eten en vier uur dansen komt u al snel op 130 tot 150 nummers. Belangrijk is dat ze
per onderdeel gesorteerd zijn.

### Is een gratis Spotify-account genoeg?

Hiervoor niet. Zonder Premium kunt u playlists niet downloaden en klinkt er reclame tussen de
nummers.

### Hoe zit het met Turkse of Koerdische muziek?

Een halay, de dans in een rij, leeft ervan dat iemand het nummer verlengt zolang de rij danst. In
een playlist stopt de muziek na vier minuten, ook als net iedereen is opgestaan.

### Kan de dj onze eigen playlist draaien?

Ja. Stuur uw lievelingsnummers en de nummers die u niet wilt horen. De dj verwerkt ze op het juiste
moment.
`.trim();

export const hochzeitOhneDjSpotifyPlaylistPost: BlogPost = {
  id: 'hochzeit-ohne-dj-spotify-playlist',
  slug: 'hochzeit-ohne-dj-spotify-playlist',
  category: 'planung',
  type: 'guide',
  status: 'published',
  publishedAt: '2026-08-23',
  updatedAt: '2026-08-23',
  tags: ['planung', 'playlist', 'entscheidungshilfe', 'technik'],
  readingTimeMinutes: 5,
  links: ['/hochzeit-events', '/pakete', '/ablauf'],
  relatedAnswers: ['illness-backup', 'equipment-brought', 'guest-requests-night', 'genre-range'],
  // Stuttgart hat bewusst keine Stadtseite (cities.ts, priority 3) — ein
  // Verweis darauf ließe sich nicht auflösen. Deshalb zwei veröffentlichte
  // Städte aus der Kernregion.
  relatedCities: ['esslingen', 'ludwigsburg'],
  relatedPosts: ['dj-live-band-oder-beides', 'dramaturgie-hochzeitsabend'],
  translations: {
    de: {
      title: 'DJ oder Playlist? Wann Spotify für die Hochzeit reicht',
      updatedAt: '2026-12-31',
      excerpt:
        'Für ein Essen im kleinen Kreis reicht eine Playlist. Soll getanzt werden, meist nicht. Mit Tabelle zum Entscheiden und einer Anleitung, wie Sie eine Playlist für die Hochzeit so vorbereiten, dass sie den Abend durchhält.',
      body: hochzeitOhneDjDe,
      seo: {
        // GSC Aug–Nov 2026: „playlist oder dj event“ (60), „live dj oder
        // playlist“ (30), „professioneller dj oder spotify“ (14) landen auf
        // diesem Artikel, Ø-Position 58 — die Suchenden vergleichen „DJ oder
        // Playlist“, der alte Titel fragte nur „Hochzeit ohne DJ“.
        metaTitle: 'DJ oder Playlist? Hochzeit ohne DJ im Check | DJ Veys',
        metaDescription:
          'Reicht Spotify für die Hochzeit? Entscheidungstabelle, Anleitung für die eigene Playlist, Technik, GEMA und was ein Freund am Pult leisten kann.',
      },
      sources: [
        { label: 'Spotify: Musik offline hören (englisch)', url: 'https://support.spotify.com/us/article/listen-offline/', checkedAt: '2026-12-31' },
        { label: 'Spotify: Titel überblenden (englisch)', url: 'https://support.spotify.com/us/article/crossfade-feature/', checkedAt: '2026-12-31' },
        { label: 'Spotify: Nutzung in Betrieben und in der Öffentlichkeit (englisch)', url: 'https://support.spotify.com/us/article/spotify-public-commercial-use/', checkedAt: '2026-12-31' },
        { label: 'GEMA: Veranstaltungen und private Feiern (englisch)', url: 'https://www.gema.de/en/musicusers/events', checkedAt: '2026-12-31' },
      ],
    },
    tr: {
      slug: 'dugunde-dj-yerine-spotify-listesi',
      title: 'Düğünde DJ yerine Spotify listesi yeter mi?',
      updatedAt: '2026-12-31',
      excerpt:
        'Yakın aileyle bir yemekte çalma listesi yeter. Halay çekilecekse çoğu zaman yetmez, çünkü liste pistin boşaldığını görmez. Karar tablosu ve liste hazırlama adımları aşağıda.',
      body: hochzeitOhneDjTr,
      seo: {
        metaTitle: 'Düğünde DJ Yerine Spotify Listesi Yeter mi? | DJ Veys',
        metaDescription:
          'Düğünde DJ yerine Spotify listesi ne zaman yeter? Karar tablosu, liste hazırlama adımları, GEMA kuralı ve arkadaşın çalması hakkında bilgiler.',
      },
      sources: [
        { label: 'Spotify: Çevrimdışı dinleme (İngilizce)', url: 'https://support.spotify.com/us/article/listen-offline/', checkedAt: '2026-12-31' },
        { label: 'Spotify: Şarkı geçişi ayarı (İngilizce)', url: 'https://support.spotify.com/us/article/crossfade-feature/', checkedAt: '2026-12-31' },
        { label: 'GEMA: Etkinlikler ve özel kutlamalar (İngilizce)', url: 'https://www.gema.de/en/musicusers/events', checkedAt: '2026-12-31' },
      ],
    },
    en: {
      slug: 'wedding-without-dj-spotify-playlist',
      title: 'Wedding without a DJ: when is a Spotify playlist enough?',
      updatedAt: '2026-12-31',
      excerpt:
        'A playlist is enough for a small dinner. If you want people dancing, it usually is not. Includes a decision table and steps for a playlist that lasts the night.',
      body: hochzeitOhneDjEn,
      seo: {
        metaTitle: 'Wedding Without a DJ: Is a Playlist Enough? | DJ Veys',
        metaDescription:
          'Is Spotify enough for a wedding? A decision table, how to build your own playlist, the equipment, GEMA rules and what a friend can handle.',
      },
      sources: [
        { label: 'Spotify: listen offline', url: 'https://support.spotify.com/us/article/listen-offline/', checkedAt: '2026-12-31' },
        { label: 'Spotify: crossfade between tracks', url: 'https://support.spotify.com/us/article/crossfade-feature/', checkedAt: '2026-12-31' },
        { label: 'Spotify: use in businesses and public places', url: 'https://support.spotify.com/us/article/spotify-public-commercial-use/', checkedAt: '2026-12-31' },
        { label: 'GEMA: events and private parties', url: 'https://www.gema.de/en/musicusers/events', checkedAt: '2026-12-31' },
      ],
    },
    es: {
      slug: 'boda-sin-dj-lista-de-spotify',
      title: '¿DJ o lista de Spotify? Cuándo basta para una boda',
      updatedAt: '2026-12-31',
      excerpt:
        'Para una comida íntima basta una lista de canciones. Si se va a bailar, casi nunca. Con tabla para decidir y pasos para preparar una lista que aguante toda la noche.',
      body: hochzeitOhneDjSpotifyPlaylistEs,
      seo: {
        metaTitle: '¿DJ o lista de Spotify para la boda? | DJ Veys',
        metaDescription:
          'Boda sin DJ: tabla para decidir, cómo preparar su lista de Spotify, qué equipo hace falta, la GEMA alemana y qué puede hacer un amigo.',
      },
      sources: [
        { label: 'Spotify: escuchar sin conexión (en inglés)', url: 'https://support.spotify.com/us/article/listen-offline/', checkedAt: '2026-12-31' },
        { label: 'Spotify: fundido entre canciones (en inglés)', url: 'https://support.spotify.com/us/article/crossfade-feature/', checkedAt: '2026-12-31' },
        { label: 'Spotify: uso en negocios y en público (en inglés)', url: 'https://support.spotify.com/us/article/spotify-public-commercial-use/', checkedAt: '2026-12-31' },
        { label: 'GEMA: eventos y fiestas privadas (en inglés)', url: 'https://www.gema.de/en/musicusers/events', checkedAt: '2026-12-31' },
      ],
    },
    fr: {
      slug: 'mariage-sans-dj-playlist-spotify',
      title: 'DJ ou playlist ? Quand Spotify suffit pour un mariage',
      updatedAt: '2026-12-31',
      excerpt:
        'Pour un repas en petit comité, une playlist suffit. Si l’on veut danser, le plus souvent non. Avec un tableau pour décider et la méthode pour préparer une playlist qui tient toute la soirée.',
      body: hochzeitOhneDjSpotifyPlaylistFr,
      seo: {
        metaTitle: 'Mariage sans DJ : playlist ou DJ ? | DJ Veys',
        metaDescription:
          'Spotify suffit-il pour un mariage ? Tableau de décision, playlist pas à pas, matériel, droits GEMA en Allemagne et ce qu’un ami peut assurer.',
      },
      sources: [
        { label: 'Spotify : écouter hors connexion (en anglais)', url: 'https://support.spotify.com/us/article/listen-offline/', checkedAt: '2026-12-31' },
        { label: 'Spotify : fondu enchaîné entre les titres (en anglais)', url: 'https://support.spotify.com/us/article/crossfade-feature/', checkedAt: '2026-12-31' },
        { label: 'Spotify : usage public et commercial (en anglais)', url: 'https://support.spotify.com/us/article/spotify-public-commercial-use/', checkedAt: '2026-12-31' },
        { label: 'GEMA : événements et fêtes privées (en anglais)', url: 'https://www.gema.de/en/musicusers/events', checkedAt: '2026-12-31' },
      ],
    },
    nl: {
      slug: 'bruiloft-zonder-dj-spotify-playlist',
      title: 'Bruiloft zonder dj: wanneer is een Spotify-playlist genoeg?',
      updatedAt: '2026-12-31',
      excerpt:
        'Voor een etentje in kleine kring is een playlist genoeg. Wordt er gedanst, meestal niet. Met een keuzetabel en een stappenplan voor een afspeellijst die de avond volhoudt.',
      body: hochzeitOhneDjSpotifyPlaylistNl,
      seo: {
        metaTitle: 'Dj of playlist? Bruiloft zonder dj | DJ Veys',
        metaDescription:
          'Is Spotify genoeg voor uw bruiloft? Keuzetabel, stappenplan voor een eigen playlist, apparatuur, Duitse rechtenregels en een vriend als dj.',
      },
      sources: [
        { label: 'Spotify: muziek offline luisteren (Engels)', url: 'https://support.spotify.com/us/article/listen-offline/', checkedAt: '2026-12-31' },
        { label: 'Spotify: nummers laten overvloeien (Engels)', url: 'https://support.spotify.com/us/article/crossfade-feature/', checkedAt: '2026-12-31' },
        { label: 'Spotify: gebruik in bedrijven en in het openbaar (Engels)', url: 'https://support.spotify.com/us/article/spotify-public-commercial-use/', checkedAt: '2026-12-31' },
        { label: 'GEMA: evenementen en privéfeesten (Engels)', url: 'https://www.gema.de/en/musicusers/events', checkedAt: '2026-12-31' },
      ],
    },
  },
};
