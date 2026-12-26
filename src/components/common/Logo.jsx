import data from '../../data/data.json';
import { img } from '../../utils/whatsapp.js';

// Real clinic logo (Facebook profile logo, data.json images.logo), round crop,
// wordmark from data.json beside it.
export function LogoMark({ className = 'h-12 w-12', dark = false }) {
  return (
    <img src={img(data.images.logo)} alt={`${data.clinic.fullName} logo`} width="96" height="96"
      decoding="async"
      className={`${className} rounded-full bg-white object-cover shadow-card ring-2 ${dark ? 'ring-white/40' : 'ring-borderblue'}`} />
  );
}

export default function Logo({ dark = false, subline = '' }) {
  return (
    <span className="flex min-w-0 items-center gap-2 sm:gap-2.5">
      <LogoMark dark={dark} className="h-10 w-10 shrink-0 sm:h-12 sm:w-12" />
      <span className="min-w-0 leading-tight">
        <span className={`block whitespace-nowrap font-display text-[15px] tracking-[0.01em] sm:text-lg sm:tracking-wide font-extrabold tracking-wide xl:text-xl ${dark ? '!text-white' : 'text-heading'}`}>
          {data.clinic.logoText} <span className={dark ? 'text-[#38b6f0]' : 'text-primary'}>{data.clinic.logoAccent}</span>
        </span>
        {subline && <span className={`block max-w-[196px] text-[9.5px] font-bold leading-[1.25] tracking-[0.01em] min-[400px]:max-w-[240px] sm:max-w-[270px] sm:text-[11px] lg:max-w-[250px] xl:max-w-[330px] ${dark ? 'text-white/70' : 'text-muted'}`}>{subline}</span>}
      </span>
    </span>
  );
}
