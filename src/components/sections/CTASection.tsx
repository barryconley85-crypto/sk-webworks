import React from 'react';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';

export function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden bg-primary text-white">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <img src="/images/cta-bg.jpg" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/85" />
      </div>
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-cyan/20 rounded-full blur-[100px] pointer-events-none z-0" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6 tracking-tight">
            Ready to Grow Your Business Online?
          </h2>
          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
            Let's build a website that looks incredible, ranks well on Google, and converts visitors into paying customers.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/contact" 
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-accent px-8 py-4 text-lg font-medium text-white shadow-xl shadow-accent/30 hover:bg-accent/90 transition-transform hover:-translate-y-1"
            >
              Get a Free Quote <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link 
              href="/portfolio" 
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 text-lg font-medium hover:bg-white/20 transition-transform hover:-translate-y-1"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
