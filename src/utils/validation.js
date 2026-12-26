export const rules = {
  name: { required: 'Please enter patient name', minLength: { value: 3, message: 'Name is too short' } },
  phone: {
    required: 'Please enter phone number',
    validate: (v) => /^(\+?880|0)1[3-9]\d{8}$/.test(String(v).replace(/[\s-]/g, '')) || 'Enter a valid Bangladeshi mobile number',
  },
  service: { required: 'Please select a service' },
  doctor: { required: 'Please select a doctor' },
  date: { required: 'Please select a date', validate: (v) => v >= todayISO() || 'Please choose today or a future date' },
  time: { required: 'Please select a time' },
};

// The clinic is open every day, so no weekday is blocked. Kept as a helper
// so a closed day can be re-enabled from one place if hours change.
export const isClosedDay = () => false;

export const todayISO = () => {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

