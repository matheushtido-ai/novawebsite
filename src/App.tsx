/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { CommercialCleaning } from './components/CommercialCleaning';
import { AirbnbCleaning } from './components/AirbnbCleaning';
import { PostConstructionCleaning } from './components/PostConstructionCleaning';
import { WhyChooseNova } from './components/WhyChooseNova';
import { ServiceAreas } from './components/ServiceAreas';
import { OurProcess } from './components/OurProcess';
import { ContactForm } from './components/ContactForm';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModals';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('Commercial Cleaning');
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [selectedPropertyType, setSelectedPropertyType] = useState<string>('');
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    scrollTo('#contact');
  };

  const handleCommercialProposal = (industryTitle?: string) => {
    setSelectedService('Commercial Cleaning');
    if (industryTitle) {
      if (industryTitle.includes('Office')) setSelectedPropertyType('Commercial Office');
      else if (industryTitle.includes('Retail')) setSelectedPropertyType('Business Facility');
      else if (industryTitle.includes('Management')) setSelectedPropertyType('Business Facility');
      else setSelectedPropertyType('Commercial Office');
    }
    scrollTo('#contact');
  };

  const handleAirbnbQuote = () => {
    setSelectedService('Airbnb Cleaning');
    setSelectedPropertyType('Vacation Rental / Airbnb');
    scrollTo('#contact');
  };

  const handlePostConstructionEstimate = () => {
    setSelectedService('Post-Construction Cleaning');
    setSelectedPropertyType('Construction / Renovation Project');
    scrollTo('#contact');
  };

  const handleSelectLocation = (location: string) => {
    setSelectedLocation(location);
    scrollTo('#contact');
  };

  return (
    <div className="min-h-screen bg-white text-[#172A3A] flex flex-col font-sans selection:bg-[#168AC1] selection:text-white">
      {/* 1. Modern Sticky Navigation Header */}
      <Navbar onRequestQuote={() => scrollTo('#contact')} />

      <main className="flex-1">
        {/* 2. Mandatory Hero Section */}
        <Hero
          onGetQuote={() => scrollTo('#contact')}
          onExploreServices={() => scrollTo('#services')}
        />

        {/* 3. About NOVA Facility Solutions */}
        <About onDiscoverServices={() => scrollTo('#services')} />

        {/* 4. Our Professional Services (5 Cards with Preselection) */}
        <Services onSelectService={handleSelectService} />

        {/* 5. Commercial Cleaning (Primary Focus Section) */}
        <CommercialCleaning onRequestProposal={handleCommercialProposal} />

        {/* 6. Airbnb & Vacation Rental Cleaning */}
        <AirbnbCleaning onRequestAirbnbQuote={handleAirbnbQuote} />

        {/* 7. Post-Construction Cleaning */}
        <PostConstructionCleaning onRequestEstimate={handlePostConstructionEstimate} />

        {/* 8. Why Choose NOVA? / The NOVA Standard */}
        <WhyChooseNova />

        {/* 9. Local Service Areas (Local SEO structured) */}
        <ServiceAreas onContactLocation={handleSelectLocation} />

        {/* 10. Our Process */}
        <OurProcess onGetStarted={() => scrollTo('#contact')} />

        {/* 11. Contact & Free Estimate Form */}
        <ContactForm
          initialService={selectedService}
          initialLocation={selectedLocation}
          initialPropertyType={selectedPropertyType}
        />

        {/* 12. Final Call to Action */}
        <FinalCTA onGetQuote={() => scrollTo('#contact')} />
      </main>

      {/* 13. Official Footer */}
      <Footer
        onNavClick={scrollTo}
        onSelectService={handleSelectService}
        onOpenPrivacy={() => setLegalModal('privacy')}
        onOpenTerms={() => setLegalModal('terms')}
      />

      {/* Legal Modals (Privacy Policy & Terms of Service) */}
      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
