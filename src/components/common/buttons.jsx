import { Link } from 'react-router';
import { CalendarCheck, Phone } from 'lucide-react';
import { handleBookClick } from '../../utils/booking.js';
import { telLink, whatsappLink } from '../../utils/whatsapp.js';
import { WhatsAppIcon } from './icons.jsx';

const base = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-extrabold leading-snug';

export function BookButton({ className = '', label = 'Book Appointment', onClick }) {
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`${base} btn-primary text-white shadow-card ${className}`}>
        <CalendarCheck className="h-5 w-5" />{label}
      </button>
    );
  }
  return (
    <Link to="/appointment" onClick={handleBookClick} className={`${base} btn-primary text-white shadow-card ${className}`}>
      <CalendarCheck className="h-5 w-5" />{label}
    </Link>
  );
}

export function WhatsAppButton({ className = '', label = 'WhatsApp Us', text }) {
  return (
    <a href={whatsappLink(text)} target="_blank" rel="noreferrer"
      className={`${base} btn-whatsapp text-white shadow-card ${className}`}>
      <WhatsAppIcon className="h-5 w-5" />{label}
    </a>
  );
}

export function CallButton({ className = '', label, light = false }) {
  return (
    <a href={telLink}
      className={`${base} ${light ? 'bg-white text-primary' : 'border-2 border-primary bg-white text-primary'} btn-outline ${className}`}>
      <Phone className="h-5 w-5" />{label}
    </a>
  );
}
