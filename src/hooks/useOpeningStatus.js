import { useEffect, useState } from 'react';
import { getOpeningStatus } from '../utils/openingHours.js';

// Live open/closed status, refreshed every minute.
export function useOpeningStatus(cfg) {
  const [status, setStatus] = useState(() => getOpeningStatus(new Date(), cfg));
  useEffect(() => {
    const update = () => setStatus(getOpeningStatus(new Date(), cfg));
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
    // cfg comes from static data.json and never changes at runtime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return status;
}
