"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import ProfileCards from "@/components/ProfileCards";
import VideoCallPreview from "@/components/VideoCallPreview";
import PricingSection from "@/components/PricingSection";
import Footer from "@/components/Footer";
import FloatingParticles from "@/components/FloatingParticles";
import LocationManager from "@/components/LocationManager";
import RadarView from "@/components/RadarView";
import SafetySection from "@/components/SafetySection";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <LocationManager />
      <FloatingParticles />
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <SafetySection />
      <RadarView />
      <ProfileCards />
      <VideoCallPreview />
      <PricingSection />
      <Footer />
    </main>
  );
}
