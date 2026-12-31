'use client';

import { useEffect, useRef, useState } from 'react';
import { preload } from 'react-dom';
import { Pause, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface HeroClip {
  src: string;
  /** The clip's own first frame. */
  poster: string;
}

interface HeroVideoProps {
  /** For screens taller than wide (phones, upright tablets). */
  portrait: HeroClip;
  /** For screens wider than tall. */
  landscape: HeroClip;
  playLabel: string;
  pauseLabel: string;
}

const PORTRAIT = '(orientation: portrait)';
const LANDSCAPE = '(orientation: landscape)';

/** Poster and video must crop alike. On flat screens more goes at the bottom than at the top: faces sit high in the photos. */
const FILL = 'absolute inset-0 h-full w-full object-cover landscape:object-[50%_30%]';

/**
 * Silent looping clip for the full-screen opener (`HeroVideoBand`), one file
 * per screen shape.
 *
 * - Muted + `playsInline`, the only combination mobile browsers autoplay.
 * - The loop runs longer than five seconds, so WCAG 2.2.2 wants a way to stop
 *   it: the small button in the corner. It sits at the start edge because the
 *   floating WhatsApp button covers the other corner. Under
 *   `prefers-reduced-motion` the loop starts paused and shows the poster.
 * - The poster is the clip's own first frame, so there is no visible jump when
 *   playback begins. The parent gives the box its size: CLS 0.
 * - A `<video>` takes a single `poster`, whatever the screen shape. So the
 *   poster is a `<picture>` underneath, and the video stays transparent until
 *   it actually plays.
 * - The poster is the largest thing on the first screen, so it is what LCP
 *   measures: it is preloaded at high priority. The clip itself (~9 MB) must
 *   not compete with it. Hence no `autoPlay` and `preload="none"`: the effect
 *   below starts playback after hydration, and under
 *   `prefers-reduced-motion` the file is never requested unless asked for.
 * - The portrait file comes first: a browser too old to read `media` on a
 *   video source (Chrome and Firefox before 120) takes the first one, and that
 *   should be the right one for a phone.
 */
export function HeroVideo({ portrait, landscape, playLabel, pauseLabel }: HeroVideoProps) {
  preload(portrait.poster, { as: 'image', fetchPriority: 'high', media: PORTRAIT });
  preload(landscape.poster, { as: 'image', fetchPriority: 'high', media: LANDSCAPE });

  const ref = useRef<HTMLVideoElement>(null);
  // Starts false: `onPlay` flips it once playback actually starts, so a blocked
  // autoplay leaves a Play button rather than a lying Pause button.
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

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
      <picture>
        <source media={PORTRAIT} srcSet={portrait.poster} />
        <img
          src={landscape.poster}
          alt=""
          fetchPriority="high"
          className={FILL}
        />
      </picture>
      <video
        ref={ref}
        className={cn(FILL, !started && 'opacity-0')}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPlaying={() => setStarted(true)}
        onPause={() => setPlaying(false)}
      >
        <source media={PORTRAIT} src={portrait.src} type="video/mp4" />
        <source src={landscape.src} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pauseLabel : playLabel}
        className="absolute bottom-4 start-4 z-10 flex size-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
      </button>
    </>
  );
}
