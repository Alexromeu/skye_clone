import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ANNOUNCEMENT, CONSULT_URL, NAV, img } from '../site.js';

function CartIcon() {
  return (
    <Link to="/cart" className="header-cart" aria-label="Cart, 0 items">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          fill="currentColor"
          d="M7 6V5a5 5 0 0 1 10 0v1h3l-1 16H5L4 6h3Zm2 0h6V5a3 3 0 0 0-6 0v1Z"
        />
      </svg>
      <span className="header-cart-count">0</span>
    </Link>
  );
}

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

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    document.body.classList.toggle('menu-open', open);
  }, [open]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="announcement-bar">
        <p>{ANNOUNCEMENT}</p>
      </div>
      <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-menu-open' : ''}`}>
        <div className="header-inner">
          <DesktopNav />
          <Link to="/" className="header-logo" aria-label="Planted Abroad home">
            <img className="logo-color" src={img('fbf256d3-Asset-85.png')} alt="Planted Abroad" />
            <img className="logo-light" src={img('22b5b458-Asset-61.png')} alt="" aria-hidden="true" />
          </Link>
          <div className="header-actions">
            <CartIcon />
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
