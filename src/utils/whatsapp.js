import data from '../data/data.json';

export const clinic = data.clinic;
export const img = (p) => `${import.meta.env.BASE_URL}${p}`;
export const whatsappLink = (text = `Hello ${clinic.fullName}, I would like to request an appointment.`) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;
export const telLink = `tel:${clinic.phoneTel}`;
