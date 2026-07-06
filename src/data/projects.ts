export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  imageUrl: string;
  isRealImage?: boolean;
  siteUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    id: "0",
    title: "Summit Travel Group",
    description: "Professional website for the UK's trusted coach hire network, Summit Travel Group. Features service listings, fleet showcase, quote request system and mobile-responsive design.",
    category: "Transport",
    tags: ["React", "Tailwind", "Framer Motion"],
    imageUrl: "/images/portfolio-summit-travel.png",
    isRealImage: true,
    siteUrl: "https://www.summittravelgroup.co.uk",
  },
  {
    id: "1",
    title: "Vanguard Tech Solutions",
    description: "A complete redesign for an IT managed services provider focusing on lead generation and clear service offerings.",
    category: "Business",
    tags: ["React", "Tailwind", "Next.js"],
    imageUrl: "/images/portfolio-vanguard.jpg",
    isRealImage: true,
  },
  {
    id: "2",
    title: "Lumina Training Academy",
    description: "Custom course booking platform with automated enrolment and payment processing for a national training company.",
    category: "Training",
    tags: ["React", "Node.js", "Stripe"],
    imageUrl: "/images/portfolio-training.jpg",
    isRealImage: true
  },
  {
    id: "3",
    title: "Apex Haulage",
    description: "Modern, professional website for a UK logistics firm featuring real-time fleet tracking integration and quote request system.",
    category: "Transport",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    imageUrl: "/images/portfolio-logistics.jpg",
    isRealImage: true
  },
  {
    id: "4",
    title: "Elevate Fitness App",
    description: "High-converting landing page for a new fitness application. Resulted in a 45% increase in beta signups.",
    category: "Landing Pages",
    tags: ["React", "Tailwind", "Vite"],
    imageUrl: "/images/portfolio-elevate.jpg",
    isRealImage: true,
  },
  {
    id: "5",
    title: "Nexus E-Commerce",
    description: "Scalable online storefront for a boutique electronics retailer with advanced product filtering.",
    category: "E-Commerce",
    tags: ["Shopify", "React", "Tailwind"],
    imageUrl: "/images/portfolio-nexus.jpg",
    isRealImage: true,
  },
  {
    id: "6",
    title: "Horizon Accounting",
    description: "Modernisation of a 10-year-old accounting firm website to attract younger demographics and startups.",
    category: "Redesign",
    tags: ["WordPress", "Tailwind", "PHP"],
    imageUrl: "/images/portfolio-horizon.jpg",
    isRealImage: true,
  },
  {
    id: "7",
    title: "Swift Deliveries",
    description: "Driver recruitment and B2B delivery booking portal for a fast-growing local courier service.",
    category: "Transport",
    tags: ["React", "Supabase", "Tailwind"],
    imageUrl: "/images/portfolio-swift.jpg",
    isRealImage: true,
  },
  {
    id: "8",
    title: "Oasis Coffee Roasters",
    description: "E-commerce and subscription platform for an independent specialty coffee roaster.",
    category: "E-Commerce",
    tags: ["Next.js", "Stripe", "Sanity CMS"],
    imageUrl: "/images/portfolio-bakery.jpg",
    isRealImage: true
  }
];
