import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import TopBar from './TopBar';
import OrangeHeader, { ORANGE_PAGES } from './OrangeHeader';
import Footer from './Footer';
import Toast from './Toast';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  const { pathname } = useLocation();
  const orange = ORANGE_PAGES.includes(pathname);
  return (
    <>
      <ScrollToTop />
      {orange ? <OrangeHeader /> : <TopBar />}
      <Navbar variant={orange ? 'orange' : undefined} />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Toast />
    </>
  );
}
