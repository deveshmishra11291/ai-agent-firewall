import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { ProductShowcase } from '../components/home/ProductShowcase';
import { UseWithAiBanner } from '../components/home/UseWithAiBanner';
import { ArchitecturePillars } from '../components/home/ArchitecturePillars';

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-4 overflow-hidden bg-white">
      {/* 01 / Hero Section with TinyFish-Style Typography & "Works with any AI" Bar */}
      <HeroSection />

      {/* 02 / Product Knowledge Showcase with Enlarged Sentinel Terminal & PR Bot */}
      <ProductShowcase />

      {/* 03 / "Use with ChatGPT, Claude, Hermes or in your {code}" Interactive Motion Banner (Task 2) */}
      <UseWithAiBanner />

      {/* 04 / 3-Stage Architecture Pipeline (Preflight AST -> WASI Host -> Verdict) */}
      <ArchitecturePillars />
    </div>
  );
};
