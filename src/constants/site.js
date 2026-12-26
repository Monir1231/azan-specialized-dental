// All routes (mobile menu + footer). FAQ stays out of the desktop navbar,
// following the previous clinic project pattern.
export const NAV_LINKS = [
  ['Home', '/'], ['About', '/about'], ['Services', '/services'],
  ['Doctors', '/doctors'], ['Gallery', '/gallery'], ['Reviews', '/reviews'], ['Results', '/results'],
  ['Blog', '/blog'], ['FAQ', '/faq'], ['Contact', '/contact'],
];
// Desktop navbar: Blog included; Reviews/Results/FAQ stay in footer + mobile
// menu so the header never overflows at large widths.
export const DESKTOP_NAV_LINKS = [
  ['Home', '/'], ['About', '/about'], ['Services', '/services'],
  ['Doctors', '/doctors'], ['Gallery', '/gallery'], ['Blog', '/blog'], ['Contact', '/contact'],
];
// Appointment time slots within clinic hours (see data.json openingHours).
export const TIME_SLOTS = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'];
