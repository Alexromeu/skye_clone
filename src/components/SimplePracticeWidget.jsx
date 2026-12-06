import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { SP_WIDGET } from '../site.js';

/**
 * React port of SimplePractice's integration-1.0.js (see reference/simplepractice-widget.js).
 *
 * Renders a link that, when clicked, opens the SimplePractice booking form in a
 * full-screen modal iframe, the same way the original Squarespace site does.
 * The iframe is preloaded (hidden) on mount so it opens instantly.
 */

// Only accept postMessage events from SimplePractice's domains.
const TRUSTED_ORIGIN =
  /^https?:\/\/(\S*\.)?(\S*-)?(localhost|simplepractice\.local|client-portal\.local|clientsecure\.me|clientsite\.me)(:[0-9]{2,5})?$/i;

/** Same encoding as the original: falsy values dropped, objects JSON-encoded. */
function serializeParams(params) {
  return Object.entries(params)
    .filter(([, v]) => v)
    .map(([k, v]) => {
      const value = typeof v === 'object' ? JSON.stringify(v) : v;
      return `${encodeURIComponent(k)}=${encodeURIComponent(value)}`;
    })
    .join('&');
}

/** https://<scopeUri>.clientsecure.me/widget-redirect?scopeId=...&applicationId=... */
function widgetUrl({ base, scopeUri, scopeId, scopeGlobal, applicationId, contact }) {
  const [protocol, host] = base.split('://');
  const origin = scopeUri ? `${protocol}://${scopeUri}.${host}` : base;
  const datagrailConsentPreferences =
    document.cookie
      .split('; ')
      .find((c) => c.startsWith('datagrail_consent_preferences='))
      ?.slice('datagrail_consent_preferences='.length) ?? null;

  return `${origin}/widget-redirect?${serializeParams({
    scopeId,
    scopeGlobal,
    applicationId,
    appearance: { fullScreen: true },
    contact,
    datagrailConsentPreferences,
  })}`;
}

/** Small screens get a full-viewport iframe; larger ones a centered dialog. */
function isFullHeight(contact) {
  return contact ? window.innerHeight < 700 : window.innerWidth < 1001;
}

function iframePosition(requestedHeight, contact) {
  let height;
  if (isFullHeight(contact)) {
    height = /(iPod|iPhone|iPad)/.test(navigator.userAgent)
      ? window.innerHeight * (document.documentElement.clientWidth / window.innerWidth)
      : window.innerHeight;
    return { top: 0, height, marginTop: 0 };
  }
  height = Math.min(requestedHeight, contact ? 700 : 640);
  return { top: 50, height, marginTop: -height / 2 };
}

function lockScroll() {
  const y = window.scrollY || document.documentElement.scrollTop || 0;
  document.documentElement.classList.add('spwidget--no-scroll');
  document.body.classList.add('spwidget--no-scroll', 'spwidget--scroll-locked');
  document.body.style.top = `-${y}px`;
  return y;
}

function unlockScroll(y) {
  document.documentElement.classList.remove('spwidget--no-scroll');
  document.body.classList.remove('spwidget--no-scroll', 'spwidget--scroll-locked');
  document.body.style.top = '';
  if (typeof y === 'number') window.scrollTo(0, y);
}

export default function SimplePracticeButton({
  children,
  className = 'btn btn-primary',
  contact = false,
  config = SP_WIDGET,
  onOpen,
  onAppointmentRequest,
  onContactFormSubmitted,
}) {
  const [open, setOpen] = useState(false);
  const [frameKey, setFrameKey] = useState(0); // bump to reload the form after closing
  const [pos, setPos] = useState(() => iframePosition(contact ? 700 : 640, contact));
  const scrollerRef = useRef(null);
  const savedScrollY = useRef(undefined);
  const callbacks = useRef({});
  callbacks.current = { onOpen, onAppointmentRequest, onContactFormSubmitted };

  const src = useMemo(() => widgetUrl({ ...config, contact }), [config, contact]);
  const homeUrl = `${config.base.replace('://', `://${config.scopeUri}.`)}`;

  const close = useCallback(() => {
    setOpen(false);
    unlockScroll(savedScrollY.current);
    savedScrollY.current = undefined;
    setFrameKey((k) => k + 1);
  }, []);

  const reveal = (event) => {
    event.preventDefault();
    event.stopPropagation();
    savedScrollY.current = lockScroll();
    setOpen(true);
    callbacks.current.onOpen?.({});
  };

  // Messages from the iframe (height changes, close, form events).
  useEffect(() => {
    function onMessage(e) {
      if (!TRUSTED_ORIGIN.test(e.origin)) return;
      const data = e.data || {};
      if (data.scope !== 'client-portal-iframe-to-origin') return;

      switch (data.action) {
        case 'height':
          if (data.height !== 0) setPos(iframePosition(data.height, contact));
          break;
        case 'scrollTop':
          if (scrollerRef.current) scrollerRef.current.scrollTop = data.top;
          break;
        case 'close':
          close();
          break;
        case 'appointmentRequested':
          callbacks.current.onAppointmentRequest?.(data.params ?? {});
          break;
        case 'contactFormSubmitted':
          callbacks.current.onContactFormSubmitted?.(data.params ?? {});
          break;
        default:
      }
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [close, contact]);

  // If the page unmounts while the modal is open (e.g. route change), release the scroll lock.
  useEffect(
    () => () => {
      if (savedScrollY.current !== undefined) unlockScroll(savedScrollY.current);
    },
    []
  );

  return (
    <>
      {/* Real link as a fallback if JS fails; same href as the original button. */}
      <a href={homeUrl} className={className} onClick={reveal} data-spwidget-type={config.type}>
        {children}
      </a>

      {createPortal(
        <>
          {open && <div className="spwidget--overlay" onClick={close} />}
          <div
            ref={scrollerRef}
            className={open ? 'spwidget--scroller' : 'spwidget--preload'}
            onClick={close}
          >
            <iframe
              key={frameKey}
              className="widget-iframe"
              src={src}
              title={contact ? 'Send message' : 'Request an Appointment'}
              frameBorder="0"
              allowtransparency="true"
              allow="geolocation"
              style={{
                display: 'block',
                position: 'relative',
                top: `${pos.top}%`,
                width: '100%',
                maxWidth: contact ? 720 : 1001,
                height: pos.height,
                margin: '0 auto',
                marginTop: pos.marginTop,
                border: 0,
              }}
            />
          </div>
        </>,
        document.body
      )}
    </>
  );
}
