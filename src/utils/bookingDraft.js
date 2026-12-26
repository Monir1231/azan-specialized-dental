// Safe booking draft: only name, phone and selected service are kept on this
// device for 7 days. Never store message/medical details, date, time,
// passwords, tokens or payment information here.
const KEY = 'azan-booking-draft';
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

export function loadBookingDraft() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const draft = JSON.parse(raw);
    const valid = draft && typeof draft === 'object'
      && typeof draft.savedAt === 'number'
      && Date.now() - draft.savedAt <= MAX_AGE_MS
      && Date.now() - draft.savedAt >= 0
      && Object.keys(draft).every((k) => ['name', 'phone', 'service', 'savedAt'].includes(k))
      && ['name', 'phone', 'service'].every((k) => draft[k] === undefined || typeof draft[k] === 'string');
    if (!valid) {
      window.localStorage.removeItem(KEY);
      return null;
    }
    return { name: draft.name || '', phone: draft.phone || '', service: draft.service || '' };
  } catch {
    return null;
  }
}

export function saveBookingDraft({ name = '', phone = '', service = '' } = {}) {
  try {
    if (!name && !phone && !service) {
      window.localStorage.removeItem(KEY);
      return;
    }
    window.localStorage.setItem(KEY, JSON.stringify({ name, phone, service, savedAt: Date.now() }));
  } catch {
    // Private mode / quota / storage disabled: booking still works.
  }
}

export function clearBookingDraft() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // Ignore storage errors.
  }
}
