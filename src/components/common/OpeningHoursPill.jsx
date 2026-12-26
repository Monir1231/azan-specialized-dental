import data from '../../data/data.json';
import { useOpeningStatus } from '../../hooks/useOpeningStatus.js';

// Live Dhaka-time opening pill: status dot + open/closed + next change,
// with the full weekly hours line always visible.
export default function OpeningHoursPill({ className = '' }) {
  const status = useOpeningStatus(data.openingHours);
  return (
    <div className={`inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-borderblue bg-white px-4 py-2.5 shadow-card ${className}`}>
      <span className="inline-flex items-center gap-2 text-sm font-extrabold text-heading">
        <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${status.isOpen ? 'bg-green-500' : 'bg-red-500'}`} />
        {status.text}
      </span>
      <span className="text-xs font-semibold text-muted">{data.openingHours.display}</span>
    </div>
  );
}
