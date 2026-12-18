import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

type NetworkInfo = { saveData?: boolean };

/**
 * Looping library-aisle video behind the home hero.
 * The poster shows first (and is all that loads for visitors who prefer
 * reduced motion or have data saver on); the video file is attached only
 * after the page has loaded, so it never delays the headline or the form.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: NetworkInfo }).connection?.saveData;
    if (reduceMotion || saveData) return;
    video.muted = true;
    video.src = '/hero-library.mp4';
    setEnabled(true);
    video
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <video
        ref={ref}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        poster="/hero-library-poster.jpg"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
      />
      {/* Even navy wash so the centred headline stays readable over the bright end of the aisle */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-teal-950/75"
      />
      {enabled && (
        <button
          type="button"
          onClick={toggle}
          className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-md bg-teal-950/70 px-2.5 py-1.5 text-xs font-semibold text-slate-200 ring-1 ring-white/20 hover:bg-teal-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300"
          aria-label={playing ? 'Pause background video' : 'Play background video'}
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? 'Pause' : 'Play'}
        </button>
      )}
    </>
  );
}
