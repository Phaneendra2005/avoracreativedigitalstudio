"use client";

import { useState } from "react";
import type { ServiceOption } from "@/data/studioData";
import { Navbar } from "@/components/Navbar";
import { HeroSequence } from "@/components/HeroSequence";
import { HeroStatement } from "@/components/HeroStatement";
import { ServicesSection } from "@/components/ServicesSection";
import { WhyAvoraSection } from "@/components/WhyAvoraSection";
import { ProcessSection } from "@/components/ProcessSection";
import { AboutSection } from "@/components/AboutSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CustomCursor } from "@/components/CustomCursor";

export function StudioApp() {
  const [selectedService, setSelectedService] = useState<ServiceOption>(
    "Premium Website Development"
  );
  const [heroReleased, setHeroReleased] = useState<boolean>(false);

  return (
    <div className="relative min-h-screen bg-[#0B0B0D] text-[#F5F3EF]">
      <a
        href="#overview"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#C8A96B] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#0B0B0D]"
      >
        Skip to main content
      </a>
      <CustomCursor />
      <Navbar showBackground={heroReleased} />

      <main>
        <HeroSequence onHeroReleaseChange={setHeroReleased} />
        <HeroStatement />
        <ServicesSection onSelectService={setSelectedService} />
        <WhyAvoraSection />
        <ProcessSection />
        <AboutSection />
        <FaqSection />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>

      <Footer onSelectService={setSelectedService} />
      <FloatingWhatsApp />
    </div>
  );
}
