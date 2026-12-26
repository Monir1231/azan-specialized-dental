import { Clock, MapPin, Users } from "lucide-react";
import data from "../data/data.json";
import OpeningHoursPill from "../components/common/OpeningHoursPill.jsx";
import { BookButton, CallButton } from "../components/common/buttons.jsx";
import { clinic, img } from "../utils/whatsapp.js";

function TrustCard({ icon: Icon, title, sub }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-borderblue bg-white px-4 py-3 shadow-card">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lightblue text-primary">
        <Icon className="h-6 w-6" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-extrabold leading-snug text-heading">
          {title}
        </span>
        <span className="block text-xs font-semibold leading-snug text-muted">
          {sub}
        </span>
      </span>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero-gradient overflow-hidden">
      <div className="mx-auto grid site-container items-center gap-6 px-4 pb-11 pt-6 sm:gap-8 sm:pb-12 sm:pt-8 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pb-16 lg:pt-14">
        {/* Big hero doctor image: full width first on mobile, half the banner on desktop */}
        <figure className="relative order-1 lg:order-2">
          {/* Big real clinic treatment-room photo in the blue arch: half the
              banner on desktop, full width first on mobile, never a small card. */}
          <div className="relative h-[380px] overflow-hidden rounded-t-[9rem] rounded-b-[2rem] shadow-soft min-[400px]:h-[440px] sm:h-[620px] sm:rounded-t-[12rem] lg:h-[690px] lg:rounded-t-[14rem] bg-lightblue">
            <img 
              src={img(data.images.hero)}
              alt="Real photo of the modern dental treatment room at Azan Specialized Dental Care, Dhaka Uddan"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>
          {/* Floating tagline card overlaps only the arch's bottom edge, below the gloves/model */}
          <figcaption className="relative z-10 mx-3 -mt-7 rounded-2xl border border-borderblue bg-white/95 px-4 py-3.5 text-center shadow-card backdrop-blur sm:mx-6 sm:w-fit sm:px-5 sm:text-left">
            <span className="mb-1 block text-[10px] font-extrabold uppercase tracking-[0.14em] text-primary">
              {clinic.heroCaptionEyebrow}
            </span>
            <span className="block font-display text-base font-extrabold text-heading">
              {clinic.heroCaptionTitle}
            </span>
            <span className="block text-sm font-semibold text-muted">
              {clinic.heroCaptionSub}
            </span>
          </figcaption>
        </figure>

        <div className="order-2 text-center lg:order-1 lg:text-left">
          <span className="inline-flex max-w-full items-center justify-center gap-2 rounded-2xl bg-lightblue px-3.5 py-2 text-center text-[12px] font-extrabold leading-relaxed text-primary sm:rounded-full sm:px-4 sm:text-[13px]">
            {clinic.heroBadge}
          </span>
          <h1 className="mt-4 text-[2.35rem] font-extrabold leading-[1.12] sm:text-5xl xl:text-6xl">
            {clinic.heroTitleA}{" "}
            <span className="text-primary">{clinic.heroTitleB}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed sm:text-lg lg:mx-0">
            {clinic.heroText}
          </p>
          <OpeningHoursPill className="mt-5 justify-center text-left lg:justify-start" />
          <div className="mt-6 grid gap-3 min-[480px]:grid-cols-2 lg:flex lg:flex-wrap">
            <BookButton className="w-full lg:w-auto" />
            <CallButton
              label={`Call ${clinic.phoneDisplay}`}
              className="w-full whitespace-nowrap lg:w-auto"
            />
          </div>
          <div className="mt-7 grid gap-3 text-left sm:grid-cols-3">
            <TrustCard
              icon={MapPin}
              title={clinic.trustCards[0].title}
              sub={clinic.trustCards[0].sub}
            />
            <TrustCard
              icon={Clock}
              title={clinic.trustCards[1].title}
              sub={clinic.trustCards[1].sub}
            />
            <TrustCard
              icon={Users}
              title={clinic.trustCards[2].title}
              sub={clinic.trustCards[2].sub}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
