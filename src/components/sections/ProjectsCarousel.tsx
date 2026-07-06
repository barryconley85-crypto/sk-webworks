import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { projects } from '../../data/projects';

export function ProjectsCarousel() {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: 'start' });
  const recentProjects = projects.slice(0, 4);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Latest Work</h2>
            <p className="text-muted-foreground text-lg">
              Explore our recent projects and digital transformations.
            </p>
          </div>
          <Link href="/portfolio" className="hidden md:inline-flex items-center text-accent font-medium hover:underline">
            View All Projects <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-4 md:-ml-6">
            {recentProjects.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex-none w-full sm:w-1/2 lg:w-1/3 pl-4 md:pl-6"
              >
                <div className="group relative overflow-hidden rounded-2xl bg-card border border-border h-full flex flex-col">
                  {/* Image Placeholder */}
                  <div className={`aspect-[4/3] w-full relative overflow-hidden bg-muted`}>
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
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500" />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Link href={`/portfolio`} className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                        <ExternalLink className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                  
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex items-center gap-2 mb-3 text-xs font-medium text-accent">
                      <span>{project.category}</span>
                    </div>
                    <h3 className="text-xl font-bold font-display mb-2">{project.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-6 flex-grow">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-xs bg-secondary px-2.5 py-1 rounded-md text-foreground/70">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="mt-10 text-center md:hidden">
          <Link href="/portfolio" className="inline-flex items-center text-accent font-medium hover:underline">
            View All Projects <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
