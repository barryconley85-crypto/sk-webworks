import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { services } from '../data/services';
import { CTASection } from '../components/sections/CTASection';
import { Link } from 'wouter';

// Helper to get Lucide icon component dynamically
const getIcon = (name: string) => {
  const IconComponent = (LucideIcons as any)[name];
  return IconComponent ? <IconComponent className="w-8 h-8" /> : <LucideIcons.CheckCircle className="w-8 h-8" />;
};

export default function Services() {
  useEffect(() => {
    document.title = "Services | SK WebWorks";
  }, []);

  return (
    <main className="pt-24 pb-0">
        {/* Page Hero */}
        <section className="py-20 bg-secondary relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[80px]" />
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6 tracking-tight"
            >
              Our <span className="text-gradient">Services</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed"
            >
              Digital solutions to help your business establish a powerful presence online.
            </motion.p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden mb-16">
              <img
                src="/images/services-tools.jpg"
                alt="Web design and development tools"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary/60 flex items-center justify-center">
                <div className="text-center text-white">
                  <h2 className="text-3xl md:text-4xl font-display font-bold">Expert Web Solutions</h2>
                  <p className="mt-2 text-white/80">Everything your business needs to succeed online</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, idx) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-card rounded-2xl p-8 border border-border hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden flex flex-col h-full"
                >
                  {/* Background flare on hover */}
                  <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors duration-500 pointer-events-none" />
                  
                  <div className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center mb-6 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300 z-10">
                    {getIcon(service.iconName)}
                  </div>
                  
                  <h3 className="text-2xl font-bold font-display mb-4 z-10">{service.title}</h3>
                  <p className="text-muted-foreground mb-8 z-10 flex-grow">
                    {service.description}
                  </p>
                  
                  <div className="space-y-3 mb-8 z-10">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <LucideIcons.Check className="w-5 h-5 text-cyan shrink-0 mt-0.5" />
                        <span className="text-sm font-medium text-foreground/80">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-auto z-10">
                    <Link href="/contact" className="inline-flex items-center text-primary font-semibold hover:text-accent transition-colors dark:text-white dark:hover:text-accent">
                      Discuss this service <LucideIcons.ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
  );
}
