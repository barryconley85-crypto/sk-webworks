import React from 'react';
import { Link } from 'wouter';
import { Github, Linkedin, Facebook, Mail, ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Col 1 */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group inline-flex">
              <div className="w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center font-display font-bold text-lg group-hover:bg-cyan transition-colors">
                SK
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                WebWorks<span className="text-accent">.</span>
              </span>
            </Link>
            <p className="text-white/70 max-w-sm">
              Modern websites that help businesses grow. We build fast, responsive, SEO-friendly websites for UK businesses.
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Services', 'Portfolio', 'Pricing', 'About', 'Contact'].map((link) => (
                <li key={link}>
                  <Link href={link === 'Home' ? '/' : `/${link.toLowerCase()}`} className="text-white/70 hover:text-accent transition-colors flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-accent" /> {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-white">Services</h4>
            <ul className="space-y-3">
              {['Business Websites', 'Landing Pages', 'SEO Improvements', 'Website Maintenance', 'Website Hosting'].map((service) => (
                <li key={service}>
                  <Link href="/services" className="text-white/70 hover:text-accent transition-colors flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-accent" /> {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-white">Connect With Us</h4>
            <div className="flex gap-4 mb-8">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-accent hover:text-white transition-all hover:-translate-y-1">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-accent hover:text-white transition-all hover:-translate-y-1">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-accent hover:text-white transition-all hover:-translate-y-1">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="mailto:hello@skwebworks.co.uk" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-accent hover:text-white transition-all hover:-translate-y-1">
                <Mail className="w-5 h-5" />
              </a>
            </div>
            
            <h4 className="font-display font-bold text-lg mb-4 text-white">Newsletter</h4>
            <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }}>
              <input 
                type="email" 
                placeholder="Email address" 
                required
                className="bg-white/5 border border-white/10 rounded-md px-4 py-2 w-full text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button 
                type="submit"
                className="bg-accent hover:bg-accent/90 text-white rounded-md px-4 py-2 font-medium transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>© {new Date().getFullYear()} SK WebWorks. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
          <p className="flex items-center gap-1">
            Crafted with <span className="text-red-500">❤️</span> in Sheffield, UK
          </p>
        </div>
      </div>
    </footer>
  );
}
