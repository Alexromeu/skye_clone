import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ANNOUNCEMENT, CONSULT_URL, NAV, img } from '../site.js';

function DesktopNav() {
  return (
    <nav className="header-nav" aria-label="Main">
      {NAV.map((item) =>
        item.children ? (
          <div className="nav-folder" key={item.label}>
            <button type="button" className="nav-link nav-folder-title">
              {item.label}
            </button>
            <div className="nav-folder-content">
              {item.children.map((c) => (
                <NavLink key={c.to} to={c.to} className="nav-folder-link">
                  {c.label}
                </NavLink>
              ))}
            </div>
          </div>
        ) : (
          <NavLink key={item.label} to={item.to} end className="nav-link">
            {item.label}
          </NavLink>
        )
      )}
    </nav>
  );
}

function MobileMenu({ open, onClose }) {
  const [folder, setFolder] = useState(null);
  useEffect(() => {
    if (!open) setFolder(null);
  }, [open]);

  const current = NAV.find((n) => n.label === folder);

  return (
    <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="mobile-menu-inner">
        {!current ? (
          <nav className="mobile-nav">
            {NAV.map((item) =>
              item.children ? (
                <button
                  key={item.label}
                  type="button"
                  className="mobile-nav-link"
                  onClick={() => setFolder(item.label)}
                >
                  {item.label}
                  <span className="chev" aria-hidden="true">›</span>
                </button>
              ) : (
                <Link key={item.label} to={item.to} className="mobile-nav-link" onClick={onClose}>
                  {item.label}
                </Link>
              )
            )}
          </nav>
        ) : (
          <nav className="mobile-nav">
            <button type="button" className="mobile-nav-back" onClick={() => setFolder(null)}>
              <span className="chev back" aria-hidden="true">‹</span> Back
            </button>
            {current.children.map((c) => (
              <Link key={c.to} to={c.to} className="mobile-nav-link" onClick={onClose}>
                {c.label}
              </Link>
            ))}
          </nav>
        )}
        <a className="btn btn-primary mobile-menu-cta" href={CONSULT_URL} target="_blank" rel="noreferrer">
          Request a Consultation
        </a>
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  // Hide while scrolling down, show again as soon as the user scrolls up.
  const [hidden, setHidden] = useState(false);

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    document.body.classList.toggle('menu-open', open);
  }, [open]);
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const delta = y - lastY;
      if (y < 120) setHidden(false); // always visible near the top
      else if (delta > 6) setHidden(true); // small threshold avoids flicker
      else if (delta < -6) setHidden(false);
      if (Math.abs(delta) > 6 || y < 120) lastY = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  // a route change scrolls to the top/hash: start with the header shown
  useEffect(() => setHidden(false), [location.pathname]);

  const cls = ['header', scrolled && 'is-scrolled', hidden && !open && 'is-hidden', open && 'is-menu-open']
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <div className="announcement-bar">
        <p>{ANNOUNCEMENT}</p>
      </div>
      <header className={cls}>
        <div className="header-inner">
          <DesktopNav />
          <Link to="/" className="header-logo" aria-label="Planted Abroad home">
            <img className="logo-color" src={img('fbf256d3-Asset-85.png')} alt="Planted Abroad" />
            <img className="logo-light" src={img('22b5b458-Asset-61.png')} alt="" aria-hidden="true" />
          </Link>
          <div className="header-actions">
            <a className="btn btn-header" href={CONSULT_URL} target="_blank" rel="noreferrer">
              Request a Consultation
            </a>
          </div>
          <button
            type="button"
            className={`burger ${open ? 'is-open' : ''}`}
            aria-label={open ? 'Close Menu' : 'Open Menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
