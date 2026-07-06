import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasConsented = localStorage.getItem('sk_cookie_consent');
    if (!hasConsented) {
      // Small delay so it doesn't jarringly pop up immediately
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('sk_cookie_consent', 'true');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-[100] p-4 pointer-events-none"
        >
          <div className="container mx-auto max-w-4xl pointer-events-auto">
            <div className="glass-dark rounded-xl p-6 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6 border-accent/20">
              <div className="text-white">
                <h4 className="font-medium mb-1">We value your privacy</h4>
                <p className="text-white/70 text-sm">
                  We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept", you consent to our use of cookies.
                </p>
              </div>
              <div className="flex gap-3 shrink-0">
                <button 
                  onClick={() => setIsVisible(false)}
                  className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors"
                >
                  Decline
                </button>
                <button 
                  onClick={acceptCookies}
                  className="px-6 py-2 text-sm font-medium bg-accent text-white rounded-md hover:bg-accent/90 transition-colors shadow-lg shadow-accent/20"
                >
                  Accept
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
