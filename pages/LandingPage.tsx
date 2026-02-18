import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Curriculum from '../components/Curriculum';
import Features from '../components/Features';
import Feedback from '../components/Feedback';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Curriculum />
      <Features />
      <Feedback />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
