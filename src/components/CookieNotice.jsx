import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

// Bump the version when the notice text changes, so visitors see it again.
const KEY = 'pa-cookie-notice-v2';

/**
 * Informational notice, not a consent wall: the site sets no cookies and runs
 * no tracking; only the embedded SimplePractice booking and Thrizer benefits forms set cookies.
 * Dismissal is remembered in localStorage (not a cookie).
 */
export default function CookieNotice() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setShow(true);
    } catch {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(KEY, new Date().toISOString());
    } catch {
      /* storage blocked: just hide for this visit */
    }
    setShow(false);
  };

  return (
    <div className="cookie-notice" role="region" aria-label="Cookie notice">
      <p>
        This site doesn’t use tracking or advertising cookies. Our booking form (SimplePractice)
        and insurance benefits checker (Thrizer) set their own cookies when they load.{' '}
        <Link to="/privacy-policy#cookies">Privacy Policy</Link>
      </p>
      <button type="button" className="btn btn-primary" onClick={dismiss}>
        Got it
      </button>
    </div>
  );
}
