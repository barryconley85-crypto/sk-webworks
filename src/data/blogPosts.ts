export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  imageUrl: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "core-web-vitals-2025",
    title: "Understanding Core Web Vitals in 2025",
    excerpt: "Why website performance is more crucial than ever for your Google rankings and how to optimise for the latest metrics.",
    date: "12 Oct 2024",
    category: "Performance",
    imageUrl: "bg-gradient-to-br from-blue-900 to-slate-800"
  },
  {
    id: "why-local-seo-matters",
    title: "Why Local SEO Matters for UK Businesses",
    excerpt: "A comprehensive guide to dominating local search results and driving more foot traffic to your physical location.",
    date: "28 Sep 2024",
    category: "SEO",
    imageUrl: "bg-gradient-to-tr from-cyan-900 to-blue-900"
  },
  {
    id: "modern-web-design-trends",
    title: "Web Design Trends that Convert in 2025",
    excerpt: "Moving beyond aesthetics: how modern design patterns like glassmorphism and micro-interactions impact conversion rates.",
    date: "05 Sep 2024",
    category: "Design",
    imageUrl: "bg-gradient-to-bl from-slate-800 to-blue-950"
  }
];
