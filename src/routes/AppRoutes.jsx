import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import MainLayout from '../layouts/MainLayout.jsx';
import Home from '../pages/Home.jsx';

// Inner pages are code-split so the homepage loads first and fast.
const lazyPage = (name) => lazy(() => import('../pages/InnerPages.jsx').then((m) => ({ default: m[name] })));
const AboutPage = lazyPage('AboutPage');
const ServicesPage = lazyPage('ServicesPage');
const ServiceDetailsPage = lazyPage('ServiceDetailsPage');
const DoctorsPage = lazyPage('DoctorsPage');
const DoctorDetailsPage = lazyPage('DoctorDetailsPage');
const GalleryPage = lazyPage('GalleryPage');
const ReviewsPage = lazyPage('ReviewsPage');
const ResultsPage = lazyPage('ResultsPage');
const BlogPage = lazyPage('BlogPage');
const BlogDetailsPage = lazyPage('BlogDetailsPage');
const AppointmentPage = lazyPage('AppointmentPage');
const FaqPage = lazyPage('FaqPage');
const ContactPage = lazyPage('ContactPage');
const NotFoundPage = lazyPage('NotFoundPage');

const wrap = (el) => (
  <Suspense fallback={<div className="mx-auto site-container px-4 py-20 text-center font-bold text-heading">Loading…</div>}>{el}</Suspense>
);

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={wrap(<AboutPage />)} />
        <Route path="services" element={wrap(<ServicesPage />)} />
        <Route path="services/:slug" element={wrap(<ServiceDetailsPage />)} />
        <Route path="doctors" element={wrap(<DoctorsPage />)} />
        <Route path="doctors/:slug" element={wrap(<DoctorDetailsPage />)} />
        <Route path="gallery" element={wrap(<GalleryPage />)} />
        <Route path="reviews" element={wrap(<ReviewsPage />)} />
        <Route path="results" element={wrap(<ResultsPage />)} />
        <Route path="blog" element={wrap(<BlogPage />)} />
        <Route path="blog/:slug" element={wrap(<BlogDetailsPage />)} />
        <Route path="appointment" element={wrap(<AppointmentPage />)} />
        <Route path="faq" element={wrap(<FaqPage />)} />
        <Route path="contact" element={wrap(<ContactPage />)} />
        <Route path="*" element={wrap(<NotFoundPage />)} />
      </Route>
    </Routes>
  );
}
