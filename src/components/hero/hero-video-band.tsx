import { getTranslations } from 'next-intl/server';
import { HeroVideo } from './hero-video';
import { NewYearGreeting } from './new-year-greeting';
import { ScrollCue } from './scroll-cue';

/**
 * Full-screen opener: a silent film, nothing laid over it but the pause button
 * and the scroll hint.
 *
 * Starts below the fixed header (`mt-20`, the header's height) rather than
 * under it: the header is transparent at the top of the page and its dark
 * text would sit on the video unreadable. So "full screen" here is the
 * viewport minus the header bar.
 *
 * Two films, because no single shape fills both kinds of screen. Both are
 * H.264 without audio, faststart, and fill the box with `object-cover`:
 * - Upright screens: the wedding clip, 9:16 phone footage (720×1280, CRF 27,
 *   ~9.7 MB for 31.7 s).
 * - Wide screens: a film made of 34 photos (1920×960, CRF 30, ~9.1 MB for
 *   51.4 s). Full-width photos alternate with two or three upright ones side by
 *   side; the last crossfade leads back into the first picture, so the loop has
 *   no visible seam. The phone clip does not work here: shown whole it is a
 *   narrow strip in the middle, stretched across it upscales 720 px and is
 *   visibly soft.
 *
 * Files under `/video` are cached by browsers for 30 days (next.config.ts):
 * a new clip or poster needs a new file name.
 */
export async function HeroVideoBand() {
  const t = await getTranslations('music.player');
  const tCommon = await getTranslations('common');

  return (
    <div className="mt-20 flex h-[calc(100svh-5rem)] flex-col">
    <NewYearGreeting />
    <section className="relative min-h-0 flex-1 overflow-hidden bg-black">
      <HeroVideo
        portrait={{ src: '/video/hero-hochzeit-9x16.mp4', poster: '/video/hero-hochzeit-9x16-poster.webp' }}
        landscape={{ src: '/video/hero-fotos-2x1.mp4', poster: '/video/hero-fotos-2x1-poster.webp' }}
        playLabel={t('play')}
        pauseLabel={t('pause')}
      />
      {/* The shadow keeps the hint readable on bright photos. */}
      <ScrollCue
        label={tCommon('scroll')}
        className="text-white [text-shadow:0_0_3px_rgb(0_0_0/0.9),0_1px_12px_rgb(0_0_0/0.8)]"
      />
    </section>
    </div>
  );
}
