import React from 'react';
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
import { SeoHead } from '../components/shared/SeoHead';

export function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#170C3B]">
      <SeoHead
        title="Muhammadiyah Youth Festival 2027 | Official Website"
        description="Daftar Muhammadiyah Youth Festival (MYF) 2027 pada Sabtu, 23 Januari 2027 di MA Muhammadiyah Unggulan Kota Gorontalo. Lomba PBB, Tari & Yel-Yel resmi OPDIM VISTARA."
      />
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
