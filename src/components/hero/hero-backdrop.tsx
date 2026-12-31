import Image from 'next/image';
import { getLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { getSlotFallback, resolveSlot } from '@/content/site-images';

/**
 * Photographic backdrop for the homepage hero.
 *
 * Resolution order is the same as `<SiteImage>`: an admin upload wins, else the
 * slot's `fallbackSrc`, else nothing at all. It used to consult only the CMS,
 * which meant the one photo the homepage most needs was also the only one that
 * could not be shipped with the code — the slot had a perfectly good default
 * and this component could not see it. Uploading in the admin still overrides
 * it, and clearing the upload falls back here rather than to a blank hero.
 *
 * The `null` branch is still real and still matters: it is what kept the hero
 * looking finished through the whole period when no usable photograph existed
 * (see hero.tsx), and it is where this lands again if the default is ever
 * removed.
 *
 * Deliberately not `<SiteImage>`: that component falls back to a designed
 * `<ImagePlaceholder>` box with a fixed aspect ratio, which is right for a
 * figure inside a column and wrong for a full-bleed layer — an empty hero
 * would show a placeholder card instead of the intended empty composition.
 *
 * ── Why this cannot cost measurable performance ──────────────────────────
 *
 * - It is `position: absolute` inside a section that is already
 *   `min-h-[100svh]`, so it occupies no layout box of its own: **CLS stays 0**
 *   whether the photo loads fast, slow, or never.
 * - It is not preloaded. Since the full-screen clip (`HeroVideoBand`) opens
 *   the page, this photo sits on the second screen; preloading it made it
 *   compete with the clip's poster, which is the LCP element. Lazy loading
 *   fetches it well before anyone scrolls to it.
 * - `sizes="100vw"` lets Next serve a width-matched variant instead of a
 *   desktop-sized file to a phone, and `next.config.ts` already puts AVIF
 *   ahead of WebP, so the transferred bytes are a fraction of the upload.
 * - The scrim below is a CSS gradient, not a second image request.
 * - The headline stays plain server-rendered text on top.
 *
 * The one real cost is bytes on the wire for the photo itself. That is worth
 * saying plainly rather than pretending otherwise — a wedding site with no
 * photograph converts worse than one that loads 80 KB slower.
 */
export async function HeroBackdrop() {
  const locale = (await getLocale()) as Locale;
  const image =
    (await resolveSlot('home.hero.background', locale)) ?? getSlotFallback('home.hero.background', locale);

  return (
    /**
     * Die Ebene wird IMMER gerendert, auch ohne Bild — nur ihr Inhalt haengt
     * am Slot.
     *
     * Vorher gab diese Komponente ohne Bild `null` zurueck, mit dem Hinweis,
     * der leere Fall sei "ueber die Slot-Liste im Overlay abgedeckt". Das war
     * er nicht: `EditOverlay` sammelt seine Ziele mit
     * `querySelectorAll('[data-cms-slot]')` ein (siehe edit-overlay.tsx). Kein
     * Element, kein Ziel, kein Knopf — der Hero war damit der einzige Slot der
     * Seite, den man nur befuellen konnte, indem man vorher schon ein Bild
     * hatte. Ein leerer, absolut positionierter Layer kostet nichts: kein
     * Layout, kein Byte, kein sichtbarer Unterschied fuer Besucher.
     */
    <div className="absolute inset-0 -z-10" aria-hidden="true" data-cms-slot="home.hero.background">
      {image?.src ? (
        <>
          <Image
            src={image.src}
            // Empty alt on purpose: this is atmosphere behind a headline that
            // already says what the page is. Announcing it would make a screen
            // reader read decoration before content.
            alt=""
            fill
            sizes="100vw"
            // Portrait photo with Veysel on the right: on wide windows the crop
            // keeps him and the LOVE letters in frame instead of the ceiling.
            className="object-cover object-[70%_55%]"
          />
          {/* Scrim. The slot brief asks for a photo that "must also work heavily
              darkened and overlaid with a gradient" precisely so this can exist:
              it is what keeps the headline readable over an unpredictable
              user-supplied image, and what stops a bright photo from fighting the
              warm-paper palette. Two stops rather than a flat wash so the top
              stays legible while the bottom melts into the page background.

              Only alongside a photo: on its own it would lay a dark wash over
              the hero's own background for no reason.

              The hero section is `.band-night`, so `bg` is the night tone here:
              a dark shade that keeps the photo sharp instead of the former ivory
              wash, which made it look blurred. */}
          <div className="absolute inset-0 bg-gradient-to-b from-bg/70 via-bg/45 to-bg" />
        </>
      ) : null}
    </div>
  );
}
