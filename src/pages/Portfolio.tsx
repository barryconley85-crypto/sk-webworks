import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Code } from 'lucide-react';
import { projects } from '../data/projects';
import { CTASection } from '../components/sections/CTASection';

const categories = ["All", "Business", "E-Commerce", "Landing Pages", "Redesign", "Transport", "Training"];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    document.title = "Portfolio | SK WebWorks";
  }, []);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <main className="pt-24 pb-0">
        {/* Page Hero */}
        <section className="py-20 bg-secondary relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan/10 rounded-full blur-[80px]" />
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6 tracking-tight"
            >
              Our <span className="text-gradient">Work</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed"
            >
              A selection of our latest web design projects.
            </motion.p>
          </div>
        </section>

        <section className="py-16 bg-background min-h-[500px]">
          <div className="container mx-auto px-4 md:px-6">
            
            {/* Filter Bar */}
            <div className="flex flex-wrap justify-center gap-3 mb-16">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat 
                      ? 'bg-primary text-white shadow-md hover-elevate-2' 
                      : 'bg-secondary text-foreground/70 hover:bg-secondary/80 hover:text-foreground'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid */}
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              <AnimatePresence>
                {filteredProjects.map((project) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={project.id}
                    className="group rounded-2xl overflow-hidden bg-card border border-border hover:shadow-xl transition-all duration-500 flex flex-col"
                  >
                    {/* Image Area */}
                    <div className={`w-full ${project.id === "0" ? "aspect-video" : "aspect-[4/3]"} relative overflow-hidden bg-muted`}>
                      {project.isRealImage ? (
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <div className={`w-full h-full ${project.imageUrl}`} />
                      )}
                      <div className="absolute inset-0 bg-primary/30 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-500" />
                      
                      {/* Hover Actions */}
                      <div className="absolute inset-0 flex items-center justify-center gap-4 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {project.siteUrl ? (
                          <a href={project.siteUrl} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center hover:bg-white hover:text-accent transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300" title="Visit Live Site">
                            <ExternalLink className="w-5 h-5" />
                          </a>
                        ) : (
                          <button disabled className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center hover:bg-white hover:text-accent transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 cursor-not-allowed opacity-50" title="Visit Live Site (Demo)">
                            <ExternalLink className="w-5 h-5" />
                          </button>
                        )}
                        <button disabled className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:bg-accent hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75 cursor-not-allowed opacity-50" title="View Source (Demo)">
                          <Github className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="absolute top-4 left-4">
                        <span className="bg-background/90 backdrop-blur-md px-3 py-1 text-xs font-bold rounded-full border border-white/10 shadow-sm text-foreground">
                          {project.category}
                        </span>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-2xl font-bold font-display mb-3">{project.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-border mt-auto">
                        <Code className="w-4 h-4 text-muted-foreground mr-1 self-center" />
                        {project.tags.map(tag => (
                          <span key={tag} className="text-xs font-medium text-foreground/60">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-20 text-muted-foreground">
                <p>No projects found in this category.</p>
              </div>
            )}

          </div>
        </section>

        <CTASection />
      </main>
  );
}
