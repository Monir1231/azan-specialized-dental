// Live opening status, computed in the clinic timezone (Asia/Dhaka) from the
// openingHours config in src/data/data.json. Supports a single daily session
// with no closed day, and a closed day if configured.
export function getOpeningStatus(now = new Date(), cfg) {
  const { timeZone, sessions, closedDay } = cfg;
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone, weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type) => parts.find((p) => p.type === type)?.value;
  const day = get('weekday');
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const fmt = (h) => `${h > 12 ? h - 12 : h === 0 ? 12 : h}:00 ${h >= 12 ? 'PM' : 'AM'}`;
  const [open, close] = sessions[0];
  if (closedDay && day === closedDay) return { isOpen: false, text: `Closed Today · Opens ${fmt(open)} tomorrow` };
  if (minutes < open * 60) return { isOpen: false, text: `Closed · Opens ${fmt(open)} today` };
  if (minutes < close * 60) return { isOpen: true, text: `Open Now · Closes ${fmt(close)}` };
  return { isOpen: false, text: `Closed · Opens ${fmt(open)} tomorrow` };
}
