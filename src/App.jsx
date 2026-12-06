import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Couples from './pages/Couples.jsx';
import LifeTransitions from './pages/LifeTransitions.jsx';
import Grief from './pages/Grief.jsx';
import Expats from './pages/Expats.jsx';
import Faqs from './pages/Faqs.jsx';
import GetStarted from './pages/GetStarted.jsx';
import Specialties from './pages/Specialties.jsx';
import Cart from './pages/Cart.jsx';
import UsClients from './pages/UsClients.jsx';
import NotFound from './pages/NotFound.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
import Terms from './pages/Terms.jsx';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Couples />} />
          <Route path="/new-dropdown" element={<Couples />} />
          <Route path="/lifetransitions" element={<LifeTransitions />} />
          <Route path="/new-page-1" element={<Grief />} />
          <Route path="/expats" element={<Expats />} />
          <Route path="/course" element={<Faqs />} />
          <Route path="/resources" element={<Faqs />} />
          <Route path="/getstarted" element={<GetStarted />} />
          <Route path="/specialties" element={<Specialties />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/usclients" element={<UsClients />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
