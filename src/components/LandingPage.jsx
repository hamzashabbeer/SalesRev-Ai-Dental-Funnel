import React, { useEffect, Suspense, lazy } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Hero from './Hero';
import Problem from './Problem';
import Product from './Product';
import BusinessImpact from './BusinessImpact';
import WhyUs from './WhyUs';
import BackToTop from './BackToTop';

// Lazy load below-the-fold sections to optimize initial JS bundle
const FAQ = lazy(() => import('./FAQ'));
const AudioDemo = lazy(() => import('./AudioDemo'));
const Testimonials = lazy(() => import('./Testimonials'));
const FinalCTA = lazy(() => import('./FinalCTA'));
const Footer = lazy(() => import('./Footer'));

export default function LandingPage() {
  const { hash, key } = useLocation();

  const scrollToCalendar = () => {
    const calendarSection = document.getElementById('final-cta');
    if (calendarSection) {
      calendarSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // `key` changes on every click, so tapping the same menu link twice scrolls again.
  // Sections further down load late, so wait for them to appear before scrolling.
  useEffect(() => {
    if (!hash) return;
    const id = hash === '#demo' ? 'final-cta' : hash.slice(1);
    let attempts = 0;
    const timer = setInterval(() => {
      const element = document.getElementById(id);
      attempts += 1;
      if (element) element.scrollIntoView({ behavior: 'smooth' });
      if (element || attempts >= 50) clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, [hash, key]);

  return (
    <div className="app-container">
      <Header onCtaClick={scrollToCalendar} />
      <main id="main-content">
        <Hero onCtaClick={scrollToCalendar} />
        <Problem onCtaClick={scrollToCalendar} />
        <Product onCtaClick={scrollToCalendar} />
        <BusinessImpact onCtaClick={scrollToCalendar} />
        <WhyUs onCtaClick={scrollToCalendar} />
        <Suspense fallback={<div style={{ height: '400px' }} />}>
          <FAQ onCtaClick={scrollToCalendar} />
          <AudioDemo onCtaClick={scrollToCalendar} />
          <Testimonials onCtaClick={scrollToCalendar} />
          <FinalCTA />
        </Suspense>
      </main>
      <Suspense fallback={<div style={{ height: '300px' }} />}>
        <Footer />
      </Suspense>
      <BackToTop />
    </div>
  );
}
