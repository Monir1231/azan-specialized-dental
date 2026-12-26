import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';
import { Eyebrow } from './SectionHeading.jsx';
import { BookButton, WhatsAppButton } from './buttons.jsx';
import { usePageMeta } from '../../utils/seo.js';

export default function PageHero({ eyebrow, title, text }) {
  usePageMeta(title, text);
  return (
    <section className="hero-gradient">
      <div className="mx-auto site-container px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1 text-sm font-bold text-muted">
          <Link to="/" className="inline-flex min-h-11 items-center transition hover:text-primary">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-primary" aria-current="page">{eyebrow}</span>
        </nav>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-[2rem] font-extrabold leading-[1.15] sm:text-5xl sm:leading-tight">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">{text}</p>}
        <div className="mt-7 grid gap-3 min-[480px]:flex min-[480px]:flex-wrap">
          <BookButton className="w-full min-[480px]:w-auto" />
          <WhatsAppButton className="w-full min-[480px]:w-auto" />
        </div>
      </div>
    </section>
  );
}
