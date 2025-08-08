// App.tsx
import React from "react";
import HeroSection from "./HeroSection";
import HowToPlaySection from "./HowToPlaySection";
import "./HeroSection.css"; // your existing
import "./HowToPlaySection.css";
import FeatureCardsSection from "./FeatureCardsSection";
import FAQSection from "./FAQSection";
import CTAsection from "./CTAsection";
import Footer from "./Footer";

export default function App() {
  return (
    <>
      <HeroSection />
    
      <HowToPlaySection />
      <FeatureCardsSection /> 
      <FAQSection />
      <CTAsection />
      <Footer />
    </>
  );
}
