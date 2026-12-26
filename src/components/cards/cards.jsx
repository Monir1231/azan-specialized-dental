import { Link, useNavigate } from "react-router";
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  MapPin,
  Quote,
  Star,
} from "lucide-react";
import data from "../../data/data.json";
import { SERVICE_ICONS } from "../../constants/icons.js";
import { preselectBooking } from "../../utils/booking.js";
import { img } from "../../utils/whatsapp.js";

export function DemoBadge({ children = "Demo", dark = false }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide ${dark ? "bg-white/15 text-white ring-1 ring-white/25" : "bg-amber-50 text-amber-700 ring-1 ring-amber-200"}`}
    >
      {children}
    </span>
  );
}

export function ServiceCard({ service }) {
  const navigate = useNavigate();
  const Icon = SERVICE_ICONS[service.icon] || SERVICE_ICONS.sparkles;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-borderblue bg-white p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft active:-translate-y-0.5 sm:p-6">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-lightblue transition duration-500 group-hover:scale-125"
      />
      <div className="relative flex items-start justify-between gap-3">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-lightblue text-primary ring-1 ring-borderblue transition duration-300 group-hover:bg-primary group-hover:text-white group-active:bg-darkblue group-active:text-white sm:h-[4.5rem] sm:w-[4.5rem]">
          <Icon
            className="h-8 w-8 transition duration-300 group-hover:scale-110 sm:h-9 sm:w-9"
            strokeWidth={1.9}
          />
        </span>
        {service.featured && (
          <span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-extrabold text-white shadow-card">
            Featured
          </span>
        )}
      </div>
      <div className="relative flex flex-1 flex-col pt-4">
        <p className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-lightblue px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-primary">
            {service.category}
          </span>
          {service.demoConfirm && (
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-extrabold text-amber-700 ring-1 ring-amber-200">
              Demo - confirm with clinic
            </span>
          )}
        </p>
        <h3 className="mt-2 text-lg font-bold leading-snug sm:text-xl">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex min-h-11 items-center transition hover:text-primary active:text-darkblue"
          >
            {service.name}
          </Link>
        </h3>
        {service.whoFor && (
          <p className="mt-1 text-sm font-bold leading-relaxed text-heading">
            {service.whoFor}
          </p>
        )}
        <p className="mt-1.5 flex-1 text-sm leading-relaxed">
          {service.summary}
        </p>
        <p className="mt-3 text-xs font-extrabold text-primary sm:text-sm">
          {service.priceNote}
        </p>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-2 border-primary px-3 py-2.5 text-sm font-extrabold text-primary transition hover:bg-primary hover:text-white active:bg-darkblue active:text-white"
          >
            View More
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
          <button
            type="button"
            onClick={() =>
              preselectBooking(
                { service: service.name, doctor: service.doctor || null },
                navigate,
              )
            }
            className="blue-gradient btn-primary inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2.5 text-sm font-extrabold text-white transition active:scale-[0.98]"
          >
            <CalendarCheck className="h-4 w-4 shrink-0" />
            Book
          </button>
        </div>
      </div>
    </article>
  );
}

export function DoctorCard({ doctor }) {
  const navigate = useNavigate();
  const profile = doctor.profile || {};
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-borderblue bg-white shadow-card transition hover:-translate-y-1 hover:shadow-soft">
      <Link
        to={`/doctors/${doctor.slug}`}
        className="relative block overflow-hidden bg-lightblue"
        aria-label={`${doctor.name} profile`}
      >
        <img
          src={img(doctor.image)}
          alt={doctor.imageAlt || doctor.name}
          width="640"
          height="800"
          loading="eager"
          decoding="async"
          style={
            doctor.imagePosition
              ? { objectPosition: doctor.imagePosition }
              : undefined
          }
          className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-[1.03] sm:aspect-[4/3]"
        />
        {doctor.imageDemo ? (
          <span className="absolute left-3 top-3 rounded-full bg-navy/80 px-2.5 py-1 text-[11px] font-extrabold text-white">
            Demo profile image
          </span>
        ) : (
          doctor.imageCaption && (
            <span className="absolute left-3 top-3 rounded-full bg-primary/90 px-2.5 py-1 text-[11px] font-extrabold text-white">
              {doctor.imageCaption}
            </span>
          )
        )}
        <span className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy/55 to-transparent" />
        <span className="absolute bottom-3 left-3 right-3 text-xs font-extrabold text-white sm:text-sm">
          {profile.chamber || data.clinic.addressShort}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-3.5 sm:p-6">
        <h3 className="text-base font-bold leading-snug sm:text-2xl">
          {doctor.name}
        </h3>
        <p className="mt-1 text-sm font-bold leading-snug text-primary sm:text-base">
          {doctor.role}
        </p>
        {profile.specialtyFocus?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {profile.specialtyFocus.slice(0, 3).map((chip) => (
              <span
                key={chip}
                className="rounded-full bg-lightblue px-2.5 py-1 text-[11px] font-extrabold leading-tight text-primary sm:text-xs"
              >
                {chip}
              </span>
            ))}
          </div>
        )}
        <p className="mt-3 flex items-start gap-1.5 text-[11px] font-bold leading-relaxed text-heading sm:text-sm">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          {profile.consultationDays || data.openingHours.display}
        </p>
        <p className="mt-1.5 hidden items-start gap-1.5 text-sm font-semibold text-muted sm:flex">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          {data.clinic.address}
        </p>
        <div className="mt-auto grid gap-2 pt-4 sm:grid-cols-2">
          <Link
            to={`/doctors/${doctor.slug}`}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-2 border-primary px-2 py-2.5 text-xs font-extrabold text-primary transition hover:bg-lightblue sm:text-sm"
          >
            View Details
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() =>
              preselectBooking(
                doctor.bookable
                  ? { doctor: doctor.name, service: doctor.service || null }
                  : { doctor: null, service: null },
                navigate,
              )
            }
            className="blue-gradient inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2 py-2.5 text-xs font-extrabold text-white transition sm:text-sm"
          >
            <CalendarCheck className="h-4 w-4" />
            Book
          </button>
        </div>
      </div>
    </article>
  );
}

export function ReviewCard({ review }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-borderblue bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
      <div className="flex items-center justify-between gap-3">
        <Quote className="h-8 w-8 text-primary" />
        <DemoBadge>Demo review</DemoBadge>
      </div>
      <p
        className="mt-3 flex gap-0.5 text-amber-500"
        aria-label={`${review.stars || 5} star demo rating`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-5 w-5 ${i < (review.stars || 5) ? "fill-current" : "opacity-30"}`}
          />
        ))}
      </p>
      <p className="mt-3 flex-1 leading-relaxed">“{review.text}”</p>
      <p className="mt-4 font-extrabold text-heading">{review.name}</p>
      <p className="text-sm font-semibold text-muted">
        {review.service
          ? `Demo patient story · ${review.service}`
          : `Patient review · ${review.when}`}
      </p>
    </article>
  );
}

export function BlogCard({ article }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-borderblue bg-white shadow-card transition hover:-translate-y-1 hover:shadow-soft">
      <Link
        to={`/blog/${article.slug}`}
        className="block overflow-hidden"
        aria-label={article.title}
      >
        <img
          src={img(article.image)}
          alt={article.imageAlt || article.title}
          width="800"
          height="600"
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover object-[center_32%] transition duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-secondary">
          {article.category}
          <span className="normal-case tracking-normal text-muted">
            · {article.readTime}
          </span>
          {article.imageDemo && (
            <span className="rounded-full bg-lightblue px-2 py-0.5 normal-case tracking-normal text-primary">
              Demo image
            </span>
          )}
        </p>
        <h3 className="mt-2 text-lg font-bold leading-snug">
          <Link
            to={`/blog/${article.slug}`}
            className="inline-flex min-h-11 items-center transition hover:text-primary active:text-darkblue"
          >
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed">{article.excerpt}</p>
        <p className="mt-3 text-xs font-bold text-muted">
          By {article.author} · Demo article
        </p>
        <Link
          to={`/blog/${article.slug}`}
          className="mt-4 inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-lightblue px-4 py-2.5 text-sm font-extrabold text-primary transition hover:bg-primary hover:text-white"
        >
          Read More
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export function WhyChooseCard({ item }) {
  const navigate = useNavigate();
  const Icon = SERVICE_ICONS[item.icon] || SERVICE_ICONS.sparkles;
  const book = data.services.find((s) => s.name === item.bookService);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-borderblue bg-white shadow-card transition hover:-translate-y-1 hover:shadow-soft">
      <div className="relative overflow-hidden">
        <img
          src={img(item.image)}
          alt={item.imageAlt || item.title}
          width="800"
          height="500"
          loading="lazy"
          decoding="async"
          style={
            item.imagePosition
              ? { objectPosition: item.imagePosition }
              : undefined
          }
          className={`aspect-[16/10] w-full transition duration-500 group-hover:scale-105 ${item.imageFit === "contain" ? "bg-navy object-contain" : "object-cover object-[center_35%]"}`}
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-extrabold text-white ${item.imageDemo ? "bg-navy/80" : "bg-primary/90"}`}
        >
          {item.imageCaption || (item.imageDemo ? "Demo image" : "Real photo")}
        </span>
        <span className="blue-gradient absolute -bottom-1 right-4 flex h-12 w-12 translate-y-1/2 items-center justify-center rounded-2xl text-white shadow-card ring-4 ring-white">
          <Icon className="h-6 w-6" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 pt-8 sm:p-6 sm:pt-9">
        <h3 className="text-lg font-bold leading-snug sm:text-xl">
          {item.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed">{item.text}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.services.map((name) => {
            const svc = data.services.find((s) => s.name === name);
            return svc ? (
              <Link
                key={name}
                to={`/services/${svc.slug}`}
                className="inline-flex min-h-11 items-center rounded-full bg-lightblue px-3 py-1.5 text-xs font-extrabold text-primary transition hover:bg-primary hover:text-white"
              >
                {name}
              </Link>
            ) : null;
          })}
        </div>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
          {book && (
            <Link
              to={`/services/${book.slug}`}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border-2 border-primary px-3 py-2.5 text-xs font-extrabold text-primary transition hover:bg-lightblue sm:text-sm"
            >
              Details
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
          <button
            type="button"
            onClick={() =>
              preselectBooking({ service: item.bookService }, navigate)
            }
            className="blue-gradient inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-xs font-extrabold text-white transition sm:text-sm"
          >
            <CalendarCheck className="h-4 w-4" />
            Book
          </button>
        </div>
      </div>
    </article>
  );
}
