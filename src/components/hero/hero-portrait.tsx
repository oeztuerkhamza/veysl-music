import { getTranslations } from 'next-intl/server';
import { HeroVideo } from './hero-video';

/**
 * Portrait frame beside the hero headline (first on phones): a silent looping
 * clip from real weddings — DJ booth, halay, dance floor, light show. The
 * client asked for no photo here, video only.
 *
 * Fixed 4:5 geometry, matching the encoded file (cropped from the 9:16 phone
 * original), so nothing is cut by `object-cover` and no scrim sits on top.
 * H.264 at the source resolution (720×900 crop of the 720p phone file), CRF 26,
 * no audio track, faststart: ~8.7 MB for 31.7 s. AV1 was tried and came out
 * no smaller — the source is noisy phone footage, not bits to squeeze.
 */
export async function HeroPortrait() {
  const t = await getTranslations('music.player');

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm shadow-2xl shadow-ink/20">
      <HeroVideo
        src="/video/hero-hochzeit-4x5.mp4"
        poster="/video/hero-hochzeit-4x5-poster.jpg"
        playLabel={t('play')}
        pauseLabel={t('pause')}
      />
    </div>
  );
}
