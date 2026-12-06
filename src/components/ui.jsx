import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

/**
 * A full-bleed page section. `theme` matches the Squarespace section themes:
 * white | white-bold | light | light-bold | bright | bright-inverse | dark | black | black-bold
 */
export function Section({ theme = 'white', bg, bgPosition, overlay = 0, className = '', id, children, style, sectionRef }) {
  return (
    <section ref={sectionRef} id={id} className={`section theme-${theme} ${className}`} style={style}>
      {bg && (
        <div className="section-bg" aria-hidden="true">
          <img src={bg} alt="" style={bgPosition ? { objectPosition: bgPosition } : undefined} />
          {overlay > 0 && <div className="section-overlay" style={{ opacity: overlay }} />}
        </div>
      )}
      <div className="section-content">{children}</div>
    </section>
  );
}

/** Internal routes use <Link>, external URLs open in a new tab. */
export function Button({ to, children, variant = 'primary', className = '' }) {
  const cls = `btn btn-${variant} ${className}`;
  if (!to || to.startsWith('/') || to.startsWith('#')) {
    return (
      <Link to={to || '#'} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={to} className={cls} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

/**
 * True once `ref`'s element has scrolled into view (then stays true).
 * Falls back to true where IntersectionObserver is missing.
 */
export function useInView(ref, { threshold = 0.12, rootMargin = '0px 0px -6% 0px' } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, rootMargin]);
  return inView;
}

/** Fades content in when it scrolls into view (the site's "fade" global animation). */
export function Reveal({ as: Tag = 'div', delay = 0, variant = 'up', className = '', style, children, ...rest }) {
  const ref = useRef(null);
  const shown = useInView(ref);
  return (
    <Tag
      ref={ref}
      className={`reveal ${variant !== 'up' ? `reveal-${variant}` : ''} ${shown ? 'is-shown' : ''} ${className}`}
      style={{ ...style, transitionDelay: `${delay}s` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Writes scroll progress (0 when the element's top reaches the bottom of the
 * viewport, 1 once it has climbed 70% of the viewport) to the CSS variable
 * `--p` on every element matching `selector` inside `ref`. No re-renders.
 */
export function useScrollProgress(ref, selector = '[data-progress]') {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const targets = root.querySelectorAll(selector);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const top = root.getBoundingClientRect().top;
      const p = reduce.matches ? 1 : Math.min(1, Math.max(0, (vh - top) / (vh * 0.7)));
      targets.forEach((t) => t.style.setProperty('--p', p.toFixed(3)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, selector]);
}

export function Eyebrow({ children, className = '' }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

export function Accordion({ items, className = '' }) {
  const [open, setOpen] = useState(null);
  return (
    <div className={`accordion ${className}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.title} className={`accordion-item ${isOpen ? 'is-open' : ''}`}>
            <button
              type="button"
              className="accordion-title"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span>{item.title}</span>
              <span className="accordion-icon" aria-hidden="true" />
            </button>
            <div className="accordion-panel" hidden={!isOpen}>
              {item.body}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Deco({ src, className = '', style }) {
  return <img className={`deco ${className}`} src={src} alt="" aria-hidden="true" style={style} />;
}
