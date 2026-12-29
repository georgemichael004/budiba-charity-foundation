import { useEffect, useState } from "react";
import { AboutSection } from "./components/AboutSection";
import { GallerySection } from "./components/GallerySection";
import { HeroSection } from "./components/HeroSection";
import { ImpactAndContactSection } from "./components/ImpactAndContactSection";
import { ProgramsSection } from "./components/ProgramsSection";
import { SiteShell } from "./components/SiteShell";

const SECTION_IDS = [
  "hero",
  "about",
  "five-fingers",
  "what-we-do",
  "gallery",
  "where-we-operate",
  "get-involved",
  "donate",
  "contact",
];

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [selectedDonation, setSelectedDonation] = useState(null);

  // Keep the navigation indicator calmly synchronized with the visible section
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <SiteShell
      activeSection={activeSection}
      onSelectSection={setActiveSection}
    >
      {/* Hero Section mounted immediately under the sticky Navbar */}
      <HeroSection onSelectSection={setActiveSection} />

      {/* About Us: Our Story, Vision & Mission, and 7 Core Values */}
      <AboutSection onSelectSection={setActiveSection} />

      {/* The Five Fingers of Transformation & What We Do Program Explorer */}
      <ProgramsSection
        onSelectSection={setActiveSection}
        onSelectDonationOption={setSelectedDonation}
      />

      {/* From the Field: Categorized Documentary Photo Gallery */}
      <GallerySection />

      {/* Where We Operate, Our Impact So Far, Join the Movement & Get in Touch */}
      <ImpactAndContactSection
        selectedDonation={selectedDonation}
        onClearDonation={() => setSelectedDonation(null)}
        onSelectSection={setActiveSection}
      />
    </SiteShell>
  );
}
