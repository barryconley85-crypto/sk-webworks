export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: "business-websites",
    title: "Business Websites",
    description: "Custom websites designed to build trust and generate leads.",
    iconName: "Briefcase",
    features: ["Custom design", "Mobile responsive", "Lead generation forms", "CMS integration"]
  },
  {
    id: "training-companies",
    title: "Training Company Websites",
    description: "Specialist sites with course listings and booking functionality.",
    iconName: "GraduationCap",
    features: ["Course management", "Online booking", "Payment gateways", "Student portals"]
  },
  {
    id: "transport-logistics",
    title: "Transport Industry Websites",
    description: "Robust websites for fleet and logistics companies to attract clients.",
    iconName: "Truck",
    features: ["Quote calculators", "Service area maps", "Fleet showcases", "Driver recruitment forms"]
  },
  {
    id: "landing-pages",
    title: "Landing Pages",
    description: "High-converting single-page campaigns for specific marketing pushes.",
    iconName: "Target",
    features: ["A/B testing ready", "Optimised CTAs", "Fast loading", "Analytics integration"]
  },
  {
    id: "redesigns",
    title: "Website Redesigns",
    description: "Transform dated websites into modern, high-converting assets.",
    iconName: "RefreshCw",
    features: ["Modern UI/UX", "Content migration", "SEO preservation", "Performance boost"]
  },
  {
    id: "maintenance",
    title: "Website Maintenance",
    description: "Ongoing support, security updates, and content management.",
    iconName: "Wrench",
    features: ["Security patches", "Uptime monitoring", "Content updates", "Regular backups"]
  },
  {
    id: "seo",
    title: "SEO Improvements",
    description: "Technical and on-page SEO to help you rank higher.",
    iconName: "TrendingUp",
    features: ["Keyword research", "Technical audits", "Speed optimisation", "Local SEO"]
  },
  {
    id: "hosting",
    title: "Website Hosting",
    description: "Fast, reliable, and secure managed hosting.",
    iconName: "Server",
    features: ["99.9% uptime", "SSL certificates", "Global CDN", "Daily backups"]
  },
  {
    id: "performance",
    title: "Performance Optimisation",
    description: "Core Web Vitals improvements for lightning-fast speeds.",
    iconName: "Zap",
    features: ["Image optimisation", "Code minification", "Caching setup", "Lighthouse scoring"]
  }
];
