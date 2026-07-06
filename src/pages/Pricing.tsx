import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Info } from 'lucide-react';
import { pricingTiers, comparisonFeatures } from '../data/pricing';
import { CTASection } from '../components/sections/CTASection';
import { Link } from 'wouter';

export default function Pricing() {
  useEffect(() => {
    document.title = "Pricing | SK WebWorks";
  }, []);

  return (
    <main className="pt-24 pb-0">
        {/* Page Hero */}
        <section className="py-20 bg-secondary relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[100px]" />
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6 tracking-tight"
            >
              Clear, <span className="text-gradient">Transparent</span> Pricing
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed"
            >
              Premium web solutions tailored to your business goals. No hidden fees.
            </motion.p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {pricingTiers.map((tier, idx) => (
                <motion.div
                  key={tier.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative rounded-3xl p-8 flex flex-col h-full bg-card border ${
                    tier.isPopular 
                      ? 'border-accent shadow-2xl shadow-accent/20 scale-105 lg:scale-105 z-10' 
                      : 'border-border shadow-lg hover:border-border/80'
                  }`}
                >
                  {tier.isPopular && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-white px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase shadow-md">
                      Most Popular
                    </div>
                  )}

                  <div className="mb-8">
                    <h3 className="text-2xl font-bold font-display mb-2">{tier.name}</h3>
                    <p className="text-muted-foreground text-sm h-10">{tier.description}</p>
                  </div>
                  
                  <div className="mb-8">
                    <div className="flex items-baseline gap-1">
                      {tier.price !== 'POA' && <span className="text-2xl font-bold text-muted-foreground">From</span>}
                      <span className="text-5xl font-extrabold font-display tracking-tight text-foreground">{tier.price}</span>
                    </div>
                  </div>

                  <Link 
                    href="/contact"
                    className={`w-full py-4 rounded-xl font-medium text-center transition-all mb-8 ${
                      tier.isPopular 
                        ? 'bg-accent text-white hover:bg-accent/90 shadow-md hover:shadow-lg' 
                        : 'bg-secondary text-foreground hover:bg-primary hover:text-white'
                    }`}
                  >
                    Get Started
                  </Link>

                  <div className="space-y-4 flex-grow">
                    <p className="text-sm font-bold uppercase tracking-wider text-foreground mb-4">What's included</p>
                    {tier.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <Check className={`w-5 h-5 shrink-0 ${tier.isPopular ? 'text-accent' : 'text-cyan'}`} />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-24 bg-secondary hidden lg:block">
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Compare Features</h2>
              <p className="text-muted-foreground">A detailed breakdown of what each tier offers.</p>
            </div>

            <div className="bg-card rounded-3xl border border-border shadow-xl overflow-hidden">
              <div className="grid grid-cols-5 p-6 border-b border-border bg-muted/50">
                <div className="col-span-1"></div>
                {pricingTiers.map(tier => (
                  <div key={tier.id} className="col-span-1 text-center font-bold font-display text-lg">
                    {tier.name}
                  </div>
                ))}
              </div>
              
              <div className="divide-y divide-border">
                {comparisonFeatures.map((feature, idx) => (
                  <div key={idx} className="grid grid-cols-5 p-6 hover:bg-muted/20 transition-colors">
                    <div className="col-span-1 font-medium flex items-center text-foreground/80">
                      {feature.name}
                    </div>
                    {pricingTiers.map(tier => (
                      <div key={tier.id} className="col-span-1 flex items-center justify-center text-center">
                        {typeof feature[tier.id as keyof typeof feature] === 'boolean' ? (
                          feature[tier.id as keyof typeof feature] ? 
                            <Check className="w-5 h-5 text-accent" /> : 
                            <X className="w-5 h-5 text-muted-foreground/30" />
                        ) : (
                          <span className="text-sm font-medium text-muted-foreground">
                            {feature[tier.id as keyof typeof feature] as string}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
  );
}
