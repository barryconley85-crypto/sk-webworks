import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Code2, Rocket, HeartHandshake } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: "Discovery",
    description: "We learn about your business and goals."
  },
  {
    icon: PenTool,
    title: "Design",
    description: "Creating high-fidelity mockups for your brand."
  },
  {
    icon: Code2,
    title: "Development",
    description: "Writing clean code to bring designs to life."
  },
  {
    icon: Rocket,
    title: "Launch",
    description: "Testing, SEO, and smooth deployment."
  },
  {
    icon: HeartHandshake,
    title: "Support",
    description: "30 days free support and maintenance."
  }
];

export function ProcessSection() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Our Proven Process</h2>
          <p className="text-muted-foreground text-lg">
            We follow a structured approach to ensure every project is delivered on time, on budget, and beyond expectations.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[45px] left-[10%] right-[10%] h-[2px] bg-border z-0">
            <div className="h-full bg-accent w-0 transition-all duration-1000" style={{ width: '100%' }} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-4 relative z-10">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 rounded-2xl bg-background border-2 border-border flex items-center justify-center mb-6 relative group-hover:border-accent group-hover:shadow-[0_0_20px_rgba(37,99,235,0.2)] transition-all duration-300">
                  <step.icon className="w-10 h-10 text-foreground/70 group-hover:text-accent transition-colors" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm border-4 border-secondary">
                    {idx + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold font-display mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-[250px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
