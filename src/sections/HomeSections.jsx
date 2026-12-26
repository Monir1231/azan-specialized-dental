import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import servecImage from '../../../client/public/images/servecImage.png'
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Eye,
  HeartHandshake,
  MapPin,
  Navigation,
  Phone,
  Target,
  X,
} from "lucide-react";
import data from "../data/data.json";
import blogData from "../data/blog-data.json";
import { SERVICE_ICONS } from "../constants/icons.js";
import {
  BlogCard,
  DoctorCard,
  ReviewCard,
  ServiceCard,
  WhyChooseCard,
} from "../components/cards/cards.jsx";
import Reveal from "../components/common/Reveal.jsx";
import SectionHeading, {
  Eyebrow,
} from "../components/common/SectionHeading.jsx";
import { FacebookIcon, WhatsAppIcon } from "../components/common/icons.jsx";
import { clinic, img, telLink, whatsappLink } from "../utils/whatsapp.js";
import { handleBookClick, preselectBooking } from "../utils/booking.js";

const AppointmentForm = lazy(
  () => import("../components/forms/AppointmentForm.jsx"),
);

const wrap = "mx-auto site-container px-4 py-11 sm:px-6 sm:py-20 lg:px-8";

// Homepage (full=false): short About with a Learn More button to the About
// page - no View More expand. About page (full=true): welcome, story,
// Mission/Vision/Why cards, Commitment and CTA all visible directly.
export function AboutSection({ hideTitle = false, full = false } = {}) {
  const about = data.aboutSection;
  return (
    <section className={wrap}>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <figure>
            <div className="relative overflow-hidden rounded-[2rem] shadow-soft">
              <img
                src={img(about.images[0].src)}
                alt={about.images[0].alt}
                width="1100"
                height="1203"
                loading="lazy"
                decoding="async"
                style={
                  about.images[0].position
                    ? { objectPosition: about.images[0].position }
                    : undefined
                }
                className="aspect-[5/4] w-full object-cover object-[center_38%]"
              />
              <span
                className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-extrabold text-white ${about.images[0].demo ? "bg-navy/85" : "bg-primary/90"}`}
              >
                {about.images[0].demo
                  ? "Demo image"
                  : "Clinic photo — Facebook"}
              </span>
            </div>
            <figcaption className="mt-2 text-xs font-bold text-muted">
              {about.images[0].caption}
            </figcaption>
          </figure>
        </Reveal>
        <Reveal>
          {!hideTitle && (
            <>
              <Eyebrow>{about.eyebrow}</Eyebrow>
              <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
                {about.heading}
              </h2>
            </>
          )}
          <p className="mt-3 text-sm font-semibold leading-relaxed text-heading sm:text-base">
            {about.intro}
          </p>
          {full && (
            <>
              <p className="mt-2.5 text-sm leading-relaxed sm:text-base">
                {about.moreText}
              </p>
              {about.story.map((para) => (
                <p
                  key={para.slice(0, 24)}
                  className="mt-2.5 text-sm leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </>
          )}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {about.serviceGroups.map((group) => (
              <span
                key={group.title}
                className="rounded-full bg-lightblue px-2.5 py-1 text-[11px] font-extrabold text-primary"
              >
                {group.title}
              </span>
            ))}
          </div>
          <ul className="mt-4 grid gap-2 text-sm font-semibold text-heading">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {clinic.address}
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-primary" />
              {clinic.hoursDisplay}
            </li>
            <li>
              <a
                href={telLink}
                className="flex min-h-11 items-center gap-2.5 transition hover:text-primary"
              >
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                Call: {clinic.phoneDisplay}
              </a>
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {!full && (
              <Link
                to="/about"
                className="btn-primary inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-sm font-extrabold text-white shadow-card"
              >
                {about.learnMoreLabel}
                <ArrowRight className="h-5 w-5" />
              </Link>
            )}
            <Link
              to="/services"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-primary px-6 py-3 text-sm font-extrabold text-primary transition hover:bg-lightblue"
            >
              All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>

      {full && (
        <Reveal>
          <div>
            <div className="grid gap-5 pt-10 md:grid-cols-2 lg:grid-cols-3">
              <article className="rounded-[1.5rem] bg-softbg p-6 shadow-card">
                <div className="relative -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-[1.5rem]">
                  <img
                    src={img(about.mission.image.src)}
                    alt={about.mission.image.alt}
                    width="700"
                    height="500"
                    loading="lazy"
                    decoding="async"
                    className={`aspect-[16/10] w-full ${about.mission.image.fit === "contain" ? "bg-navy object-contain" : "object-cover"}`}
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-extrabold text-white ${about.mission.image.demo ? "bg-navy/85" : "bg-primary/90"}`}
                  >
                    {about.mission.image.demo
                      ? "Demo image"
                      : about.mission.image.caption}
                  </span>
                </div>
                <Target className="h-8 w-8 text-primary" />
                <h3 className="mt-3 text-lg font-bold">
                  {about.mission.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed">
                  {about.mission.text}
                </p>
              </article>
              <article className="rounded-[1.5rem] bg-softbg p-6 shadow-card">
                <div className="relative -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-[1.5rem]">
                  <img
                    src={img(about.vision.image.src)}
                    alt={about.vision.image.alt}
                    width="700"
                    height="500"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-extrabold text-white ${about.vision.image.demo ? "bg-navy/85" : "bg-primary/90"}`}
                  >
                    {about.vision.image.demo
                      ? "Demo image"
                      : about.vision.image.caption}
                  </span>
                </div>
                <Eye className="h-8 w-8 text-primary" />
                <h3 className="mt-3 text-lg font-bold">{about.vision.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">
                  {about.vision.text}
                </p>
              </article>
              <article className="rounded-[1.5rem] bg-softbg p-6 shadow-card md:col-span-2 lg:col-span-1">
                <div className="relative -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-[1.5rem]">
                  <img
                    src={img(about.whyImage.src)}
                    alt={about.whyImage.alt}
                    width="700"
                    height="500"
                    loading="lazy"
                    decoding="async"
                    style={
                      about.whyImage.position
                        ? { objectPosition: about.whyImage.position }
                        : undefined
                    }
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-extrabold text-white ${about.whyImage.demo ? "bg-navy/85" : "bg-primary/90"}`}
                  >
                    {about.whyImage.demo
                      ? "Demo image"
                      : about.whyImage.caption}
                  </span>
                </div>
                <BadgeCheck className="h-8 w-8 text-primary" />
                <h3 className="mt-3 text-lg font-bold">
                  {about.whyPointsTitle}
                </h3>
                <ul className="mt-2 grid gap-1.5 text-sm font-semibold text-heading">
                  {about.whyPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
            <div className="mx-auto max-w-3xl pt-8 text-center">
              <HeartHandshake className="mx-auto h-8 w-8 text-primary" />
              <h3 className="mt-2 text-lg font-bold">
                {about.commitment.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed sm:text-base">
                {about.commitment.text}
              </p>
              <p className="mt-3 font-display text-base font-extrabold text-primary sm:text-lg">
                {about.commitment.boldLine}
              </p>
            </div>
            <div
              style={{
                background: "linear-gradient(120deg, #0866d9, #55a5f5)",
              }}
              className="mt-8 rounded-[2rem] px-6 py-8 text-center shadow-soft sm:px-10"
            >
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                {about.cta.heading}
              </h3>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
                {about.cta.text}
              </p>
              <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={telLink}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-primary transition hover:bg-lightblue active:scale-[.98] sm:w-auto"
                >
                  <Phone className="h-4 w-4" />
                  {about.cta.callLabel}
                </a>
                <Link
                  to="/appointment"
                  onClick={handleBookClick}
                  className="btn-whatsapp inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-card sm:w-auto"
                >
                  {about.cta.bookLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      )}

      <p className="mx-auto mt-4 max-w-3xl text-center text-xs font-semibold leading-relaxed text-muted">
        {about.verifiedNote}
      </p>
    </section>
  );
}

export function WhyChooseSection() {
  const why = data.whyChoose;
  return (
    <section className="bg-softbg">
      <div className={wrap}>
        <SectionHeading
          eyebrow={why.eyebrow}
          title={why.heading}
          text={why.intro}
        />
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <figure>
              <img
                src={img(why.mainImage.src)}
                alt={why.mainImage.alt}
                width="1400"
                height="1050"
                loading="lazy"
                decoding="async"
                style={
                  why.mainImage.position
                    ? { objectPosition: why.mainImage.position }
                    : undefined
                }
                className="mx-auto aspect-[3/4] w-full max-w-md rounded-[2rem] object-cover shadow-soft lg:max-w-none"
              />
              <figcaption className="mt-2 text-center text-sm font-bold text-muted lg:text-left">
                {why.mainImage.caption}
              </figcaption>
            </figure>
          </Reveal>
          <div className="grid gap-4">
            {why.strip.map((item) => {
              const Icon = SERVICE_ICONS[item.icon] || SERVICE_ICONS.sparkles;
              return (
                <Reveal key={item.title}>
                  <article className="flex items-start gap-4 rounded-3xl border border-borderblue bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-soft sm:p-6">
                    <span className="blue-gradient flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block font-display text-lg font-bold leading-snug text-heading">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed">
                        {item.text}
                      </span>
                    </span>
                  </article>
                </Reveal>
              );
            })}
            <Reveal>
              <div className="rounded-3xl bg-navy p-5 shadow-soft sm:p-6">
                <p className="font-display text-lg font-extrabold !text-white">
                  Not sure which treatment you need?
                </p>
                <p className="mt-1 text-sm leading-relaxed text-white/75">
                  Book a consultation and the doctor will examine your teeth and
                  explain the right option clearly.
                </p>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-extrabold text-white shadow-card transition"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  WhatsApp {clinic.whatsappDisplay}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {(why.highlights || []).map((item) => {
            const Icon = SERVICE_ICONS[item.icon] || SERVICE_ICONS.sparkles;
            return (
              <Reveal key={item.title} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-borderblue bg-white shadow-card transition hover:-translate-y-1 hover:shadow-soft">
                  <div className="relative overflow-hidden">
                    <img
                      src={img(item.image)}
                      alt={item.imageAlt || item.title}
                      width="1000"
                      height="625"
                      loading="lazy"
                      decoding="async"
                      style={
                        item.imagePosition
                          ? { objectPosition: item.imagePosition }
                          : undefined
                      }
                      className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-primary/90 px-2.5 py-1 text-[11px] font-extrabold text-white">
                      {item.imageCaption}
                    </span>
                    <span className="blue-gradient absolute -bottom-1 right-4 flex h-12 w-12 translate-y-1/2 items-center justify-center rounded-2xl text-white shadow-card ring-4 ring-white">
                      <Icon className="h-6 w-6" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 pt-8 sm:p-6 sm:pt-9">
                    <h3 className="text-xl font-bold leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed">
                      {item.text}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.points.map((point) => (
                        <span
                          key={point}
                          className="rounded-full bg-lightblue px-3 py-1.5 text-xs font-extrabold text-primary"
                        >
                          {point}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {why.cards.map((item) => (
            <Reveal key={item.title} className="h-full">
              <WhyChooseCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function usePreviewCount(mobile, desktop) {
  const [count, setCount] = useState(mobile);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setCount(mq.matches ? desktop : mobile);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [mobile, desktop]);
  return count;
}

export function MaxillofacialFeature() {
  const navigate = useNavigate();
  const service = data.services.find((s) => s.featured) || data.services[0];
  const doctor = data.doctors.find((d) => d.slug === service.doctorSlug);
  const Icon = SERVICE_ICONS[service.icon] || SERVICE_ICONS.sparkles;
  return (
    <Reveal>
      <article className="group overflow-hidden rounded-[2rem] border border-borderblue bg-blue-100 shadow-soft transition duration-300 hover:shadow-soft lg:grid lg:grid-cols-[0.85fr_1.15fr]">
        <div className=" relative flex min-h-56 flex-col items-center justify-center overflow-hidden px-6 py-10 text-center  sm:min-h-64 lg:min-h-full">
          
        <img src={servecImage} alt="sercic" className=" w-full h-full rounded-2xl shadow-md"/>
          
         
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-secondary">
            {service.category}
          </p>
          <h3 className="mt-2 text-2xl font-extrabold leading-tight text-heading sm:text-3xl">
            {service.name}
          </h3>
          <p className="mt-3 leading-relaxed">{service.summary}</p>
          {service.subServices?.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {service.subServices.map((sub) => (
                <li
                  key={sub.name}
                  className="rounded-full bg-lightblue px-3 py-1.5 text-xs font-extrabold leading-tight text-primary"
                >
                  {sub.name}
                </li>
              ))}
            </ul>
          )}
          {doctor && (
            <p className="mt-4 text-sm font-bold leading-relaxed text-heading">
              By{" "}
              <Link
                to={`/doctors/${doctor.slug}`}
                className="inline-flex min-h-11 items-center font-extrabold text-primary underline decoration-2 underline-offset-4 transition hover:text-darkblue"
              >
                {doctor.name}
              </Link>{" "}
              - {doctor.role} (per clinic post).
            </p>
          )}
          <p className="mt-1 text-sm font-extrabold text-primary">
            {service.priceNote}
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <Link
              to={`/services/${service.slug}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-primary px-5 py-3 text-sm font-extrabold text-primary transition hover:bg-primary hover:text-white active:bg-darkblue active:text-white"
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
              className="blue-gradient btn-primary inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-extrabold text-white transition active:scale-[0.98]"
            >
              <CalendarCheck className="h-5 w-5 shrink-0" />
              Book
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ServicesPreview() {
  const initial = usePreviewCount(4, 8);
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? data.services : data.services.slice(0, initial);
  return (
    <section className="bg-sectionbg">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Our Services"
          title="Complete dental treatment, clearly organised"
          text="Four clear categories: Oral & Maxillofacial Surgery, General Dentistry, Cosmetic & Smile, and Orthodontics & Kids. Each card says who it is for - tap View More to learn, or Book and the service is selected in the form. Price on consultation."
        />
        <div className="mt-10">
          <MaxillofacialFeature />
        </div>
        <div className="mt-8 grid gap-4 min-[520px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {shown.map((s) => (
            <Reveal key={s.name} className="h-full">
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-primary shadow-card transition hover:bg-primary hover:text-white active:bg-darkblue"
          >
            {expanded
              ? "View Less"
              : `View More Services (${data.services.length - initial} more)`}
            <ChevronDown
              className={`h-5 w-5 transition ${expanded ? "rotate-180" : ""}`}
            />
          </button>
          <Link
            to="/services"
            className="blue-gradient inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-card transition"
          >
            All Services
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function DoctorsSection() {
  return (
    <section className="bg-softbg">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Meet Our Doctors"
          title={`Doctors at ${clinic.fullName}`}
          text="Meet our Chief Consultant: role, specialty focus, chamber and consultation days on the card. Real clinic photo from Facebook."
        />
        <div className="mx-auto mt-10 grid max-w-xl gap-6">
          {data.doctors.map((d) => (
            <Reveal key={d.slug} className="h-full">
              <DoctorCard doctor={d} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GalleryPreview() {
  const shown = data.gallery.slice(0, 8);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const touchX = useRef(null);
  const selected = selectedIndex === null ? null : shown[selectedIndex];
  const move = (dir) =>
    setSelectedIndex((i) =>
      i === null ? i : (i + dir + shown.length) % shown.length,
    );

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <section className={wrap}>
      <SectionHeading
        eyebrow="Clinic Gallery"
        title="Inside Our Clinic"
        text="Real clinic photos from Google Maps and Facebook first, with source captions - remaining demo images are labelled. Tap any photo to view it larger."
      />
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {shown.map((g, i) => (
          <Reveal key={g.src} className="h-full">
            <button
              type="button"
              onClick={() => setSelectedIndex(i)}
              className="group block h-full w-full overflow-hidden rounded-3xl bg-white text-left shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:translate-y-0"
              aria-label={`View larger: ${g.caption}`}
            >
              <span className="relative block overflow-hidden">
                <img
                  src={img(g.src)}
                  alt={g.alt || g.caption}
                  width="1024"
                  height="768"
                  loading="lazy"
                  decoding="async"
                  style={
                    g.position ? { objectPosition: g.position } : undefined
                  }
                  className={`aspect-[4/3] w-full transition duration-500 group-hover:scale-105 ${g.fit === "contain" ? "bg-navy object-contain" : "object-cover"}`}
                />
                <span
                  className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[11px] font-extrabold text-white ${g.demo ? "bg-navy/80" : "bg-primary/90"}`}
                >
                  {g.source}
                </span>
                <span className="absolute bottom-2.5 right-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-extrabold text-primary">
                  {g.category}
                </span>
              </span>
              <span className="block px-3.5 py-3 text-xs font-bold leading-snug text-heading sm:text-sm">
                {g.caption}
              </span>
            </button>
          </Reveal>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link
          to="/gallery"
          className="blue-gradient inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-card transition"
        >
          View Full Gallery ({data.gallery.length} photos)
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/92 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selected.caption}
          onClick={() => setSelectedIndex(null)}
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <figure
            className="max-h-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={img(selected.src)}
              alt={selected.alt || selected.caption}
              className="max-h-[78dvh] w-full rounded-3xl object-contain"
            />
            <figcaption className="mt-3 text-center font-bold leading-relaxed text-white">
              {selected.caption}
              <span className="mt-1 block text-sm font-semibold text-white/70">
                {selected.category} · Source: {selected.source} ·{" "}
                {selectedIndex + 1} / {shown.length}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              move(-1);
            }}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-heading shadow-card transition hover:bg-lightblue active:bg-lightblue sm:left-5"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              move(1);
            }}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-heading shadow-card transition hover:bg-lightblue active:bg-lightblue sm:right-5"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close photo"
            className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-heading shadow-card transition hover:bg-lightblue active:bg-lightblue"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}

export function SmileResultsSection() {
  const navigate = useNavigate();
  const r = data.results;
  return (
    <section className={wrap}>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <figure>
            <img
              src={img(r.image)}
              alt={r.imageAlt}
              width="1100"
              height="1374"
              loading="lazy"
              decoding="async"
              className="mx-auto aspect-[4/5] w-full max-w-lg rounded-[2rem] object-cover shadow-soft lg:max-w-none"
            />
            <figcaption className="mt-2 text-center text-sm font-bold text-muted lg:text-left">
              {r.caption}
            </figcaption>
          </figure>
        </Reveal>
        <Reveal>
          <Eyebrow>{r.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
            {r.title}
          </h2>
          <p className="mt-4 leading-relaxed">{r.text}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-3xl border border-borderblue bg-softbg p-5 text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-secondary">
                {r.beforeTitle}
              </p>
              <p className="mt-2 text-sm font-semibold leading-relaxed">
                {r.beforeText}
              </p>
            </div>
            <div className="rounded-3xl border border-borderblue bg-lightblue p-5 text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-secondary">
                {r.afterTitle}
              </p>
              <p className="mt-2 text-sm font-semibold leading-relaxed">
                {r.afterText}
              </p>
            </div>
          </div>
          <p className="mt-5 text-sm font-semibold leading-relaxed text-muted">
            {r.note}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => preselectBooking({ service: r.service }, navigate)}
              className="blue-gradient inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-card transition"
            >
              {r.bookLabel}
              <ArrowRight className="h-5 w-5" />
            </button>
            <Link
              to="/results"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-primary px-6 py-3 text-sm font-extrabold text-primary transition hover:bg-lightblue"
            >
              See Smile Results
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section className="bg-sectionbg">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Patient Reviews"
          title="Recommended by our community"
          text={data.reviews.note}
        />
        <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
          {data.reviews.communityItems.map((item) => (
            <article
              key={item.source}
              className="rounded-3xl border border-borderblue bg-white p-6 shadow-card"
            >
              <p className="leading-relaxed">“{item.text}”</p>
              <p className="mt-4 text-sm font-extrabold text-primary">
                {item.source}
              </p>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-5 grid max-w-5xl gap-5 sm:grid-cols-2">
          {data.reviews.commentItems.map((item) => (
            <article
              key={item.source}
              className="rounded-3xl border border-borderblue bg-white p-6 shadow-card"
            >
              <p className="text-lg font-bold leading-relaxed text-heading">
                “{item.text}”
              </p>
              <p className="mt-3 text-sm font-extrabold text-primary">
                {item.source}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a
            href={data.social.facebook[0].url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1877f2] px-6 py-3 text-sm font-extrabold text-white shadow-card transition"
          >
            <FacebookIcon className="h-5 w-5" />
            Follow Us on Facebook · {data.reviews.facebookFollowers} followers
          </a>
        </div>
        <h3 className="mt-12 text-center text-2xl font-bold">
          Demo patient stories
        </h3>
        <p className="mx-auto mt-2 max-w-2xl text-center text-sm font-semibold text-muted">
          These three stories are demo reviews for design only - not real
          patient reviews. Community recommendations are shown above.
        </p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.reviews.demoItems.map((r) => (
            <Reveal key={r.name} className="h-full">
              <ReviewCard review={r} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogSection() {
  return (
    <section className={wrap}>
      <SectionHeading
        eyebrow="Dental Blog"
        title="Latest dental articles"
        text="Helpful general information about root canal, implants, braces and daily dental care. Demo articles - the clinic will replace them with its own content."
      />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {blogData.articles.slice(0, 3).map((a) => (
          <Reveal key={a.slug} className="h-full">
            <BlogCard article={a} />
          </Reveal>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link
          to="/blog"
          className="blue-gradient inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-card transition"
        >
          View All Articles
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}

export function FaqSection({ limit }) {
  const items = limit ? data.faq.slice(0, limit) : data.faq;
  return (
    <section className={wrap}>
      <SectionHeading
        eyebrow="FAQ"
        title="Frequently asked questions"
        text="Quick answers about location, hours, booking and doctors."
      />
      <div className="mx-auto mt-10 grid max-w-3xl gap-3">
        {items.map((item) => (
          <details
            key={item.q}
            className="group rounded-3xl border border-borderblue bg-white px-5 py-4 shadow-card sm:px-6"
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-display text-base font-bold text-heading [&::-webkit-details-marker]:hidden">
              {item.q}
              <ChevronDown className="h-5 w-5 shrink-0 text-primary transition group-open:rotate-180" />
            </summary>
            <p className="mt-2 leading-relaxed">{item.a}</p>
          </details>
        ))}
      </div>
      {limit && (
        <div className="mt-8 text-center">
          <Link
            to="/faq"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-primary px-6 py-3 text-sm font-extrabold text-primary transition hover:bg-lightblue"
          >
            All Questions
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      )}
    </section>
  );
}

export function AppointmentSection() {
  return (
    <section id="appointment" className="scroll-mt-20 bg-sectionbg">
      <div className={wrap}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:items-start">
          <div>
            <Eyebrow>Book Appointment</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Request your appointment on WhatsApp
            </h2>
            <p className="mt-3 leading-relaxed">
              Fill in the form and we will prepare a ready WhatsApp message for
              the clinic. Just press send - the clinic will confirm your serial.
            </p>
            <div className="mt-7 grid gap-3">
              <h3 className="text-xl font-bold">How booking works</h3>
              {data.bookingSteps.map((step) => (
                <article
                  key={step.step}
                  className="flex gap-4 rounded-3xl border border-borderblue bg-white p-4 shadow-card sm:p-5"
                >
                  <span className="blue-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-extrabold text-white">
                    {step.step}
                  </span>
                  <span>
                    <span className="block font-display font-bold text-heading">
                      {step.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed">
                      {step.text}
                    </span>
                  </span>
                </article>
              ))}
              <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm font-bold leading-relaxed text-amber-800">
                We are open every day, 9:00 AM to 10:00 PM. Choose your
                preferred date and time - the clinic will confirm your serial.
              </p>
            </div>
            <ul className="mt-4 grid gap-2 text-sm font-semibold text-heading">
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                {clinic.hoursDisplay}
              </li>
              <li>
                <a
                  href={telLink}
                  className="flex min-h-11 items-center gap-2.5 transition hover:text-primary"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  Call: {clinic.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-11 items-center gap-2.5 transition hover:text-primary"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0 text-whatsapp" />
                  WhatsApp: {clinic.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {clinic.address}
              </li>
            </ul>
          </div>
          <Suspense
            fallback={
              <div className="rounded-3xl bg-white p-10 text-center font-bold text-heading shadow-card">
                Loading booking form…
              </div>
            }
          >
            <AppointmentForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

export function MapSection() {
  return (
    <section className={wrap}>
      <SectionHeading
        eyebrow="Find Us"
        title={clinic.mapTitle}
        text={`${clinic.address}. Tap Get Directions and Google Maps will guide you to the clinic.`}
      />
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <figure className="flex flex-col overflow-hidden rounded-[2rem] bg-navy shadow-soft">
          <img
            src={img(data.images.clinicInterior)}
            alt="Real photo of the illuminated Azan Specialized Dental Care signboard at night, Dhaka Uddan"
            width="1500"
            height="379"
            loading="lazy"
            decoding="async"
            className="min-h-0 w-full flex-1 object-contain py-6 sm:py-10"
          />
          <figcaption className="bg-navy px-5 py-3 text-sm font-extrabold text-white">
            {clinic.mapCaption} · {clinic.landmark}
          </figcaption>
        </figure>
        <div className="overflow-hidden rounded-[2rem] border border-borderblue shadow-soft">
          <iframe
            title={`Map - ${clinic.fullName}, ${clinic.areaShort}`}
            src={data.googleMap.embedUrl}
            className="h-[340px] w-full sm:h-[420px] lg:h-full lg:min-h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a
          href={data.googleMap.directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="blue-gradient inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-card transition"
        >
          <Navigation className="h-5 w-5" />
          Get Directions
        </a>
        <a
          href={data.googleMap.searchUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-primary px-6 py-3 text-sm font-extrabold text-primary transition hover:bg-lightblue"
        >
          Open in Google Maps
          <ExternalLink className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}

export function SocialSection() {
  const facebook = data.social.facebook[0];
  const embedUrl = `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(facebook.url)}&tabs=timeline&width=500&height=650&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`;
  return (
    <section className="bg-softbg">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Social Media"
          title={`Follow ${clinic.shortName} on Facebook`}
          text="Clinic updates, treatment reels and appointment information - directly from the official Facebook profile."
        />
        <div className="mx-auto mt-10 grid max-w-5xl items-center gap-6 lg:grid-cols-[1fr_500px]">
          <Reveal>
            <article className="overflow-hidden rounded-[2rem] border border-borderblue bg-white shadow-card">
              <figure className="relative">
                <img
                  src={img(facebook.image)}
                  alt={facebook.imageAlt}
                  width="1500"
                  height="379"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[21/9] w-full bg-navy object-contain"
                />
                <span className="absolute left-3 top-3 rounded-full bg-primary/90 px-2.5 py-1 text-[11px] font-extrabold text-white">
                  {facebook.imageCaption}
                </span>
              </figure>
              <div className="p-6 sm:p-8">
                <span className="flex items-center gap-3">
                  <img
                    src={img(facebook.logo)}
                    alt={`${clinic.fullName} logo`}
                    width="112"
                    height="112"
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 rounded-full bg-white object-cover shadow-card ring-2 ring-borderblue"
                  />
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1877f2] text-white shadow-card">
                    <FacebookIcon className="h-7 w-7" />
                  </span>
                </span>
                <h3 className="mt-5 text-2xl font-bold">{facebook.name}</h3>
                <p className="mt-1 break-all text-sm font-extrabold text-primary">
                  {facebook.handle}
                </p>
                <p className="mt-4 font-display text-3xl font-extrabold text-heading">
                  {facebook.followersDisplay}
                </p>
                <p className="mt-1 text-sm font-bold text-muted">
                  {facebook.sub}
                </p>
                <p className="mt-4 leading-relaxed">
                  Follow the page for clinic updates and message the clinic on
                  Facebook for appointment information.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={facebook.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1877f2] px-6 py-3 text-sm font-extrabold text-white shadow-card transition"
                  >
                    <FacebookIcon className="h-5 w-5" />
                    Follow on Facebook
                  </a>
                  <a
                    href={facebook.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[#1877f2] px-6 py-3 text-sm font-extrabold text-[#1877f2] transition hover:bg-lightblue"
                  >
                    Message on Facebook
                  </a>
                </div>
                <p className="mt-5 text-sm font-semibold leading-relaxed text-muted">
                  If the Facebook feed does not load here, use the Follow or
                  Message button above to open the official page.
                </p>
              </div>
            </article>
          </Reveal>
          <Reveal>
            <div className="mx-auto w-full max-w-[500px] overflow-hidden rounded-[2rem] border border-borderblue bg-white shadow-soft">
              <iframe
                title={`${clinic.fullName} Facebook profile`}
                src={embedUrl}
                width="500"
                height="650"
                loading="lazy"
                className="block h-[520px] w-full sm:h-[650px] max-w-full border-0"
                style={{ overflow: "hidden" }}
                scrolling="no"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
              <p className="border-t border-borderblue px-5 py-4 text-center text-sm font-bold text-muted">
                Feed not showing?{" "}
                <a
                  href={facebook.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center font-extrabold text-[#1877f2] underline transition hover:text-[#0f5fc4] active:text-[#0b4a99]"
                >
                  Open Facebook Profile
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
