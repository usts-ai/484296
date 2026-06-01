import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import StockSection from "../components/StockSection";
import LoyaltySection from "../components/LoyaltySection";
import EmailSection from "../components/EmailSection";
import ExperienceSection from "../components/ExperienceSection";
import Footer from "../components/Footer";
import LiveNotifications from "../components/LiveNotifications";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <StockSection />
        <LoyaltySection />
        <EmailSection />
        <ExperienceSection />
      </main>
      <Footer />
      <LiveNotifications />
    </div>
  );
}
