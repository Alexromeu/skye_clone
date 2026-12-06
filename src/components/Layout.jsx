import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Seo from './Seo.jsx';
import CookieNotice from './CookieNotice.jsx';

export default function Layout() {
  const { pathname } = useLocation();
  return (
    <div className="site-wrapper">
      <Seo />
      {/* Keyed by path so the transition replays on every navigation */}
      <div key={`line-${pathname}`} className="route-line" aria-hidden="true" />
      <Header />
      <main id="page" key={pathname} className="page">
        <Outlet />
      </main>
      <Footer />
      <CookieNotice />
    </div>
  );
}
