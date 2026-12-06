import { useLayoutEffect, useRef, useState } from 'react';
import { useInView } from './ui.jsx';

/*
 * Hand-drawn marks around a phrase: a rebuild of Squarespace's text
 * "highlight" attribute (shapes underline / underlineCurve / circle, "draw"
 * animation, direction right).
 *
 * The phrase can wrap, so one SVG is drawn per line box (getClientRects) and
 * the lines are drawn one after another. The SVGs are absolutely positioned;
 * a zero-size probe at 0,0 tells us where their containing block is. Give the
 * text column `.scribble-host` (positioned, isolated so marks can sit behind text).
 */

// Path drawn in a `vw` x `vh` box, and that box around a line rect (in em of the text).
const SHAPES = {
  underline: {
    vw: 100, vh: 10,
    d: 'M1 6 C 18 4.2, 40 7.6, 62 5.6 S 90 4.4, 99 5.2',
    box: (r, f) => ({ left: r.left - 0.04 * f, top: r.bottom - 0.2 * f, width: r.width + 0.08 * f, height: 0.4 * f }),
  },
  curve: {
    vw: 100, vh: 10,
    d: 'M1 2.5 C 28 9.5, 68 9.5, 99 2',
    box: (r, f) => ({ left: r.left - 0.06 * f, top: r.bottom - 0.22 * f, width: r.width + 0.12 * f, height: 0.5 * f }),
  },
  circle: {
    vw: 100, vh: 40,
    // Starts top-right, loops anticlockwise and overshoots its start, like a pen would.
    d: 'M64 3.5 C 36 0.5, 8 6, 3 17.5 C -1.5 29.5, 24 38.5, 52 37.5 C 80 36.5, 98.5 29, 97 17.5 C 95.5 7.5, 74 1.5, 44 5',
    box: (r, f) => ({ left: r.left - 0.32 * f, top: r.top - 0.2 * f, width: r.width + 0.64 * f, height: r.height + 0.4 * f }),
  },
};

/* Paths are absolute coordinate pairs (M/C/S/Q), so scaling every x and y
   fits one to the line's real pixel size. Done in JS rather than with
   preserveAspectRatio="none" + non-scaling-stroke, because Chrome breaks
   pathLength dashes under non-scaling-stroke (the line draws as dashes). */
function fitPath(d, sx, sy) {
  let i = 0;
  return d.replace(/-?\d*\.?\d+/g, (n) => (+n * (i++ % 2 ? sy : sx)).toFixed(2));
}

export default function Scribble({ shape = 'underline', thickness = 0.1, front = false, delay = 0.7, duration = 0.6, children }) {
  const ref = useRef(null);
  const drawn = useInView(ref, { threshold: 1, rootMargin: '0px 0px -10% 0px' });
  const [lines, setLines] = useState([]);
  const spec = SHAPES[shape] || SHAPES.underline;

  useLayoutEffect(() => {
    const el = ref.current;
    const origin = el?.querySelector('.scribble-origin');
    if (!el || !origin) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const f = parseFloat(getComputedStyle(el).fontSize) || 16;
      // The probe sits at 0,0 of the marks' containing block, whatever that is.
      const o = origin.getBoundingClientRect();
      const rects = [...el.getClientRects()].filter((r) => r.width > 1);
      setLines(
        rects.map((r) => {
          const rel = { left: r.left - o.left, top: r.top - o.top, bottom: r.bottom - o.top, width: r.width, height: r.height };
          const box = spec.box(rel, f);
          return { ...box, stroke: thickness * f, d: fitPath(spec.d, box.width / spec.vw, box.height / spec.vh) };
        })
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    // Line boxes change when the paragraph reflows or the web fonts arrive.
    const ro = new ResizeObserver(schedule);
    ro.observe(el.closest('p') || el.parentElement);
    document.fonts?.addEventListener('loadingdone', schedule);
    document.fonts?.ready.then(schedule);
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      document.fonts?.removeEventListener('loadingdone', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [spec, thickness]);

  return (
    <span ref={ref} className={`scribble ${drawn ? 'is-drawn' : ''}`}>
      {children}
      <span className="scribble-origin" aria-hidden="true" />
      {lines.map((l, i) => (
        <svg
          key={i}
          className={`scribble-mark ${front ? 'is-front' : ''}`}
          viewBox={`0 0 ${l.width} ${l.height}`}
          aria-hidden="true"
          style={{ left: l.left, top: l.top, width: l.width, height: l.height }}
        >
          <path
            d={l.d}
            pathLength="1"
            style={{
              strokeWidth: l.stroke,
              transitionDuration: `${duration}s`,
              transitionDelay: `${delay + i * duration}s`,
            }}
          />
        </svg>
      ))}
    </span>
  );
}
