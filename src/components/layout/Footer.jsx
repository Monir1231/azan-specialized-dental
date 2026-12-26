import { Link } from 'react-router';
import { Clock, MapPin, Phone } from 'lucide-react';
import data from '../../data/data.json';
import { NAV_LINKS } from '../../constants/site.js';
import { handleBookClick } from '../../utils/booking.js';
import { clinic, telLink, whatsappLink } from '../../utils/whatsapp.js';
import { FacebookIcon, WhatsAppIcon } from '../common/icons.jsx';
import Logo from '../common/Logo.jsx';

export default function Footer() {
  return (
    <footer className="bg-footerbg text-white">
      <div className="mx-auto grid site-container gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link to="/" className="flex min-h-11 items-center" aria-label={`${clinic.fullName} home`}>
            <Logo dark subline={clinic.fullName} />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/75">
            {clinic.footerText}
          </p>
          <p className="mt-3 text-sm font-bold text-white/90">“{clinic.tagline}”</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href={data.social.facebook[0].url} target="_blank" rel="noreferrer" aria-label="Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-white hover:text-primary">
              <FacebookIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <h3 className="font-display text-base font-extrabold !text-white">Quick Links</h3>
          <ul className="mt-4 grid gap-1">
            {NAV_LINKS.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="flex min-h-11 items-center text-sm font-semibold text-white/75 transition hover:text-white">{label}</Link>
              </li>
            ))}
            <li>
              <Link to="/appointment" onClick={handleBookClick} className="flex min-h-11 items-center text-sm font-semibold text-white/75 transition hover:text-white">Book Appointment</Link>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-base font-extrabold !text-white">Popular Services</h3>
          <ul className="mt-4 grid gap-1">
            {data.services.slice(0, 7).map((s) => (
              <li key={s.name}>
                <Link to="/services" className="flex min-h-11 items-center text-sm font-semibold text-white/75 transition hover:text-white">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-extrabold !text-white">Contact</h3>
          <ul className="mt-4 grid gap-3 text-sm font-semibold text-white/80">
            <li className="flex gap-2.5"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />{clinic.address}</li>
            <li>
              <a href={telLink} className="flex min-h-11 items-center gap-2.5 transition hover:text-white">
                <Phone className="h-5 w-5 shrink-0 text-secondary" />Call: {clinic.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2.5 transition hover:text-white">
                <WhatsAppIcon className="h-5 w-5 shrink-0 text-green-400" />WhatsApp: {clinic.whatsappDisplay}
              </a>
            </li>
            <li className="flex gap-2.5"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />{clinic.hoursDisplay}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex site-container flex-wrap items-center justify-between gap-2 px-4 py-5 text-xs font-semibold text-white/60 sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {clinic.fullName}, {clinic.areaShort}. All rights reserved.</p>
          <p>{data.project.demoLabel}</p>
        </div>
      </div>
    </footer>
  );
}
