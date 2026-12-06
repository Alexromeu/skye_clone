import { useMemo, useState } from 'react';
import { THRIZER_URL } from '../site.js';

/**
 * Thrizer "Check Your Insurance Benefits" form (out-of-network eligibility),
 * shown on /course as on the live site.
 *
 * Thrizer's own embed.js sizes the iframe from the height the form reports via
 * postMessage. That height is unreliable: the form's page has `min-height: 100vh`,
 * so it reports whatever height the iframe already has and can never shrink back
 * (it locked at 2000px or stuck too short). Instead the frame's height is set in CSS
 * from the form's measured height at each of its layouts (container queries on
 * .thrizer-widget, see global.css), and anything taller (e.g. results) scrolls inside.
 * The form itself and its purple theme are Thrizer's and can't be styled from here.
 */
export default function ThrizerWidget({ title = 'Check Your Insurance Benefits' }) {
  const [loaded, setLoaded] = useState(false);

  const src = useMemo(() => {
    const url = new URL(THRIZER_URL);
    // Same cache-buster as embed.js: changes every 5 minutes.
    url.searchParams.set('_cb', Math.floor(Date.now() / 3e5).toString(36));
    return url.toString();
  }, []);

  return (
    <div className="thrizer-widget">
      <iframe
        src={src}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        onLoad={() => setLoaded(true)}
        className={loaded ? 'is-loaded' : ''}
      />
    </div>
  );
}
