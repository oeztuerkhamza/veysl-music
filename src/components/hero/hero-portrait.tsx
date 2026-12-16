import Image from 'next/image';
import { getSlotFallback, resolveSlot } from '@/content/site-images';

/**
 * Portrait beside the hero headline.
 *
 * A photo with a person in it cannot be the full-bleed backdrop (see the note
 * on `home.hero.background`): the box follows the viewport and `object-cover`
 * would crop the subject from an unpredictable direction. Here the geometry is
 * fixed at 4:5, matching the file, so nothing is ever cut — and no scrim sits
 * on top, so the photo reads as itself rather than as atmosphere.
 *
 * `priority`: on every breakpoint this is inside the first screen, so it is a
 * real LCP candidate and worth preloading.
 */
export async function HeroPortrait() {
  const image = (await resolveSlot('home.hero.portrait')) ?? getSlotFallback('home.hero.portrait');
  if (!image?.src) return null;

  return (
    <div
      data-cms-slot="home.hero.portrait"
      className="relative aspect-[4/5] w-full overflow-hidden rounded-sm shadow-2xl shadow-ink/20"
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="object-cover"
      />
    </div>
  );
}
