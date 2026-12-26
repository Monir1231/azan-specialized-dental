import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, Award, CalendarCheck, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Clock, GraduationCap, MapPin, Phone, Search, X } from 'lucide-react';
import data from '../data/data.json';
import blogData from '../data/blog-data.json';
import { usePageMeta } from '../utils/seo.js';
import { BlogCard, DemoBadge, DoctorCard, ServiceCard } from '../components/cards/cards.jsx';
import PageHero from '../components/common/PageHero.jsx';
import Reveal from '../components/common/Reveal.jsx';
import SectionHeading, { Eyebrow } from '../components/common/SectionHeading.jsx';
import { BookButton, CallButton, WhatsAppButton } from '../components/common/buttons.jsx';
import { AboutSection, AppointmentSection, FaqSection, MapSection, MaxillofacialFeature, ReviewsSection, SmileResultsSection, SocialSection, WhyChooseSection } from '../sections/HomeSections.jsx';
import { preselectBooking } from '../utils/booking.js';
import { clinic, img, telLink, whatsappLink } from '../utils/whatsapp.js';
import { WhatsAppIcon } from '../components/common/icons.jsx';

const wrap = 'mx-auto site-container px-4 py-14 sm:px-6 sm:py-20 lg:px-8';

export function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title={`About ${clinic.fullName}`}
        text={clinic.aboutHeroText} />
      <AboutSection full />
      <WhyChooseSection />
      <SocialSection />
      <section className="bg-sectionbg">
        <div className={wrap}>
          <SectionHeading eyebrow="Our Doctors" title="Meet the doctors" />
          <div className="mx-auto mt-10 grid max-w-xl gap-6">
            {data.doctors.map((d) => <Reveal key={d.slug} className="h-full"><DoctorCard doctor={d} /></Reveal>)}
          </div>
        </div>
      </section>
      <AppointmentSection />
    </>
  );
}

export function ServicesPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(data.services.map((s) => s.category))];
  const filtered = useMemo(() => data.services.filter((s) =>
    (category === 'All' || s.category === category)
    && `${s.name} ${s.summary}`.toLowerCase().includes(query.trim().toLowerCase())), [query, category]);
  const shown = filtered;

  return (
    <>
      <PageHero eyebrow="Our Services" title="Dental services & treatments"
        text="Four clear categories: Oral & Maxillofacial Surgery, General Dentistry, Cosmetic & Smile, and Orthodontics & Kids. Search or filter, tap View More for who needs it and what happens, or Book and the service is selected in the form. Price on consultation." />
      <section className={wrap}>
        <div className="mb-10"><MaxillofacialFeature /></div>
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <span className="sr-only">Search services</span>
            <input value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services…"
              className="min-h-13 w-full rounded-full border border-borderblue bg-white py-3.5 pl-12 pr-4 font-semibold text-heading shadow-card placeholder:font-normal placeholder:text-muted" />
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button key={c} type="button" onClick={() => setCategory(c)}
                className={`min-h-11 rounded-full px-4 py-2.5 text-sm font-extrabold transition ${category === c ? 'blue-gradient text-white shadow-card' : 'bg-lightblue text-primary hover:bg-primary hover:text-white active:bg-darkblue'}`}>
                {c}{c !== 'All' ? ` (${data.services.filter((s) => s.category === c).length})` : ` (${data.services.length})`}
              </button>
            ))}
          </div>
        </div>
        {shown.length ? (
          category === 'All' && !query.trim() ? (
            <div className="mt-4">
              {Object.entries(data.serviceCategories).map(([cat, desc]) => {
                const items = shown.filter((s) => s.category === cat);
                if (!items.length) return null;
                return (
                  <div key={cat} className="mt-12 first:mt-6">
                    <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-borderblue pb-3">
                      <h2 className="text-2xl font-extrabold leading-tight text-heading sm:text-3xl">{cat}</h2>
                      <span className="rounded-full bg-lightblue px-3 py-1 text-xs font-extrabold text-primary">{items.length} services</span>
                    </div>
                    <p className="mt-2 max-w-2xl leading-relaxed">{desc}</p>
                    <div className="mt-6 grid gap-4 min-[520px]:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                      {items.map((s) => <Reveal key={s.name} className="h-full"><ServiceCard service={s} /></Reveal>)}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-9 grid gap-4 min-[520px]:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {shown.map((s) => <Reveal key={s.name} className="h-full"><ServiceCard service={s} /></Reveal>)}
            </div>
          )
        ) : (
          <p className="mt-10 rounded-3xl bg-softbg px-6 py-10 text-center font-bold text-heading">
            No service matches your search. Please call us and we will guide you.
          </p>
        )}
        <div className="mt-9 text-center">
          <BookButton />
        </div>
      </section>
      <section className="bg-softbg">
        <div className={wrap}>
          <SectionHeading eyebrow="All Treatments" title="Complete list of treatments"
            text="More than 20 treatments are available at the clinic. Tap any treatment to book - it will be selected in the appointment form. Price on consultation." />
          <div className="mx-auto mt-9 flex max-w-4xl flex-wrap justify-center gap-2.5">
            {data.allServices.map((name) => (
              <button key={name} type="button" onClick={() => preselectBooking({ service: name })}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-extrabold text-primary shadow-card transition hover:bg-primary hover:text-white">
                <CalendarCheck className="h-4 w-4" />{name}
              </button>
            ))}
          </div>
        </div>
      </section>
      <AppointmentSection />
    </>
  );
}


export function ServiceDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const service = data.services.find((item) => item.slug === slug);
  usePageMeta(service ? service.name : 'Service not found', service ? service.summary : `This service does not exist in the ${clinic.shortName} demo.`);
  if (!service) {
    return (
      <section className={wrap}>
        <h1 className="text-3xl font-bold">Service not found</h1>
        <p className="mt-3">This treatment does not exist in the {clinic.shortName} demo concept.</p>
        <Link to="/services" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-lightblue px-6 py-3 text-sm font-extrabold text-primary">
          <ArrowLeft className="h-5 w-5" />Back to Services
        </Link>
      </section>
    );
  }
  const others = [...data.services.filter((item) => item.slug !== slug && item.category === service.category),
    ...data.services.filter((item) => item.slug !== slug && item.category !== service.category)].slice(0, 3);
  const serviceDoctor = data.doctors.find((d) => d.slug === service.doctorSlug);
  const blocks = [
    ['Who needs this treatment?', service.whoNeeds],
    ['What happens during treatment?', service.whatHappens],
  ];
  return (
    <>
      <section className="hero-gradient">
        <div className="mx-auto grid site-container items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-14">
          <div>
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1 text-sm font-bold text-muted">
              <Link to="/" className="inline-flex min-h-11 items-center transition hover:text-primary">Home</Link>
              <ChevronRight className="h-4 w-4" />
              <Link to="/services" className="inline-flex min-h-11 items-center transition hover:text-primary">Services</Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-primary" aria-current="page">{service.category}</span>
            </nav>
            <Eyebrow>{service.category}</Eyebrow>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">{service.name}</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">{service.summary}</p>
            {service.whoFor && <p className="mt-3 max-w-2xl font-bold leading-relaxed text-heading">{service.whoFor}</p>}
            {service.confirmNote && <p className="mt-3 max-w-2xl"><DemoBadge>{service.confirmNote}</DemoBadge></p>}
            <div className="mt-6 rounded-3xl border border-borderblue bg-white p-5 shadow-card sm:p-6">
              <p className="text-sm font-bold leading-relaxed text-heading">Price on consultation. Treatment cost is confirmed by the clinic after examination, because it depends on your individual case. Please call or message us to confirm.</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={() => preselectBooking({ service: service.name, doctor: service.doctor || null }, navigate)}
                className="blue-gradient btn-primary inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-card transition active:scale-[0.98]">
                <CalendarCheck className="h-5 w-5" />Book {service.name}
              </button>
              <Link to="/services" className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-primary px-6 py-3 text-sm font-extrabold text-primary transition hover:bg-lightblue">
                All Services
              </Link>
            </div>
          </div>
          <figure>
            <img src={img(service.image)} alt={service.imageAlt || service.name} width="1100" height="900" fetchPriority="high" decoding="async"
              style={service.imagePosition ? { objectPosition: service.imagePosition } : undefined}
              className="aspect-[4/3] w-full rounded-[2rem] object-cover object-[center_32%] shadow-soft lg:aspect-[4/5]" />
            <figcaption className="mt-2 text-sm font-bold text-muted">
              {service.imageDemo ? `Demo image - not a photo of ${clinic.shortName}.` : (service.imageCaption || `Real clinic photo - ${service.name} at ${clinic.shortName}.`)}
            </figcaption>
          </figure>
        </div>
      </section>
      <section className={wrap}>
        <div className="grid gap-5 lg:grid-cols-3">
          {blocks.map(([title, text]) => (
            <article key={title} className="rounded-3xl border border-borderblue bg-white p-6 shadow-card sm:p-7">
              <h2 className="text-2xl font-bold leading-snug">{title}</h2>
              <p className="mt-3 leading-relaxed">{text}</p>
            </article>
          ))}
          <article className="rounded-3xl border border-borderblue bg-softbg p-6 shadow-card sm:p-7">
            <h2 className="text-2xl font-bold leading-snug">Aftercare</h2>
            <ul className="mt-3 grid gap-2.5">
              {service.aftercare.map((item) => (
                <li key={item} className="flex gap-2.5 font-semibold leading-relaxed text-heading">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-whatsapp" />{item}
                </li>
              ))}
            </ul>
          </article>
        </div>
        {service.subServices?.length > 0 && (
          <div className="mt-14">
            <SectionHeading eyebrow="Treatment Areas" title="What this service covers"
              text="General procedure categories under oral & maxillofacial surgery. Items marked demo will be confirmed with the clinic before launch." />
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.subServices.map((sub) => (
                <article key={sub.name} className="flex h-full flex-col rounded-3xl border border-borderblue bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
                  <h3 className="text-lg font-extrabold leading-snug text-heading">{sub.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed">{sub.text}</p>
                  <p className="mt-4"><DemoBadge>{sub.status}</DemoBadge></p>
                  <button type="button" onClick={() => preselectBooking({ service: service.name, doctor: service.doctor || null }, navigate)}
                    className="mt-4 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border-2 border-primary px-4 py-2.5 text-sm font-extrabold text-primary transition hover:bg-primary hover:text-white active:bg-darkblue">
                    <CalendarCheck className="h-4 w-4" />Book Consultation
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}
        {serviceDoctor && (
          <div className="mt-14 grid items-center gap-6 rounded-[2rem] border border-borderblue bg-softbg p-6 shadow-card sm:p-8 lg:grid-cols-[auto_1fr_auto]">
            <img src={img(serviceDoctor.image)} alt={serviceDoctor.imageAlt} width="320" height="400" loading="lazy" decoding="async"
              style={serviceDoctor.imagePosition ? { objectPosition: serviceDoctor.imagePosition } : undefined}
              className="mx-auto aspect-[4/5] w-40 rounded-3xl object-cover shadow-card lg:mx-0" />
            <div className="text-center lg:text-left">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-secondary">Your surgeon</p>
              <h2 className="mt-1 text-2xl font-extrabold leading-tight text-heading">{serviceDoctor.name}</h2>
              <p className="mt-1 font-bold text-primary">{serviceDoctor.role} (per clinic post)</p>
              <p className="mt-2 text-sm leading-relaxed">Clinic photo — Facebook. Book this service and {serviceDoctor.name} is selected in the appointment form.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 lg:flex-col">
              <Link to={`/doctors/${serviceDoctor.slug}`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-primary px-6 py-3 text-sm font-extrabold text-primary transition hover:bg-primary hover:text-white active:bg-darkblue">
                View Doctor Profile
              </Link>
              <button type="button" onClick={() => preselectBooking({ service: service.name, doctor: service.doctor }, navigate)}
                className="blue-gradient btn-primary inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white transition active:scale-[0.98]">
                <CalendarCheck className="h-5 w-5" />Book with Doctor
              </button>
            </div>
          </div>
        )}
        <div className="mt-12 rounded-[2rem] bg-navy p-6 text-center shadow-soft sm:p-8">
          <h2 className="text-2xl font-bold !text-white sm:text-3xl">Not sure if {service.name} is right for you?</h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
            Send an appointment request and the clinic will confirm your serial. Open every day, 9:00 AM to 10:00 PM.
          </p>
          <button type="button" onClick={() => preselectBooking({ service: service.name, doctor: service.doctor || null }, navigate)}
            className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-primary transition hover:bg-lightblue active:scale-[0.98]">
            <CalendarCheck className="h-5 w-5" />Request Appointment
          </button>
        </div>
        <div className="mt-16">
          <SectionHeading eyebrow="Related Services" title="You may also need"
            text="Tap View More to understand each treatment before booking." />
          <div className="mt-10 grid gap-4 min-[520px]:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {others.map((item) => <Reveal key={item.slug} className="h-full"><ServiceCard service={item} /></Reveal>)}
          </div>
        </div>
      </section>
      <AppointmentSection />
    </>
  );
}


export function DoctorsPage() {
  return (
    <>
      <PageHero eyebrow="Our Doctors" title="Meet our doctors"
        text="Meet our Chief Consultant: role, specialty focus, chamber and consultation days. Real clinic photo from Facebook." />
      <section className={wrap}>
        <div className="mx-auto grid max-w-xl gap-6">
          {data.doctors.map((d) => <Reveal key={d.slug} className="h-full"><DoctorCard doctor={d} /></Reveal>)}
        </div>
      </section>
      <AppointmentSection />
    </>
  );
}

export function DoctorDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const doctor = data.doctors.find((d) => d.slug === slug);
  usePageMeta(doctor ? doctor.name : 'Profile not found', doctor ? `${doctor.name} - ${doctor.role} at ${clinic.shortName}, ${clinic.area}.` : 'This doctor profile does not exist.');
  if (!doctor) {
    return (
      <section className={wrap}>
        <h1 className="text-3xl font-bold">Profile not found</h1>
        <p className="mt-3">This doctor profile does not exist.</p>
        <Link to="/doctors" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-lightblue px-6 py-3 text-sm font-extrabold text-primary">
          <ArrowLeft className="h-5 w-5" />Back to Doctor
        </Link>
      </section>
    );
  }
  const others = data.doctors.filter((d) => d.slug !== slug);
  const book = () => preselectBooking(
    doctor.bookable ? { doctor: doctor.name, service: doctor.service || null } : { doctor: null, service: null },
    navigate,
  );
  const infoCards = [
    doctor.qualifications.length > 0 && {
      icon: GraduationCap, title: 'Qualifications', items: doctor.qualifications,
    },
    [...doctor.positions, ...doctor.highlights].length > 0 && {
      icon: Award, title: 'Position & Highlights', items: [...doctor.positions, ...doctor.highlights],
    },
    doctor.expertise.length > 0 && {
      icon: CalendarCheck, title: 'Areas of Expertise', items: doctor.expertise,
    },
  ].filter(Boolean);
  return (
    <>
      <section className="hero-gradient">
        <div className="mx-auto grid site-container items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[420px_1fr] lg:px-8 lg:py-14">
          <img src={img(doctor.image)} alt={doctor.imageAlt || doctor.name} width="430" height="590" fetchPriority="high" decoding="async"
            style={doctor.imagePosition ? { objectPosition: doctor.imagePosition } : undefined}
            className="mx-auto aspect-[4/5] w-full max-w-md rounded-[2rem] object-cover shadow-soft lg:aspect-[3/4]" />
          <div>
            <Link to="/doctors" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-primary shadow-card">
              <ArrowLeft className="h-4 w-4" />Doctor
            </Link>
            <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.14em] text-secondary">{clinic.fullName} · {clinic.areaShort}</p>
            <h1 className="mt-2 text-4xl font-extrabold leading-tight sm:text-5xl">{doctor.name}</h1>
            <p className="mt-2 text-lg font-bold text-primary">{doctor.role}</p>
            <p className="mt-4 max-w-2xl leading-relaxed">{doctor.bio}</p>
            {doctor.profile?.specialtyFocus?.length > 0 && (
              <div className="mt-5 flex max-w-2xl flex-wrap gap-2">
                {doctor.profile.specialtyFocus.map((chip) => (
                  <span key={chip} className="rounded-full bg-white px-3.5 py-2 text-xs font-extrabold text-primary shadow-card">{chip}</span>
                ))}
              </div>
            )}
            <ul className="mt-5 grid gap-2.5 font-semibold text-heading">
              <li className="flex items-start gap-2.5"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{clinic.address}</li>
              <li className="flex items-center gap-2.5"><Clock className="h-5 w-5 shrink-0 text-primary" />{clinic.hoursDisplay}</li>
              <li>
                <a href={telLink} className="flex min-h-11 items-center gap-2.5 transition hover:text-primary">
                  <Phone className="h-5 w-5 shrink-0 text-primary" />Call: {clinic.phoneDisplay}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={book}
                className="blue-gradient inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-card transition">
                <CalendarCheck className="h-5 w-5" />{doctor.bookable ? `Book with ${doctor.name.split(' ').slice(0, 2).join(' ')}` : 'Book an Appointment'}
              </button>
              <WhatsAppButton text={doctor.bookable
                ? `Hello ${clinic.fullName}, I would like an appointment with ${doctor.name}.`
                : `Hello ${clinic.fullName}, I would like to request an appointment.`} />
            </div>
          </div>
        </div>
      </section>

      <section className={wrap}>
        {infoCards.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {infoCards.map(({ icon: Icon, title, items }) => (
              <article key={title} className="rounded-3xl border border-borderblue bg-white p-6 shadow-card">
                <Icon className="h-8 w-8 text-primary" />
                <h2 className="mt-3 text-xl font-bold">{title}</h2>
                <ul className="mt-3 grid gap-2.5">
                  {items.map((item) => (
                    <li key={item} className="flex gap-2.5 font-semibold text-heading"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-whatsapp" />{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}

        {doctor.cardImage && doctor.cardImage !== doctor.image && (
          <figure className="mt-12">
            <img src={img(doctor.cardImage)} alt={doctor.cardImageAlt || doctor.name} width="905" height="1280"
              loading="lazy" decoding="async" className="w-full max-w-md rounded-[2rem] shadow-card" />
            {doctor.cardImageCaption && <figcaption className="mt-3 max-w-md text-sm font-semibold text-muted">{doctor.cardImageCaption}</figcaption>}
          </figure>
        )}

        {doctor.profile?.services?.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold sm:text-3xl">Treatments you can book</h2>
            <p className="mt-2 max-w-2xl leading-relaxed">Tap a treatment and it will be selected in the appointment form with {doctor.name}.</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {doctor.profile.services.map((name) => (
                <button key={name} type="button" onClick={() => preselectBooking({ doctor: doctor.name, service: name }, navigate)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-lightblue px-4 py-2.5 text-sm font-extrabold text-primary transition hover:bg-primary hover:text-white">
                  <CalendarCheck className="h-4 w-4" />{name}
                </button>
              ))}
            </div>
          </div>
        )}

        {others.length > 0 && (
          <>
            <h2 className="mt-14 text-2xl font-bold sm:text-3xl">Also at {clinic.shortName}</h2>
            <div className="mt-6 grid max-w-4xl grid-cols-2 gap-3 sm:gap-6">
              {others.map((d) => <Reveal key={d.slug} className="h-full"><DoctorCard doctor={d} /></Reveal>)}
            </div>
          </>
        )}
      </section>
      <AppointmentSection />
    </>
  );
}

export function GalleryPage() {
  const categories = ['All', 'Clinic', 'Treatment', 'Results', 'Doctor & Team', 'Exterior'];
  const [category, setCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const touchX = useRef(null);
  const shown = category === 'All' ? data.gallery : data.gallery.filter((g) => g.category === category);
  const selected = selectedIndex === null ? null : shown[selectedIndex];
  const move = (dir) => setSelectedIndex((i) => (i === null ? i : (i + dir + shown.length) % shown.length));

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'ArrowLeft') move(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <>
      <PageHero eyebrow="Clinic Gallery" title="Clinic gallery"
        text="Real clinic photos from Google Maps and Facebook first, with source captions - remaining demo images are labelled Demo image. Tap any photo to view it larger." />
      <section className={wrap}>
        <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Gallery categories">
          {categories.map((c) => {
            const count = c === 'All' ? data.gallery.length : data.gallery.filter((g) => g.category === c).length;
            return (
              <button key={c} type="button" onClick={() => { setCategory(c); setSelectedIndex(null); }}
                className={`min-h-11 rounded-full px-4 py-2.5 text-sm font-extrabold transition ${category === c ? 'blue-gradient text-white shadow-card' : 'bg-lightblue text-primary hover:bg-primary hover:text-white active:bg-darkblue'}`}>
                {c} ({count})
              </button>
            );
          })}
        </div>
        <div className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {shown.map((g, i) => (
            <Reveal key={g.src} className="h-full">
              <button type="button" onClick={() => setSelectedIndex(i)} className="group block h-full w-full overflow-hidden rounded-3xl bg-white text-left shadow-card"
                aria-label={`View larger: ${g.caption}`}>
                <span className="relative block overflow-hidden">
                  <img src={img(g.src)} alt={g.alt || g.caption} width="1024" height="768" loading="lazy" decoding="async"
                    style={g.position ? { objectPosition: g.position } : undefined}
                    className={`aspect-[4/3] w-full transition duration-500 group-hover:scale-105 ${g.fit === 'contain' ? 'bg-navy object-contain' : 'object-cover'}`} />
                  <span className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[11px] font-extrabold text-white ${g.demo ? 'bg-navy/80' : 'bg-primary/90'}`}>{g.source}</span>
                  <span className="absolute bottom-2.5 right-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-extrabold text-primary">{g.category}</span>
                </span>
                <span className="block px-4 py-3 text-xs font-bold leading-snug text-heading sm:text-sm">{g.caption}</span>
              </button>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm font-semibold leading-relaxed text-muted">{data.galleryNote}</p>
        <p className="mt-4 text-center">
          <a href={data.social.facebook[0].url} target="_blank" rel="noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1877f2] px-6 py-3 text-sm font-extrabold text-white shadow-card transition">
            More photos on Facebook<ArrowRight className="h-5 w-5" />
          </a>
        </p>
      </section>
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/92 p-4" role="dialog" aria-modal="true" aria-label={selected.caption}
          onClick={() => setSelectedIndex(null)}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}>
          <figure className="max-h-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <img src={img(selected.src)} alt={selected.alt || selected.caption} className="max-h-[78dvh] w-full rounded-3xl object-contain" />
            <figcaption className="mt-3 text-center font-bold leading-relaxed text-white">
              {selected.caption}
              <span className="mt-1 block text-sm font-semibold text-white/70">{selected.category} · Source: {selected.source} · {selectedIndex + 1} / {shown.length}</span>
            </figcaption>
          </figure>
          <button type="button" onClick={(e) => { e.stopPropagation(); move(-1); }} aria-label="Previous photo"
            className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-heading shadow-card sm:left-5">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); move(1); }} aria-label="Next photo"
            className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-heading shadow-card sm:right-5">
            <ChevronRight className="h-6 w-6" />
          </button>
          <button type="button" onClick={() => setSelectedIndex(null)} aria-label="Close photo"
            className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-heading shadow-card">
            <X className="h-6 w-6" />
          </button>
        </div>
      )}
      <AppointmentSection />
    </>
  );
}

export function ResultsPage() {
  const navigate = useNavigate();
  return (
    <>
      <PageHero eyebrow="Smile Results" title="Before & after results"
        text="Demo smile result images for design. Real patient results will be added with permission. Results vary from person to person - your final result is confirmed after examination." />
      <SmileResultsSection />
      <section className="bg-sectionbg">
        <div className={wrap}>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <Eyebrow>Smile Design</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">Treatment at {clinic.shortName}</h2>
              <p className="mt-4 leading-relaxed">Composite filling and smile design rebuild chipped or uneven front teeth naturally, often in a single visit, in {clinic.area}.</p>
              <p className="mt-3 text-sm font-semibold leading-relaxed text-muted">{data.results.note}</p>
              <button type="button" onClick={() => preselectBooking({ service: data.results.service }, navigate)}
                className="blue-gradient mt-6 inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-card transition">
                {data.results.bookLabel}
              </button>
            </Reveal>
            <Reveal>
              <figure>
                <img src={img(data.images.treatment)} alt="Real photo of the clinic treatment room at Azan Specialized Dental Care" width="1400" height="1050" loading="lazy" decoding="async"
                  className="aspect-[3/4] w-full rounded-[2rem] object-cover shadow-soft" />
                <figcaption className="mt-2 text-sm font-bold text-muted">Our treatment room — Clinic photo · Google Maps</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>
      <AppointmentSection />
    </>
  );
}

export function ReviewsPage() {
  return (
    <>
      <PageHero eyebrow="Patient Reviews" title="What our patients say" text={data.reviews.note} />
      <ReviewsSection />
      <AppointmentSection />
    </>
  );
}

export function BlogPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [expanded, setExpanded] = useState(false);
  const categories = ['All', ...new Set(blogData.articles.map((a) => a.category))];
  const filtered = useMemo(() => blogData.articles.filter((a) =>
    (category === 'All' || a.category === category)
    && `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(query.trim().toLowerCase())), [query, category]);
  const shown = expanded ? filtered : filtered.slice(0, 6);
  return (
    <>
      <PageHero eyebrow="Dental Blog" title="Dental care articles & guides"
        text="General dental information about root canal, implants, braces and daily care. Demo articles - the clinic will replace them with its own content before launch." />
      <section className={wrap}>
        <p className="mx-auto max-w-3xl rounded-3xl border border-borderblue bg-softbg px-5 py-4 text-center text-sm font-semibold leading-relaxed">
          {blogData.note}
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <span className="sr-only">Search articles</span>
            <input value={query} onChange={(e) => { setQuery(e.target.value); setExpanded(false); }}
              placeholder="Search articles, e.g. implant, braces, root canal"
              className="min-h-13 w-full rounded-full border border-borderblue bg-white py-3.5 pl-12 pr-4 font-semibold text-heading shadow-card placeholder:font-normal placeholder:text-muted" />
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button key={c} type="button" onClick={() => { setCategory(c); setExpanded(false); }}
                className={`min-h-11 rounded-full px-4 py-2.5 text-sm font-extrabold transition ${category === c ? 'blue-gradient text-white shadow-card' : 'bg-lightblue text-primary hover:bg-primary hover:text-white active:bg-darkblue'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
        {shown.length ? (
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((a) => <Reveal key={a.slug} className="h-full"><BlogCard article={a} /></Reveal>)}
          </div>
        ) : (
          <p className="mt-10 rounded-3xl bg-softbg px-6 py-10 text-center font-bold text-heading">
            No article matches your search. Please try another word.
          </p>
        )}
        {filtered.length > 6 && (
          <div className="mt-9 text-center">
            <button type="button" onClick={() => setExpanded((v) => !v)}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-lightblue px-6 py-3 text-sm font-extrabold text-primary transition hover:bg-primary hover:text-white active:bg-darkblue">
              {expanded ? 'View Less' : `View More Articles (${filtered.length - 6} more)`}
              <ChevronDown className={`h-5 w-5 transition ${expanded ? 'rotate-180' : ''}`} />
            </button>
          </div>
        )}
      </section>
      <AppointmentSection />
    </>
  );
}

export function BlogDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const idx = blogData.articles.findIndex((a) => a.slug === slug);
  const article = blogData.articles[idx];
  usePageMeta(article ? article.title : 'Article not found', article ? article.excerpt : `This article does not exist in the ${clinic.shortName} demo blog.`);
  if (!article) {
    return (
      <section className={wrap}>
        <h1 className="text-3xl font-bold">Article not found</h1>
        <p className="mt-3">This article does not exist in the {clinic.shortName} demo blog.</p>
        <Link to="/blog" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-lightblue px-6 py-3 text-sm font-extrabold text-primary">
          <ArrowLeft className="h-5 w-5" />Back to Blog
        </Link>
      </section>
    );
  }
  const related = blogData.articles.filter((a) => a.slug !== slug)
    .sort((a, b) => (b.category === article.category) - (a.category === article.category)).slice(0, 3);
  const prev = blogData.articles[idx - 1];
  const next = blogData.articles[idx + 1];
  return (
    <>
      <section className="hero-gradient">
        <div className="mx-auto site-container px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1 text-sm font-bold text-muted">
            <Link to="/" className="inline-flex min-h-11 items-center transition hover:text-primary">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/blog" className="inline-flex min-h-11 items-center transition hover:text-primary">Blog</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-primary" aria-current="page">{article.category}</span>
          </nav>
          <p className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-secondary">
            {article.category}<span className="normal-case tracking-normal text-muted">· {article.readTime} · By {article.author}</span>
            <span className="rounded-full bg-lightblue px-2.5 py-1 normal-case tracking-normal text-primary">Demo article</span>
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl">{article.title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed sm:text-lg">{article.excerpt}</p>
        </div>
      </section>
      <section className={wrap}>
        <figure>
          <img src={img(article.image)} alt={article.imageAlt || article.title} width="1200" height="800" fetchPriority="high" decoding="async"
            className="aspect-[16/10] w-full rounded-[2rem] object-cover object-[center_32%] shadow-soft sm:aspect-[21/10]" />
          <figcaption className="mt-2 text-sm font-bold text-muted">
            {article.imageDemo ? `Demo image - not a photo of ${clinic.shortName}.` : `Photo from ${clinic.shortName}.`} Demo article - the clinic will replace this content with its own before launch.
          </figcaption>
        </figure>
        <article className="mx-auto mt-10 max-w-3xl">
          {article.sections.map((sec) => (
            <div key={sec.heading} className="mt-8 first:mt-0">
              <h2 className="text-2xl font-bold leading-snug sm:text-3xl">{sec.heading}</h2>
              {sec.paragraphs.map((para) => <p key={para.slice(0, 32)} className="mt-3 leading-relaxed">{para}</p>)}
              {sec.list.length > 0 && (
                <ul className="mt-4 grid gap-2.5">
                  {sec.list.map((item) => (
                    <li key={item} className="flex gap-2.5 font-semibold leading-relaxed text-heading">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-whatsapp" />{item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <p className="mt-10 rounded-3xl border border-borderblue bg-softbg px-5 py-4 text-sm font-semibold leading-relaxed">{blogData.note}</p>
          <div className="mt-8 rounded-[2rem] bg-navy p-6 text-center shadow-soft sm:p-8">
            <h2 className="text-2xl font-bold !text-white">Need {article.service}?</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-white/75">
              Book an appointment at {clinic.shortName}, {clinic.area}. The service will be selected in the booking form for you - the clinic confirms your serial.
            </p>
            <button type="button" onClick={() => preselectBooking({ service: article.service }, navigate)}
              className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-primary transition hover:bg-lightblue">
              <CalendarCheck className="h-5 w-5" />Book {article.service}
            </button>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            {prev ? (
              <Link to={`/blog/${prev.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-lightblue px-4 py-2.5 text-sm font-extrabold text-primary transition hover:bg-primary hover:text-white active:bg-darkblue">
                <ArrowLeft className="h-4 w-4" />Previous Article
              </Link>
            ) : <span />}
            <Link to="/blog" className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-primary px-4 py-2.5 text-sm font-extrabold text-primary transition hover:bg-lightblue">
              Back to Blog
            </Link>
            {next ? (
              <Link to={`/blog/${next.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-lightblue px-4 py-2.5 text-sm font-extrabold text-primary transition hover:bg-primary hover:text-white active:bg-darkblue">
                Next Article<ArrowRight className="h-4 w-4" />
              </Link>
            ) : <span />}
          </div>
        </article>
        <div className="mt-16">
          <SectionHeading eyebrow="Related Articles" title="You may also like" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => <Reveal key={a.slug} className="h-full"><BlogCard article={a} /></Reveal>)}
          </div>
        </div>
      </section>
      <AppointmentSection />
    </>
  );
}

export function AppointmentPage() {
  return (
    <>
      <PageHero eyebrow="Book Appointment" title="Book your appointment"
        text={`Open every day, 9:00 AM to 10:00 PM. Send your booking request from the form below, or call ${clinic.phoneDisplay}.`} />
      <AppointmentSection />
      <MapSection />
    </>
  );
}

export function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently asked questions"
        text="Answers about our location, opening hours, booking and our doctor." />
      <FaqSection />
      <AppointmentSection />
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title={`Contact ${clinic.fullName}`}
        text={clinic.contactHeroText} />
      <section className={wrap}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-3xl border border-borderblue bg-white p-6 shadow-card">
            <MapPin className="h-8 w-8 text-primary" />
            <h2 className="mt-3 text-lg font-bold">Clinic Address</h2>
            <p className="mt-2 text-sm leading-relaxed">{clinic.address}</p>
          </article>
          <a href={telLink} className="rounded-3xl border border-borderblue bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
            <Phone className="h-8 w-8 text-primary" />
            <h2 className="mt-3 text-lg font-bold">Call Us</h2>
            <p className="mt-2 text-sm font-bold text-primary">{clinic.phoneDisplay}</p>
            <p className="mt-1 text-sm">Tap to call the clinic</p>
          </a>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="rounded-3xl border border-borderblue bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
            <WhatsAppIcon className="h-8 w-8 text-whatsapp" />
            <h2 className="mt-3 text-lg font-bold">WhatsApp Booking</h2>
            <p className="mt-2 text-sm font-bold text-primary">{clinic.whatsappDisplay}</p>
            <p className="mt-1 text-sm">Tap to message the clinic</p>
          </a>
          <article className="rounded-3xl border border-borderblue bg-white p-6 shadow-card">
            <Clock className="h-8 w-8 text-primary" />
            <h2 className="mt-3 text-lg font-bold">Opening Hours</h2>
            <p className="mt-2 text-sm leading-relaxed">{clinic.hoursDisplay}<br />Open every day</p>
          </article>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <BookButton />
          <WhatsAppButton />
          <CallButton label={`Call ${clinic.phoneDisplay}`} />
        </div>
      </section>
      <MapSection />
      <SocialSection />
    </>
  );
}

export function NotFoundPage() {
  return (
    <section className={`${wrap} text-center`}>
      <h1 className="text-4xl font-extrabold">Page not found</h1>
      <p className="mx-auto mt-3 max-w-md">The page you are looking for does not exist in this demo concept website.</p>
      <Link to="/" className="blue-gradient mt-7 inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-card">
        Back to Home
      </Link>
    </section>
  );
}
