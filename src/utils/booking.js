// Every Book / Book Appointment button lands on the appointment FORM itself,
// not just the top of the appointment page. If the form is already on the
// current page we scroll straight to it; otherwise we flag the intent and
// the form scrolls itself into view once the appointment page renders.
export const APPOINTMENT_FORM_ID = 'appointment-form';
const SCROLL_FLAG = 'azan-scroll-to-form';

export function scrollToAppointmentForm(behavior = 'smooth') {
  const el = document.getElementById(APPOINTMENT_FORM_ID);
  if (!el) return false;
  el.scrollIntoView({ behavior, block: 'start' });
  return true;
}

// onClick handler for plain <Link to="/appointment"> book buttons
// (navbar, footer, sticky mobile bar, BookButton).
export function handleBookClick(event) {
  if (scrollToAppointmentForm()) {
    event.preventDefault();
    return;
  }
  sessionStorage.setItem(SCROLL_FLAG, '1');
}

// Called by the form on mount: if a book button sent us here from another
// page, bring the form into view (instant, so it is simply there).
export function consumeScrollToForm() {
  if (!sessionStorage.getItem(SCROLL_FLAG)) return;
  sessionStorage.removeItem(SCROLL_FLAG);
  const timers = [60, 400].map((ms) =>
    setTimeout(() => scrollToAppointmentForm('instant'), ms));
  return () => timers.forEach(clearTimeout);
}

// Preselect a service/doctor in the booking form from any card button.
// If the form is on the current page, scroll to it; otherwise go to the
// appointment page, where the form picks the values up from sessionStorage
// and scrolls itself into view.
export function preselectBooking({ service, doctor } = {}, navigate) {
  if (service) sessionStorage.setItem('azan-service', service);
  if (service === null) sessionStorage.removeItem('azan-service');
  if (doctor) sessionStorage.setItem('azan-doctor', doctor);
  if (doctor === null) sessionStorage.removeItem('azan-doctor');
  if (doctor === null) sessionStorage.setItem('azan-general-booking', '1');
  else if (doctor) sessionStorage.removeItem('azan-general-booking');
  window.dispatchEvent(new CustomEvent('azan-preselect'));
  if (scrollToAppointmentForm()) return true;
  sessionStorage.setItem(SCROLL_FLAG, '1');
  if (navigate) navigate('/appointment');
  return false;
}
