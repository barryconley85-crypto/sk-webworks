import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Smartphone, Search, ShieldCheck, Edit3, Globe } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Fast Performance',
    description: 'Lightning-fast load times optimised for Core Web Vitals.'
  },
  {
    icon: Smartphone,
    title: 'Mobile Responsive',
    description: 'Perfect on every screen size from mobile to 4K.'
  },
  {
    icon: Search,
    title: 'SEO Optimised',
    description: 'Built to rank with structured data and semantic HTML.'
  },
  {
    icon: ShieldCheck,
    title: 'Secure',
    description: 'HTTPS, secure forms, and GDPR-compliant by default.'
  },
  {
    icon: Edit3,
    title: 'Easy to Manage',
    description: 'Simple CMS integration makes content updates easy.'
  },
  {
    icon: Globe,
    title: 'Hosted Anywhere',
    description: 'Flexible sites that deploy to Vercel, Netlify, or cPanel.'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function FeatureCards() {
  return (
    <section className="py-24 bg-background relative z-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Built for Growth</h2>
          <p className="text-muted-foreground text-lg">
            Every website we deliver is built on a foundation of performance, security, and scalability. We don't just build sites; we build business tools.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              className="glass p-8 rounded-2xl hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group border-border/50 hover:border-accent/30"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors text-accent">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
