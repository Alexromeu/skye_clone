import { Link } from 'react-router-dom';
import { EMAIL, FOOTER_NAV, PHONE, img } from '../site.js';

export default function Footer() {
  return (
    <footer className="footer section theme-bright-inverse">
      <div className="container footer-grid">
        <nav className="footer-nav" aria-label="Footer">
          {FOOTER_NAV.map((l) => (
            <Link key={l.label} to={l.to}>
              {l.label}
            </Link>
          ))}
        </nav>
        <img className="footer-logo" src={img('0a3f78c9-Asset-62.png')} alt="Planted Abroad" />
        <div className="footer-contact">
          <a href={`tel:${PHONE}`}>{PHONE}</a>
          <a href={`mailto:${EMAIL}?subject=Hello!`}>{EMAIL}</a>
        </div>
      </div>
      <div className="footer-copy">
        <p>Copyright © 2022 - Phenomenal U PLLC. All rights reserved.</p>
        <nav className="footer-legal" aria-label="Legal">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-and-conditions">Terms and Conditions</Link>
        </nav>
      </div>
    </footer>
  );
}
