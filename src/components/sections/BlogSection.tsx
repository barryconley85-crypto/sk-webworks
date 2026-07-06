import React from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import { blogPosts } from '../../data/blogPosts';

export function BlogSection() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Latest Insights</h2>
            <p className="text-muted-foreground text-lg">
              Tips, trends, and tutorials on web design, SEO, and growing your digital presence.
            </p>
          </div>
          <Link href="#" className="hidden md:inline-flex items-center text-accent font-medium hover:underline">
            View All Articles <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, idx) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-background rounded-2xl overflow-hidden border border-border group hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image Placeholder */}
              <div className={`h-48 w-full ${post.imageUrl} relative overflow-hidden`}>
                <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1 text-xs font-medium rounded-full z-10">
                  {post.category}
                </div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
              </div>

              <div className="p-6">
                <div className="flex items-center text-sm text-muted-foreground mb-3 gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
                
                <h3 className="text-xl font-bold font-display mb-3 group-hover:text-accent transition-colors line-clamp-2">
                  <Link href={`#`}>{post.title}</Link>
                </h3>
                
                <p className="text-muted-foreground mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <Link href={`#`} className="inline-flex items-center text-primary font-medium hover:text-accent transition-colors dark:text-white dark:hover:text-accent">
                  Read More <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
        
        <div className="mt-10 text-center md:hidden">
          <Link href="#" className="inline-flex items-center text-accent font-medium hover:underline">
            View All Articles <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
