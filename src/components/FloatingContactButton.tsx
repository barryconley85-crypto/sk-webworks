import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Link } from 'wouter';

export function FloatingContactButton() {
  return (
    <Link 
      href="/contact"
      className="fixed bottom-6 left-6 z-40 p-4 rounded-full bg-accent text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:bg-accent/90 transition-all hover:scale-110 group"
      aria-label="Contact Us"
    >
      <MessageCircle className="w-6 h-6" />
      
      {/* Tooltip */}
      <span className="absolute left-full ml-4 top-1/2 -translate-y-1/2 bg-primary text-white text-xs font-medium px-3 py-1.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Get a Quote
        <span className="absolute top-1/2 -left-1 -translate-y-1/2 border-[6px] border-transparent border-r-primary border-l-0"></span>
      </span>
    </Link>
  );
}
