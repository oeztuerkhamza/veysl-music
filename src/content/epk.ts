/**
 * TODO(kunde): Presse-Fotos (ZIP), Technical Rider (PDF) und das vollständige
 * EPK-PDF existieren noch nicht als Dateien — Downloads bleiben `href: null`.
 * Solange alle drei fehlen, blendet /epk den ganzen Abschnitt aus; sobald eine
 * Datei vorliegt, erscheinen die übrigen als "in Vorbereitung"
 * (epk.downloadPending).
 * Partner-Logos und Presseerwähnungen sind unverifiziert und bleiben leer,
 * bis der Kunde sie freigibt.
 *
 * Die Biografie-Texte selbst stehen (aus verifizierten Angaben in
 * .claude/BRAND-FACTS.md) in messages/*.json unter "epk.bio" — nicht hier,
 * da es sich um übersetzte Fließtext-Prosa handelt, kein Stammdatum.
 *
 * Bild-Slots: seit der Kundenlieferung vom 02.08.2026 stehen für beide Slots
 * bessere Aufnahmen bereit als die bisherigen aus public/images/legacy/ — das
 * Alpen-Wanderbild ist der Bağlama-Aufnahme gewichen (erzählt zusätzlich die
 * Musikergeschichte), der leere weiße Raum dem fertig eingerichteten Saal.
 * Die Legacy-Dateien bleiben liegen, werden aber nicht mehr referenziert; das
 * Stockfoto 05-86ab7620.jpg (NICHT Veysel) bleibt gesperrt.
 *
 * Die Maße unten sind die echten Pixelmaße der Dateien — `next/image` braucht
 * sie für die Reservierung des Platzes; ein falscher Wert erzeugt genau das
 * Layout-Springen, das der Rest des Projekts sorgfältig vermeidet.
 *
 * Die Alt-Texte stehen übersetzt in messages/*.json (`epk.personalStoryAlt`,
 * `epk.setupDetailAlt`), damit nicht jede Sprachversion deutsche Bildtexte
 * ausliefert.
 */

export interface EpkImage {
  src: string;
  width: number;
  height: number;
}

export const epkImages: {
  /** Persönliches Bild neben der Bio (Bergwandern/Auftanken-Kontext). */
  personalStory: EpkImage | null;
  /** Veysel am Pult, neben „Was er auf Ihrer Feier macht" — bewusst nicht als Hero. */
  setupDetail: EpkImage | null;
} = {
  personalStory: {
    src: '/images/veys/saz-bank-4x5.jpg',
    width: 1278,
    height: 1597,
  },
  setupDetail: {
    src: '/images/veys/setup-licht-4x5.jpg',
    width: 959,
    height: 1199,
  },
};

export type EpkDownloadId = 'press' | 'rider' | 'epk';

export interface EpkDownload {
  id: EpkDownloadId;
  /** null = Datei liegt noch nicht vor → UI zeigt einen deaktivierten "in Vorbereitung"-Button. */
  href: string | null;
}

export interface PressMention {
  id: string;
  outlet: string;
  url?: string;
  date?: string;
}

export interface PartnerLogo {
  id: string;
  name: string;
  logo?: { src: string; alt: string; width: number; height: number };
  url?: string;
}

export const epkDownloads: EpkDownload[] = [
  { id: 'press', href: null },
  { id: 'rider', href: null },
  { id: 'epk', href: null },
];

export const pressMentions: PressMention[] = [];
export const partnerLogos: PartnerLogo[] = [];
