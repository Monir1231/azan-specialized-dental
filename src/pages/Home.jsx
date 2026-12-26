import Hero from '../sections/Hero.jsx';
import data from '../data/data.json';
import { usePageMeta } from '../utils/seo.js';
import {
  AboutSection, AppointmentSection, BlogSection, DoctorsSection, FaqSection, GalleryPreview,
  MapSection, ReviewsSection, ServicesPreview, SmileResultsSection, SocialSection, WhyChooseSection,
} from '../sections/HomeSections.jsx';

// Homepage section order (each section once): Hero, About, Services, Doctors,
// Appointment, Why Choose, Smile Results, Gallery, Reviews, Social, Blog, FAQ, Map.
export default function Home() {
  usePageMeta('', `${data.clinic.fullName} demo concept - specialised dental and maxillofacial clinic in ${data.clinic.area}, Dhaka. Root canal, implant, orthodontics and smile design. Request an appointment online.`);
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesPreview />
      <DoctorsSection />
      <AppointmentSection />
      <WhyChooseSection />
      <SmileResultsSection />
      <GalleryPreview />
      <ReviewsSection />
      <SocialSection />
      <BlogSection />
      <FaqSection limit={4} />
      <MapSection />
    </>
  );
}
