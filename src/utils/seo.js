import { useEffect } from 'react';
import data from '../data/data.json';

// Per-page SEO title + meta description for the demo SPA.
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${data.clinic.fullName}, ${data.clinic.areaShort}` : `${data.clinic.fullName} — ${data.clinic.areaShort}, Dhaka | Demo Concept`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && description) meta.setAttribute('content', description);
  }, [title, description]);
}
