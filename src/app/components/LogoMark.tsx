/**
 * Brand mark: an open book between two library shelves.
 * Served as static SVGs from /public so every page shares one cached file.
 */
export function LogoMark({ dark = false, className = 'h-14 w-auto' }: { dark?: boolean; className?: string }) {
  return (
    <img
      src={dark ? '/logo-mark-dark.svg' : '/logo-mark.svg'}
      width={120}
      height={114}
      alt=""
      aria-hidden="true"
      decoding="async"
      className={className}
    />
  );
}

/**
 * Name and subtitle as one block: the subtitle is stretched to exactly the
 * width of "Alpha Research", whatever the size.
 */
export function Wordmark({ dark = false, className = 'h-11 w-auto' }: { dark?: boolean; className?: string }) {
  const W = 413;
  const nameBase = 48;
  const subBase = 92;
  return (
    <svg viewBox={`0 0 ${W} 97`} className={className} role="img" aria-label="Alpha Research, Academic Excellence Guaranteed">
      <text
        x="0"
        y={nameBase}
        textLength={W}
        lengthAdjust="spacing"
        fill={dark ? '#FFFFFF' : '#14264F'}
        style={{ fontFamily: "'Newsreader', Georgia, serif", fontWeight: 600, fontSize: 60 }}
      >
        Alpha Research
      </text>
      <text
        x="1"
        y={subBase}
        textLength={W - 2}
        lengthAdjust="spacing"
        fill={dark ? '#D9B76A' : '#7C6024'}
        style={{ fontFamily: "'IBM Plex Sans', system-ui, sans-serif", fontWeight: 600, fontSize: 18 }}
      >
        ACADEMIC EXCELLENCE GUARANTEED
      </text>
    </svg>
  );
}
