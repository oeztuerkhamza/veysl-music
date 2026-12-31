import { getTranslations } from 'next-intl/server';
import { HeroVideo } from './hero-video';
import { NewYearGreeting } from './new-year-greeting';
import { ScrollCue } from './scroll-cue';

/**
 * Full-screen opener: the wedding clip, nothing laid over it but the pause
 * button and the scroll hint.
 *
 * Starts below the fixed header (`mt-20`, the header's height) rather than
 * under it: the header is transparent at the top of the page and its dark
 * text would sit on the video unreadable. So "full screen" here is the
 * viewport minus the header bar.
 *
 * The clip is 9:16 phone footage (720×1280, H.264 CRF 27, no audio,
 * faststart, ~9.7 MB for 31.7 s):
 * - Phones: `object-cover` fills the screen, close to the clip's own shape.
 * - From `lg`: `object-contain` shows the whole clip at full height,
 *   centred. Stretching it to cover a landscape screen would crop away two
 *   thirds of the picture and upscale 720 px to the full width — visibly soft.
 *   The empty sides get the clip's first frame, blurred: a static image, so
 *   the browser decodes one video, not two.
 *
 * Files under `/video` are cached by browsers for 30 days (next.config.ts):
 * a new clip or poster needs a new file name.
 */
export async function HeroVideoBand() {
  const t = await getTranslations('music.player');
  const tCommon = await getTranslations('common');
  const poster = '/video/hero-hochzeit-9x16-poster.webp';

  return (
    <div className="mt-20 flex h-[calc(100svh-5rem)] flex-col">
    <NewYearGreeting />
    <section className="relative min-h-0 flex-1 overflow-hidden bg-black">
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden scale-110 bg-cover bg-center opacity-60 blur-2xl lg:block"
        style={{ backgroundImage: `url(${poster})` }}
      />
      <HeroVideo
        src="/video/hero-hochzeit-9x16.mp4"
        poster={poster}
        playLabel={t('play')}
        pauseLabel={t('pause')}
        videoClassName="object-cover lg:object-contain"
      />
      <ScrollCue label={tCommon('scroll')} className="text-white/85" />
    </section>
    </div>
  );
}
