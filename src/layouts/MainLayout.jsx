import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import { CalendarCheck, Phone } from 'lucide-react';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import { WhatsAppIcon } from '../components/common/icons.jsx';
import { handleBookClick } from '../utils/booking.js';
import { telLink, whatsappLink } from '../utils/whatsapp.js';

export default function MainLayout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0 }); }, [pathname]);

  return (
    <div className="min-h-dvh bg-white pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />

      {/* Floating WhatsApp (desktop + tablet) */}
      <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="floating-whatsapp btn-whatsapp fixed bottom-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full text-white shadow-soft md:flex">
        <WhatsAppIcon className="h-7 w-7" />
      </a>

      {/* Sticky mobile bottom bar */}
      <div style={{ paddingBottom: 'env(safe-area-inset-bottom)' }} className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-borderblue bg-white/97 shadow-[0_-6px_24px_rgba(15,75,145,0.10)] backdrop-blur md:hidden">
        <a href={telLink} className="flex min-h-16 flex-col items-center justify-center gap-0.5 py-2 text-xs font-extrabold text-primary transition hover:bg-lightblue active:bg-lightblue active:text-darkblue">
          <Phone className="h-6 w-6" />Call Now
        </a>
        <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn-whatsapp flex min-h-16 flex-col items-center justify-center gap-0.5 py-2 text-xs font-extrabold text-white">
          <WhatsAppIcon className="h-6 w-6" />WhatsApp
        </a>
        <Link to="/appointment" onClick={handleBookClick} className="flex min-h-16 flex-col items-center justify-center gap-0.5 py-2 text-xs font-extrabold text-primary transition hover:bg-lightblue active:bg-lightblue active:text-darkblue">
          <CalendarCheck className="h-6 w-6" />Book
        </Link>
      </div>
    </div>
  );
}
