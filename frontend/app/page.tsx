import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { FeaturedCollections } from "@/components/FeaturedCollections";
import { HomeShowcase } from "@/components/HomeShowcase";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCollections />
      <HomeShowcase />
    </>
  );
}
