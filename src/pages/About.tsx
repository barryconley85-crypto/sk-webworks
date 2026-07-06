import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Shield, Zap, Target, Users, Code, ChevronDown } from 'lucide-react';
import { Link } from 'wouter';
import { testimonials } from '../data/testimonials';
import { faqs } from '../data/faqs';
import { CTASection } from '../components/sections/CTASection';
import * as Accordion from '@radix-ui/react-accordion';

const techStack = [
  { name: 'React', icon: '⚛️' },
  { name: 'Next.js', icon: '▲' },
  { name: 'WordPress', icon: 'W' },
  { name: 'Tailwind CSS', icon: '🌊' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'PHP', icon: '🐘' },
  { name: 'Figma', icon: '🎨' },
  { name: 'Vercel', icon: 'V' }
];

export default function About() {
  useEffect(() => {
    document.title = "About Us | SK WebWorks";
  }, []);

  return (
    <main className="pt-24 pb-0">
        {/* Page Hero */}
        <section className="py-20 bg-primary text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px]" />
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6 tracking-tight">
                  Crafting Digital <br/>
                  <span className="text-gradient">Experiences.</span>
                </h1>
                <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-8">
                  We are a digital agency based in Sheffield, UK, specialising in high-performance websites that help businesses grow.
                </p>
                <div className="flex gap-4">
                  <div className="flex -space-x-4">
                    {[1,2,3,4].map(i => (
                      <div key={i} className={`w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center font-bold text-white shadow-sm ${
                        i===1?'bg-blue-600':i===2?'bg-cyan-600':i===3?'bg-indigo-600':'bg-sky-600'
                      }`}>
                        U{i}
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex text-accent">
                      {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                    <span className="text-sm font-medium">Trusted by UK businesses</span>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="/images/about-office.jpg"
                    alt="SK WebWorks agency workspace"
                    className="w-full h-[500px] object-cover"
                    loading="lazy"
                  />
                  {/* Accent card overlaid on image corner */}
                  <div className="absolute bottom-6 left-6 right-6 bg-primary/80 backdrop-blur-md rounded-xl p-4 text-white border border-white/10">
                    <p className="font-semibold text-sm">Sheffield, South Yorkshire</p>
                    <p className="text-white/70 text-xs mt-0.5">Serving clients across the UK</p>
                  </div>
                </div>
                
                {/* Floating badge */}
                <div className="absolute -bottom-6 -left-6 bg-card text-card-foreground p-6 rounded-2xl shadow-xl border border-border">
                  <div className="text-4xl font-black font-display text-accent mb-1">5+</div>
                  <div className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Years Experience</div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Why Choose SK WebWorks?</h2>
              <p className="text-muted-foreground text-lg">We combine agency-level quality with the personalized attention of a dedicated partner.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Shield, title: "Uncompromising Quality", desc: "Every pixel and line of code is crafted with precision." },
                { icon: Zap, title: "Performance First", desc: "Speed isn't an afterthought, it's built into our foundation." },
                { icon: Target, title: "Results Driven", desc: "We build sites focused on conversion and lead generation." },
                { icon: Users, title: "True Partnership", desc: "We don't disappear after launch. We're here for the long haul." }
              ].map((item, idx) => (
                <div key={idx} className="bg-secondary p-8 rounded-2xl text-center hover:bg-secondary/80 transition-colors">
                  <div className="w-16 h-16 rounded-full bg-background mx-auto flex items-center justify-center mb-6 shadow-sm border border-border">
                    <item.icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold font-display mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="py-20 bg-secondary border-y border-border overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h3 className="text-lg font-bold font-display uppercase tracking-widest text-muted-foreground mb-10">Technologies We Master</h3>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              {techStack.map((tech) => (
                <div key={tech.name} className="flex items-center gap-3 bg-background px-6 py-3 rounded-full border border-border shadow-sm hover:border-accent/50 hover:shadow-md transition-all cursor-default">
                  <span className="text-xl">{tech.icon}</span>
                  <span className="font-medium">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Frequently Asked Questions</h2>
              <p className="text-muted-foreground text-lg">Everything you need to know about working with us.</p>
            </div>

            <Accordion.Root type="single" collapsible className="space-y-4">
              {faqs.map((faq, idx) => (
                <Accordion.Item 
                  key={idx} 
                  value={`item-${idx}`}
                  className="bg-card border border-border rounded-xl overflow-hidden data-[state=open]:border-accent/50 data-[state=open]:shadow-md transition-all"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="flex flex-1 items-center justify-between py-5 px-6 font-medium font-display text-left hover:text-accent transition-colors group">
                      <span className="text-lg">{faq.question}</span>
                      <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ease-[cubic-bezier(0.87,_0,_0.13,_1)] group-data-[state=open]:rotate-180 group-data-[state=open]:text-accent" aria-hidden />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden text-muted-foreground data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                    <div className="pb-5 px-6 pt-0 leading-relaxed border-t border-border/50 mt-2">
                      {faq.answer}
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </section>

        <CTASection />
      </main>
  );
}
