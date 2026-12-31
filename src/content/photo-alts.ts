import type { Locale } from '@/i18n/routing';

/**
 * Bildbeschreibungen in allen acht Sprachen, eine je Motiv.
 *
 * Zwei Lücken schließt diese Tabelle:
 *
 * 1. Die mitgelieferten Fotos (`/images/veys/`) hatten ihre Alt-Texte nur auf
 *    Deutsch, auch auf der türkischen und der arabischen Seite.
 * 2. Fotos, die der Kunde über „Bild ändern" hochgeladen hat, trugen die
 *    Bezeichnung des Bild-Slots als Alt-Text („Artikel-Titelbild",
 *    „Service-Block: Hochzeit") oder gar keinen. Beschrieben ist hier jede
 *    dieser Dateien, die am 31.12.2026 auf der Website zu sehen war.
 *
 * Ein im CMS gepflegter Alt-Text geht immer vor, siehe `resolveSlot()` in
 * `site-images.ts` und `toPhoto()` in `src/lib/weddings.ts`. Neue Uploads
 * brauchen hier keinen Eintrag: Der Dialog fragt inzwischen nach dem Text.
 *
 * Regel für Einträge: beschreiben, was zu sehen ist. Keine Namen von Paaren
 * oder Gästen, keine Orte, die das Bild nicht zeigt.
 */
type PhotoAlt = Record<Locale, string>;

const AT_THE_DESK: PhotoAlt = {
  de: 'Veysel Durmuş am DJ-Pult in einem festlich eingedeckten Saal',
  tr: 'Veysel Durmuş, süslenmiş bir düğün salonunda DJ kabininde',
  en: 'Veysel Durmuş at the DJ booth in a hall set for a wedding',
  nl: 'Veysel Durmuş achter de dj-booth in een feestelijk gedekte zaal',
  fr: 'Veysel Durmuş derrière la cabine DJ dans une salle dressée pour un mariage',
  es: 'Veysel Durmuş en la cabina de DJ, en un salón preparado para una boda',
  ku: 'Veysel Durmuş li ber maseya DJ, di saloneke ku ji bo dawetê hatiye xemilandin de',
  ar: 'فيسيل دورموش خلف منصة الدي جي في قاعة مجهزة لحفل زفاف',
};

const HOSTING_WITH_BAND: PhotoAlt = {
  de: 'Veysel Durmuş moderiert mit Mikrofon auf der Bühne, hinter ihm Live-Musiker',
  tr: 'Veysel Durmuş sahnede mikrofonla sunuculuk yapıyor, arkasında canlı müzisyenler',
  en: 'Veysel Durmuş hosting on stage with a microphone, live musicians behind him',
  nl: 'Veysel Durmuş presenteert met microfoon op het podium, achter hem livemuzikanten',
  fr: 'Veysel Durmuş anime au micro sur scène, des musiciens live derrière lui',
  es: 'Veysel Durmuş presenta con micrófono en el escenario, con músicos en directo detrás',
  ku: 'Veysel Durmuş li ser dikê bi mîkrofonê pêşkêş dike, li pişt wî muzîkjenên zindî',
  ar: 'فيسيل دورموش يقدّم الحفل بالميكروفون على المسرح وخلفه عازفون مباشرون',
};

const LOVE_LETTERS: PhotoAlt = {
  de: 'Veysel Durmuş im Smoking am DJ-Pult, dahinter leuchtende LOVE-Buchstaben',
  tr: 'Veysel Durmuş smokinle DJ kabininde, arkasında ışıklı LOVE harfleri',
  en: 'Veysel Durmuş in a dinner jacket at the DJ booth, with lit LOVE letters behind him',
  nl: 'Veysel Durmuş in smoking achter de dj-booth, met verlichte LOVE-letters op de achtergrond',
  fr: 'Veysel Durmuş en smoking derrière la cabine DJ, avec les lettres lumineuses LOVE au fond',
  es: 'Veysel Durmuş de esmoquin en la cabina de DJ, con las letras luminosas LOVE detrás',
  ku: 'Veysel Durmuş bi smokînê li ber maseya DJ, li pişt wî tîpên LOVE yên ronî',
  ar: 'فيسيل دورموش ببدلة رسمية خلف منصة الدي جي، وخلفه أحرف LOVE مضيئة',
};

const JACKET_AT_THE_MIC: PhotoAlt = {
  de: 'Veysel Durmuş im braunen Sakko am DJ-Pult, vor ihm ein Mikrofon',
  tr: 'Veysel Durmuş kahverengi ceketle DJ kabininde, önünde bir mikrofon',
  en: 'Veysel Durmuş in a brown jacket at the DJ booth, a microphone in front of him',
  nl: 'Veysel Durmuş in een bruin colbert achter de dj-booth, voor hem een microfoon',
  fr: 'Veysel Durmuş en veste marron derrière la cabine DJ, un micro devant lui',
  es: 'Veysel Durmuş con americana marrón en la cabina de DJ, con un micrófono delante',
  ku: 'Veysel Durmuş bi çakêtê qehweyî li ber maseya DJ, li pêşiya wî mîkrofonek',
  ar: 'فيسيل دورموش بسترة بنية خلف منصة الدي جي وأمامه ميكروفون',
};

const SAZ_OUTDOORS: PhotoAlt = {
  de: 'Veysel Durmuş spielt Bağlama (Saz) auf einer Bank im Freien',
  tr: 'Veysel Durmuş açık havada bir bankta bağlama çalıyor',
  en: 'Veysel Durmuş playing the bağlama (saz) on a bench outdoors',
  nl: 'Veysel Durmuş speelt bağlama (saz) op een bank in de buitenlucht',
  fr: 'Veysel Durmuş joue du bağlama (saz) sur un banc en plein air',
  es: 'Veysel Durmuş toca el bağlama (saz) en un banco al aire libre',
  ku: 'Veysel Durmuş li derve li ser kursiyekê sazê lê dixe',
  ar: 'فيسيل دورموش يعزف على الساز (الباغلاما) على مقعد في الهواء الطلق',
};

const SETUP_BRIGHT: PhotoAlt = {
  de: 'Aufgebaute Technik vor der Feier: DJ-Pult, zwei Lautsprecher auf Stativen und Lichtanlage',
  tr: 'Düğün öncesi kurulu ekipman: DJ kabini, ayaklı iki hoparlör ve ışık sistemi',
  en: 'Equipment set up before the party: DJ booth, two speakers on stands and lights',
  nl: 'Opgebouwde techniek voor het feest: dj-booth, twee luidsprekers op statief en verlichting',
  fr: 'Matériel installé avant la fête : cabine DJ, deux enceintes sur pied et éclairage',
  es: 'Equipo montado antes de la fiesta: cabina de DJ, dos altavoces sobre trípode e iluminación',
  ku: 'Teknîka ku beriya şahiyê hatiye sazkirin: maseya DJ, du hoparlor û ronahî',
  ar: 'المعدات بعد تركيبها قبل الحفل: منصة الدي جي ومكبرا صوت على حوامل وإضاءة',
};

const COUPLE_AND_DJ: PhotoAlt = {
  de: 'Veysel Durmuş zwischen Bräutigam und Braut vor der Bühne des Saals',
  tr: 'Veysel Durmuş salonun sahnesi önünde gelin ve damatla birlikte',
  en: 'Veysel Durmuş between the groom and the bride in front of the hall stage',
  nl: 'Veysel Durmuş tussen bruidegom en bruid voor het podium van de zaal',
  fr: 'Veysel Durmuş entre le marié et la mariée devant la scène de la salle',
  es: 'Veysel Durmuş entre el novio y la novia delante del escenario del salón',
  ku: 'Veysel Durmuş di navbera zava û bûkê de li ber dika salonê',
  ar: 'فيسيل دورموش بين العريس والعروس أمام مسرح القاعة',
};

const COUPLE_DANCING: PhotoAlt = {
  de: 'Tanzfläche unter einem Kronleuchter, Gäste tanzen im bunten Licht',
  tr: 'Avizenin altında dans pisti, misafirler renkli ışıklar içinde dans ediyor',
  en: 'Dance floor under a chandelier, guests dancing in coloured light',
  nl: 'Dansvloer onder een kroonluchter, gasten dansen in gekleurd licht',
  fr: 'Piste de danse sous un lustre, les invités dansent dans la lumière colorée',
  es: 'Pista de baile bajo una lámpara de araña, los invitados bailan con luces de colores',
  ku: 'Meydana govendê di bin avîzeyekê de, mêvan di ronahiya rengîn de direqisin',
  ar: 'ساحة رقص تحت ثريا، والضيوف يرقصون وسط أضواء ملونة',
};

/** Mitgelieferte Fotos: Schlüssel ist das Motiv, alle Zuschnitte teilen sich den Text. */
const localPhotos: Record<string, PhotoAlt> = {
  'afterparty-nebel': {
    de: 'Veysel Durmuş am beleuchteten DJ-Pult, Nebel zieht über den Boden',
    tr: 'Veysel Durmuş ışıklı DJ kabininde, zeminde sis efekti',
    en: 'Veysel Durmuş at his lit DJ booth, low fog drifting across the floor',
    nl: 'Veysel Durmuş achter de verlichte dj-booth, met lage mist over de vloer',
    fr: 'Veysel Durmuş derrière sa cabine DJ éclairée, de la fumée au ras du sol',
    es: 'Veysel Durmuş en su cabina de DJ iluminada, con niebla baja sobre el suelo',
    ku: 'Veysel Durmuş li ber maseya DJ ya ronî, mij li ser erdê belav dibe',
    ar: 'فيسيل دورموش خلف منصة الدي جي المضاءة مع ضباب منخفض على الأرض',
  },
  'buehne-abend': HOSTING_WITH_BAND,
  'moderation-live-band': HOSTING_WITH_BAND,
  'moderation-portrait': HOSTING_WITH_BAND,
  'buehne-orchester': {
    de: 'Live-Besetzung mit Davul, Klarinette und Keyboard auf der Bühne, davor Veysel Durmuş mit Mikrofon',
    tr: 'Sahnede davul, klarnet ve klavyeden oluşan canlı ekip, önlerinde mikrofonla Veysel Durmuş',
    en: 'Live line-up with davul, clarinet and keyboard on stage, Veysel Durmuş with a microphone in front',
    nl: 'Livebezetting met davul, klarinet en keyboard op het podium, daarvoor Veysel Durmuş met microfoon',
    fr: 'Formation live avec davul, clarinette et clavier sur scène, devant elle Veysel Durmuş au micro',
    es: 'Formación en directo con davul, clarinete y teclado en el escenario, delante Veysel Durmuş con micrófono',
    ku: 'Koma zindî ya bi def, klarnet û klavyeyê li ser dikê, li pêşiya wan Veysel Durmuş bi mîkrofonê',
    ar: 'فرقة مباشرة بالطبل والكلارينيت والكيبورد على المسرح، وأمامها فيسيل دورموش بالميكروفون',
  },
  'dj-controller': {
    de: 'Hände am DJ-Controller mit beleuchteten Tasten, Nahaufnahme',
    tr: 'Işıklı tuşlu DJ controller üzerinde eller, yakın çekim',
    en: 'Hands on a DJ controller with lit buttons, close-up',
    nl: 'Handen op een dj-controller met verlichte knoppen, close-up',
    fr: 'Mains sur un contrôleur DJ aux touches éclairées, gros plan',
    es: 'Manos sobre una controladora de DJ con botones iluminados, primer plano',
    ku: 'Dest li ser kontrolera DJ ya bi bişkojkên ronî, ji nêzîk ve',
    ar: 'يدان على جهاز تحكم الدي جي بأزراره المضيئة، لقطة قريبة',
  },
  'dj-controller-hands': {
    de: 'Nahaufnahme: Hände an Reglern und Jogwheel eines DJ-Controllers',
    tr: 'Yakın çekim: DJ controller’ın düğmelerinde ve jog tekerleğinde eller',
    en: 'Close-up: hands on the faders and jog wheel of a DJ controller',
    nl: 'Close-up: handen op de schuiven en het jogwheel van een dj-controller',
    fr: 'Gros plan : mains sur les curseurs et la molette d’un contrôleur DJ',
    es: 'Primer plano: manos en los controles y la rueda de una controladora de DJ',
    ku: 'Ji nêzîk ve: dest li ser bişkojk û çerxa kontrolera DJ',
    ar: 'لقطة قريبة: يدان على مفاتيح التحكم وعجلة جهاز الدي جي',
  },
  'dj-pult-gruss': AT_THE_DESK,
  'saal-signature': AT_THE_DESK,
  'saal-hochzeit': AT_THE_DESK,
  'hero-dj-love': LOVE_LETTERS,
  'licht-nebel': {
    de: 'DJ-Pult mit Lautsprechern und Lichtstativ vor einer rosa beleuchteten Wand',
    tr: 'Pembe ışıklı duvarın önünde hoparlörler ve ışık ayağıyla DJ kabini',
    en: 'DJ booth with speakers and a light stand in front of a wall lit in pink',
    nl: 'Dj-booth met luidsprekers en lichtstatief voor een roze verlichte wand',
    fr: 'Cabine DJ avec enceintes et pied d’éclairage devant un mur éclairé en rose',
    es: 'Cabina de DJ con altavoces y soporte de luces ante una pared iluminada en rosa',
    ku: 'Maseya DJ bi hoparlor û ronahiyê li ber dîwarekî bi ronahiya pembe',
    ar: 'منصة الدي جي مع مكبرات الصوت وحامل الإضاءة أمام جدار بإضاءة وردية',
  },
  'location-abendstimmung': {
    de: 'Blick über das DJ-Pult in einen Hochzeitssaal mit Blumenbogen, im violetten Licht',
    tr: 'DJ kabininden mor ışıklı, çiçek kemerli düğün salonuna bakış',
    en: 'View across the DJ booth into a wedding hall with a flower arch in violet light',
    nl: 'Blik over de dj-booth in een trouwzaal met bloemenboog in paars licht',
    fr: 'Vue depuis la cabine DJ sur une salle de mariage avec arche de fleurs, lumière violette',
    es: 'Vista desde la cabina de DJ hacia un salón de bodas con arco de flores y luz violeta',
    ku: 'Dîmena ji maseya DJ ber bi salona dawetê ve, bi kevana kulîlkan û ronahiya mor',
    ar: 'مشهد من خلف منصة الدي جي على قاعة زفاف فيها قوس من الزهور بإضاءة بنفسجية',
  },
  'moderation-hochformat': {
    de: 'Veysel Durmuş im Anzug auf der Bühne, Mikrofon in der Hand, der andere Arm zeigt nach oben',
    tr: 'Veysel Durmuş takım elbiseyle sahnede, bir elinde mikrofon, diğer eliyle yukarıyı işaret ediyor',
    en: 'Veysel Durmuş in a suit on stage, microphone in one hand, the other pointing up',
    nl: 'Veysel Durmuş in pak op het podium, microfoon in de ene hand, de andere wijst omhoog',
    fr: 'Veysel Durmuş en costume sur scène, le micro dans une main, l’autre levée',
    es: 'Veysel Durmuş de traje en el escenario, micrófono en una mano y la otra señalando hacia arriba',
    ku: 'Veysel Durmuş bi kostum li ser dikê, mîkrofon di destekî de, destê din ber bi jor ve',
    ar: 'فيسيل دورموش ببدلة على المسرح، الميكروفون في يد والأخرى تشير إلى الأعلى',
  },
  'portrait-warm': {
    de: 'Porträt: Veysel Durmuş lächelt, weißes Hemd und schwarze Fliege',
    tr: 'Portre: beyaz gömlek ve siyah papyonla gülümseyen Veysel Durmuş',
    en: 'Portrait: Veysel Durmuş smiling in a white shirt and black bow tie',
    nl: 'Portret: Veysel Durmuş lacht, in wit overhemd en zwarte strik',
    fr: 'Portrait : Veysel Durmuş souriant, chemise blanche et nœud papillon noir',
    es: 'Retrato: Veysel Durmuş sonríe, con camisa blanca y pajarita negra',
    ku: 'Portre: Veysel Durmuş dibişire, bi kirasê spî û papyona reş',
    ar: 'صورة شخصية: فيسيل دورموش مبتسمًا بقميص أبيض وربطة عنق فراشية سوداء',
  },
  'reise-ausland': {
    de: 'Veysel Durmuş auf Reisen, im Hintergrund eine Hängebrücke über einem breiten Fluss',
    tr: 'Veysel Durmuş seyahatte, arkasında geniş bir nehrin üzerinde asma köprü',
    en: 'Veysel Durmuş travelling, a suspension bridge across a wide river behind him',
    nl: 'Veysel Durmuş op reis, op de achtergrond een hangbrug over een brede rivier',
    fr: 'Veysel Durmuş en voyage, un pont suspendu au-dessus d’un large fleuve derrière lui',
    es: 'Veysel Durmuş de viaje, con un puente colgante sobre un río ancho al fondo',
    ku: 'Veysel Durmuş di rêwîtiyê de, li pişt wî pireke daliqandî li ser çemekî fireh',
    ar: 'فيسيل دورموش في سفر، وخلفه جسر معلق فوق نهر واسع',
  },
  'saz-bank': SAZ_OUTDOORS,
  'saz-detail': {
    de: 'Hände von Veysel Durmuş beim Spielen der Bağlama (Saz), Nahaufnahme',
    tr: 'Veysel Durmuş’un bağlama çalan elleri, yakın çekim',
    en: 'The hands of Veysel Durmuş playing the bağlama (saz), close-up',
    nl: 'De handen van Veysel Durmuş op de bağlama (saz), close-up',
    fr: 'Les mains de Veysel Durmuş sur le bağlama (saz), gros plan',
    es: 'Las manos de Veysel Durmuş tocando el bağlama (saz), primer plano',
    ku: 'Destên Veysel Durmuş dema ku sazê lê dixe, ji nêzîk ve',
    ar: 'يدا فيسيل دورموش وهو يعزف على الساز (الباغلاما)، لقطة قريبة',
  },
  'saz-stuttgart': {
    de: 'Veysel Durmuş spielt Bağlama (Saz) auf einer Anhöhe über dem Neckartal in Stuttgart',
    tr: 'Veysel Durmuş, Stuttgart’ta Neckar vadisine bakan bir tepede bağlama çalıyor',
    en: 'Veysel Durmuş playing the bağlama (saz) on a hill above the Neckar valley in Stuttgart',
    nl: 'Veysel Durmuş speelt bağlama (saz) op een heuvel boven het Neckardal in Stuttgart',
    fr: 'Veysel Durmuş joue du bağlama (saz) sur une hauteur au-dessus de la vallée du Neckar à Stuttgart',
    es: 'Veysel Durmuş toca el bağlama (saz) en una colina sobre el valle del Neckar, en Stuttgart',
    ku: 'Veysel Durmuş li ser girekî li jora geliyê Neckarê li Stuttgartê sazê lê dixe',
    ar: 'فيسيل دورموش يعزف على الساز (الباغلاما) على تلة تطل على وادي نهر نيكار في شتوتغارت',
  },
  'setup-licht': {
    de: 'DJ-Pult, Lautsprecher und Lichtanlage in rosa Licht, Veysel Durmuş legt auf',
    tr: 'Pembe ışıkta DJ kabini, hoparlörler ve ışık sistemi, Veysel Durmuş çalıyor',
    en: 'DJ booth, speakers and lights in pink light while Veysel Durmuş is playing',
    nl: 'Dj-booth, luidsprekers en verlichting in roze licht, Veysel Durmuş draait',
    fr: 'Cabine DJ, enceintes et projecteurs dans une lumière rose, Veysel Durmuş aux platines',
    es: 'Cabina de DJ, altavoces y luces en tonos rosas mientras Veysel Durmuş pincha',
    ku: 'Maseya DJ, hoparlor û ronahî di ronahiya pembe de, Veysel Durmuş muzîkê lê dixe',
    ar: 'منصة الدي جي ومكبرات الصوت والإضاءة بلون وردي بينما يشغّل فيسيل دورموش الموسيقى',
  },
  'setup-neutral': SETUP_BRIGHT,
  'setup-soundcheck': SETUP_BRIGHT,
};

/** Dieselbe Aufnahme wie `location-abendstimmung`, breiter beschnitten. */
localPhotos['saal-abend'] = localPhotos['location-abendstimmung'];

/** Uploads des Kunden, Stand 31.12.2026: Schlüssel ist der Dateiname ohne Endung. */
const uploadedPhotos: Record<string, PhotoAlt> = {
  '66DBFA47-AB53-4124-84C7-21C2575CFCA4-1': {
    de: 'DJ am Pult, vor ihm eine volle Tanzfläche mit Leuchtstäben',
    tr: 'Kabindeki DJ, önünde ışıklı çubuklarla dolu dans pisti',
    en: 'DJ at the booth facing a packed dance floor with light sticks',
    nl: 'Dj achter de booth, voor hem een volle dansvloer met lichtstaven',
    fr: 'DJ à la cabine, devant lui une piste de danse pleine et des bâtons lumineux',
    es: 'DJ en la cabina ante una pista de baile llena de barras luminosas',
    ku: 'DJ li ber maseyê, li pêşiya wî meydana govendê ya tijî bi darikên ronî',
    ar: 'دي جي خلف المنصة وأمامه ساحة رقص ممتلئة بالعصي المضيئة',
  },
  'IMG_5211-1': {
    de: 'Veysel Durmuş sitzt im roten und blauen Bühnenlicht auf einem Hocker',
    tr: 'Veysel Durmuş kırmızı ve mavi sahne ışığında bir taburede oturuyor',
    en: 'Veysel Durmuş sitting on a stool in red and blue stage light',
    nl: 'Veysel Durmuş zit op een kruk in rood en blauw podiumlicht',
    fr: 'Veysel Durmuş assis sur un tabouret dans une lumière de scène rouge et bleue',
    es: 'Veysel Durmuş sentado en un taburete con luz de escenario roja y azul',
    ku: 'Veysel Durmuş di ronahiya sor û şîn a dikê de li ser kursiyekê rûniştî ye',
    ar: 'فيسيل دورموش جالس على كرسي وسط إضاءة مسرح حمراء وزرقاء',
  },
  IMG_9552: {
    de: 'Veysel Durmuş in einer Gruppe von sechs Männern in schwarzer Kleidung',
    tr: 'Siyah giyinmiş altı kişilik grupta Veysel Durmuş',
    en: 'Veysel Durmuş in a group of six men dressed in black',
    nl: 'Veysel Durmuş in een groep van zes mannen in zwarte kleding',
    fr: 'Veysel Durmuş dans un groupe de six hommes habillés en noir',
    es: 'Veysel Durmuş en un grupo de seis hombres vestidos de negro',
    ku: 'Veysel Durmuş di nav komeke şeş mêrên bi cilên reş de',
    ar: 'فيسيل دورموش ضمن مجموعة من ستة رجال بملابس سوداء',
  },
  'ea41bd30-d614-4644-ae45-6e29d485b7c4': {
    de: 'Brautpaar beim Tanz, daneben spielt eine Geigerin zwischen Funkenfontänen',
    tr: 'Dans eden gelin ve damat, yanlarında kıvılcım fıskiyeleri arasında keman çalan bir kadın',
    en: 'Couple dancing while a violinist plays between spark fountains',
    nl: 'Dansend bruidspaar, ernaast speelt een violiste tussen vonkenfonteinen',
    fr: 'Les mariés dansent, une violoniste joue entre des fontaines d’étincelles',
    es: 'Los novios bailan mientras una violinista toca entre fuentes de chispas',
    ku: 'Bûk û zava direqisin, li kêleka wan jinek di nav pirîskan de kemanê lê dixe',
    ar: 'العروسان يرقصان وبجانبهما عازفة كمان بين نوافير الشرر',
  },
  '508FD8FB-4966-44F1-A7D3-D283D983764B': {
    de: 'Veysel Durmuş am DJ-Pult, im Hintergrund ein Saal im Kerzenlicht',
    tr: 'Veysel Durmuş DJ kabininde, arka planda mum ışığında bir salon',
    en: 'Veysel Durmuş at the DJ booth, a candlelit hall in the background',
    nl: 'Veysel Durmuş achter de dj-booth, op de achtergrond een zaal bij kaarslicht',
    fr: 'Veysel Durmuş derrière la cabine DJ, une salle aux chandelles en arrière-plan',
    es: 'Veysel Durmuş en la cabina de DJ, con un salón a la luz de las velas al fondo',
    ku: 'Veysel Durmuş li ber maseya DJ, li paş salonek di ronahiya mûman de',
    ar: 'فيسيل دورموش خلف منصة الدي جي، وفي الخلفية قاعة على ضوء الشموع',
  },
  'IMG_7845-1': LOVE_LETTERS,
  IMG_7837: LOVE_LETTERS,
  'IMG_7837-1': LOVE_LETTERS,
  unnamed: JACKET_AT_THE_MIC,
  'unnamed-1': JACKET_AT_THE_MIC,
  'unnamed (4)': HOSTING_WITH_BAND,
  'F9BD9673-E2DD-4C75-BC07-BEFE009F0394-1': HOSTING_WITH_BAND,
  'f55fade1-489b-4910-bebc-2858b2ea489a': {
    de: 'Volle Tanzfläche in einem Festsaal, Gäste tanzen und klatschen',
    tr: 'Düğün salonunda dolu bir dans pisti, misafirler dans edip alkış tutuyor',
    en: 'Packed dance floor in a banquet hall, guests dancing and clapping',
    nl: 'Volle dansvloer in een feestzaal, gasten dansen en klappen',
    fr: 'Piste de danse pleine dans une salle des fêtes, les invités dansent et applaudissent',
    es: 'Pista de baile llena en un salón de fiestas, los invitados bailan y dan palmas',
    ku: 'Meydana govendê ya tijî di saloneke şahiyê de, mêvan direqisin û li çepikan dixin',
    ar: 'ساحة رقص ممتلئة في قاعة احتفالات، والضيوف يرقصون ويصفقون',
  },
  '69BC0C4C-1795-4888-8D4B-ED3B10EE919A-1': AT_THE_DESK,
  'D4C32BB8-4299-4643-96AA-95F70BA0D166': {
    de: 'Veysel Durmuş lächelt am DJ-Pult in die Kamera, neben ihm weiße Blumendekoration',
    tr: 'Veysel Durmuş DJ kabininde kameraya gülümsüyor, yanında beyaz çiçek süslemesi',
    en: 'Veysel Durmuş smiling at the camera from the DJ booth, white flowers beside him',
    nl: 'Veysel Durmuş lacht achter de dj-booth in de camera, naast hem witte bloemen',
    fr: 'Veysel Durmuş sourit à la cabine DJ, à côté de lui une décoration de fleurs blanches',
    es: 'Veysel Durmuş sonríe a la cámara en la cabina de DJ, junto a flores blancas',
    ku: 'Veysel Durmuş li ber maseya DJ ji kamerayê re dibişire, li kêleka wî kulîlkên spî',
    ar: 'فيسيل دورموش يبتسم للكاميرا خلف منصة الدي جي وبجانبه زينة من الزهور البيضاء',
  },
  WIEW9488: COUPLE_AND_DJ,
  'WIEW9488-1': COUPLE_AND_DJ,
  IMG_7472: {
    de: 'Veysel Durmuş mit Kopfhörern am DJ-Pult, daran ein Leuchtschild „DJ Veys"',
    tr: 'Veysel Durmuş kulaklıkla DJ kabininde, kabinin önünde ışıklı “DJ Veys” tabelası',
    en: 'Veysel Durmuş with headphones at the DJ booth, which carries a neon “DJ Veys” sign',
    nl: 'Veysel Durmuş met koptelefoon achter de dj-booth, met een lichtbord “DJ Veys”',
    fr: 'Veysel Durmuş, casque sur les oreilles, derrière la cabine DJ au néon « DJ Veys »',
    es: 'Veysel Durmuş con auriculares en la cabina de DJ, con un letrero luminoso «DJ Veys»',
    ku: 'Veysel Durmuş bi guhdank li ber maseya DJ, li ser wê nivîsa ronî ya “DJ Veys”',
    ar: 'فيسيل دورموش بسماعات الرأس خلف منصة الدي جي وعليها لافتة مضيئة «DJ Veys»',
  },
  IMG_7496: {
    de: 'Blick über die Schulter von Veysel Durmuş auf die Tanzfläche mit Nebel und Lichterketten',
    tr: 'Veysel Durmuş’un omzunun üzerinden sis efektli, ışık zincirli dans pistine bakış',
    en: 'View over the shoulder of Veysel Durmuş onto the dance floor with fog and string lights',
    nl: 'Blik over de schouder van Veysel Durmuş op de dansvloer met mist en lichtslingers',
    fr: 'Vue par-dessus l’épaule de Veysel Durmuş sur la piste, fumée et guirlandes lumineuses',
    es: 'Vista por encima del hombro de Veysel Durmuş hacia la pista, con niebla y guirnaldas de luces',
    ku: 'Ji ser milê Veysel Durmuş dîmena meydana govendê, bi mij û ronahiyên rêzkirî',
    ar: 'مشهد من فوق كتف فيسيل دورموش على ساحة الرقص مع الضباب وسلاسل الأضواء',
  },
  IMG_0656: {
    de: 'DJ-Pult mit Controller, Laptop und Mikrofon, im Saal leuchten LOVE-Buchstaben',
    tr: 'Controller, dizüstü bilgisayar ve mikrofonlu DJ kabini, salonda ışıklı LOVE harfleri',
    en: 'DJ booth with controller, laptop and microphone, lit LOVE letters in the hall',
    nl: 'Dj-booth met controller, laptop en microfoon, in de zaal verlichte LOVE-letters',
    fr: 'Cabine DJ avec contrôleur, ordinateur et micro, lettres LOVE lumineuses dans la salle',
    es: 'Cabina de DJ con controladora, portátil y micrófono, y letras LOVE iluminadas en el salón',
    ku: 'Maseya DJ bi kontroler, laptop û mîkrofonê, di salonê de tîpên LOVE yên ronî',
    ar: 'منصة الدي جي مع جهاز التحكم والحاسوب والميكروفون، وأحرف LOVE مضيئة في القاعة',
  },
  IMG_7697: {
    de: 'Ausdruck aus der Fotobox der Hochzeit: Veysel Durmuş im Smoking',
    tr: 'Düğünün fotoğraf köşesinden baskı: smokinli Veysel Durmuş',
    en: 'Print from the wedding’s photo booth: Veysel Durmuş in a dinner jacket',
    nl: 'Afdruk uit de fotobooth van de bruiloft: Veysel Durmuş in smoking',
    fr: 'Tirage du photobooth du mariage : Veysel Durmuş en smoking',
    es: 'Foto impresa del fotomatón de la boda: Veysel Durmuş de esmoquin',
    ku: 'Wêneya çapkirî ya ji quncikê wêneyan ê dawetê: Veysel Durmuş bi smokînê',
    ar: 'صورة مطبوعة من ركن التصوير في الحفل: فيسيل دورموش ببدلة رسمية',
  },
  IMG_7505: {
    de: 'Veysel Durmuş am DJ-Pult, Gäste stehen unter Lichterketten im Saal',
    tr: 'Veysel Durmuş DJ kabininde, salonda ışık zincirleri altında misafirler',
    en: 'Veysel Durmuş at the DJ booth, guests standing under string lights in the hall',
    nl: 'Veysel Durmuş achter de dj-booth, gasten staan in de zaal onder lichtslingers',
    fr: 'Veysel Durmuş derrière la cabine DJ, des invités sous les guirlandes lumineuses de la salle',
    es: 'Veysel Durmuş en la cabina de DJ, con invitados bajo guirnaldas de luces en el salón',
    ku: 'Veysel Durmuş li ber maseya DJ, mêvan di salonê de di bin ronahiyên rêzkirî de',
    ar: 'فيسيل دورموش خلف منصة الدي جي، والضيوف في القاعة تحت سلاسل الأضواء',
  },
  IMG_6813: COUPLE_DANCING,
  'IMG_6813-1': COUPLE_DANCING,
  'IMG_6813-2': COUPLE_DANCING,
  IMG_6790: {
    de: 'Blick vom DJ-Pult in den eingedeckten Saal mit goldenem Kronleuchter',
    tr: 'DJ kabininden altın renkli avizeli, hazırlanmış salona bakış',
    en: 'View from the DJ booth into the set hall with a golden chandelier',
    nl: 'Blik vanaf de dj-booth op de gedekte zaal met gouden kroonluchter',
    fr: 'Vue depuis la cabine DJ sur la salle dressée et son lustre doré',
    es: 'Vista desde la cabina de DJ del salón preparado, con una lámpara dorada',
    ku: 'Dîmena ji maseya DJ ber bi salona amadekirî ve, bi avîzeya zêrîn',
    ar: 'مشهد من منصة الدي جي على القاعة المجهزة وثريتها الذهبية',
  },
  'IMG_7032-1': {
    de: 'Veysel Durmuş mit Braut und Bräutigam vor einer historischen Wandmalerei',
    tr: 'Veysel Durmuş, tarihi bir duvar resminin önünde gelin ve damatla',
    en: 'Veysel Durmuş with the bride and groom in front of a historic mural',
    nl: 'Veysel Durmuş met bruid en bruidegom voor een historische muurschildering',
    fr: 'Veysel Durmuş avec les mariés devant une peinture murale ancienne',
    es: 'Veysel Durmuş con los novios ante una pintura mural histórica',
    ku: 'Veysel Durmuş bi bûk û zavayê re li ber wêneyekî dîrokî yê dîwêr',
    ar: 'فيسيل دورموش مع العروسين أمام لوحة جدارية تاريخية',
  },
  tempImage99rLNs: {
    de: 'Veysel Durmuş mit dem Bräutigam und zwei Gästen unter einem geschmückten Bogen',
    tr: 'Veysel Durmuş, süslenmiş kemerin altında damat ve iki misafirle',
    en: 'Veysel Durmuş with the groom and two guests under a decorated arch',
    nl: 'Veysel Durmuş met de bruidegom en twee gasten onder een versierde boog',
    fr: 'Veysel Durmuş avec le marié et deux invités sous une arche décorée',
    es: 'Veysel Durmuş con el novio y dos invitados bajo un arco decorado',
    ku: 'Veysel Durmuş bi zava û du mêvanan re di bin kevaneke xemilandî de',
    ar: 'فيسيل دورموش مع العريس واثنين من الضيوف تحت قوس مزين',
  },
};

/** Beschreibung des Fotos hinter `src`, sofern das Motiv hier erfasst ist. */
export function photoAlt(src: string, locale: Locale): string | undefined {
  const name = decodeURIComponent(src.split('/').pop() ?? '').replace(/\.\w+$/, '');
  const photo = src.startsWith('/images/veys/')
    ? localPhotos[name.replace(/-(?:3x2|4x5|16x9|21x9)$/, '')]
    : uploadedPhotos[name];
  return photo?.[locale];
}
