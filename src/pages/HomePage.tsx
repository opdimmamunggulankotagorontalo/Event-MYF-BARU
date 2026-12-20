import React, { useEffect } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Competitions } from '../components/sections/Competitions';
import { Schedule } from '../components/sections/Schedule';
import { Requirements } from '../components/sections/Requirements';
import { RegistrationProcess } from '../components/sections/RegistrationProcess';
import { Awards } from '../components/sections/Awards';
import { FAQ } from '../components/sections/FAQ';
import { FinalCTA } from '../components/sections/FinalCTA';
import { Contact } from '../components/sections/Contact';

export function HomePage() {
  useEffect(() => {
    document.title = 'Muhammadiyah Youth Festival 2027 | Official Website';
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#170C3B]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Competitions />
        <Schedule />
        <Requirements />
        <RegistrationProcess />
        <Awards />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
