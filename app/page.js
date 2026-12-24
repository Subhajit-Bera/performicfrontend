import { collection, card } from './search/catalogue';
import { Organization, WebSite } from './search/StructuredData';
import { showTestimonials } from './search/site';
import { translatedMeta } from './search/metadata';
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedUniversities from './components/FeaturedUniversities';
import WhyPerformic from './components/WhyPerformic';
import UpcomingExams from './components/UpcomingExams';
import CareerOptions from './components/CareerOptions';
import CareerPartners from './components/CareerPartners';
import Testimonials from './components/Testimonials';
import FaqSection from './components/FaqSection';
import CtaBand from './components/CtaBand';
import Footer from './components/Footer';

export const metadata = translatedMeta('/');

export default async function Home() {
  const [universities, streams, exams, courses, partners] = await Promise.all(
    ['universities', 'streams', 'exams', 'courses', 'partners'].map(collection)
  );
  return (
    <div className="relative">
      <Organization />
      <WebSite />
      <Header />
      <main id="main-content">
        <Hero />
        <FeaturedUniversities initial={universities && streams ? universities.map(card) : null} initialStreams={streams} />
        <WhyPerformic />
        <UpcomingExams initial={exams} />
        <CareerOptions initial={courses} />
        <CareerPartners initial={partners} />
        {showTestimonials && <Testimonials />}
        <FaqSection />
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}