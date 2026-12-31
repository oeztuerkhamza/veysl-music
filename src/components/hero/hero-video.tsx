'use client';

import { useEffect, useRef, useState } from 'react';
import { preload } from 'react-dom';
import { Pause, Play } from 'lucide-react';

interface HeroVideoProps {
  src: string;
  poster: string;
  playLabel: string;
  pauseLabel: string;
  /** How the clip fills its box, e.g. `object-cover lg:object-contain`. */
  videoClassName?: string;
}

/**
 * Silent looping wedding clip for the full-screen opener (`HeroVideoBand`).
 *
 * - Muted + `playsInline`, the only combination mobile browsers autoplay.
 * - The loop runs longer than five seconds, so WCAG 2.2.2 wants a way to stop
 *   it: the small button in the corner. Under `prefers-reduced-motion` it
 *   starts paused and shows the poster.
 * - The poster is the clip's own first frame, so there is no visible jump when
 *   playback begins. The parent gives the box its size: CLS 0.
 * - The poster is the largest thing on the first screen, so it is what LCP
 *   measures: it is preloaded at high priority. The clip itself (~9.7 MB) must
 *   not compete with it. Hence no `autoPlay` and `preload="none"`: the effect
 *   below starts playback after hydration, and under
 *   `prefers-reduced-motion` the file is never requested unless asked for.
 */
export function HeroVideo({ src, poster, playLabel, pauseLabel, videoClassName = 'object-cover' }: HeroVideoProps) {
  preload(poster, { as: 'image', fetchPriority: 'high' });

  const ref = useRef<HTMLVideoElement>(null);
  // Starts false: `onPlay` flips it once playback actually starts, so a blocked
  // autoplay leaves a Play button rather than a lying Pause button.
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Rejects harmlessly where the browser blocks autoplay (e.g. iOS low-power
    // mode): the poster stays and the button offers Play.
    video.play().catch(() => {});
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  };

  return (
    <>
      <video
        ref={ref}
        className={`absolute inset-0 h-full w-full ${videoClassName}`}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pauseLabel : playLabel}
        className="absolute bottom-4 end-4 z-10 flex size-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
      </button>
    </>
  );
}
