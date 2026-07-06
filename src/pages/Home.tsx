import React, { useEffect } from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { FeatureCards } from '../components/sections/FeatureCards';
import { ProcessSection } from '../components/sections/ProcessSection';
import { CounterSection } from '../components/sections/CounterSection';
import { ProjectsCarousel } from '../components/sections/ProjectsCarousel';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { BlogSection } from '../components/sections/BlogSection';
import { CTASection } from '../components/sections/CTASection';

export default function Home() {
  useEffect(() => {
    document.title = "SK WebWorks | Modern Websites That Help Businesses Grow";
  }, []);

  return (
    <main>
      <HeroSection />
      <FeatureCards />
      <ProcessSection />
      <CounterSection />
      <ProjectsCarousel />
      <TestimonialsSection />
      <BlogSection />
      <CTASection />
    </main>
  );
}
