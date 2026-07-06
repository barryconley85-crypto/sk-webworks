export interface PricingTier {
  id: string;
  name: string;
  price: string;
  description: string;
  isPopular?: boolean;
  features: string[];
}

export const pricingTiers: PricingTier[] = [
  {
    id: "starter",
    name: "Starter Website",
    price: "£195",
    description: "Perfect for new businesses needing a professional online presence quickly.",
    features: [
      "Up to 5 Pages",
      "Mobile Responsive Design",
      "Contact Form Integration",
      "Basic On-Page SEO",
      "Social Media Links",
      "1 Round of Revisions"
    ]
  },
  {
    id: "business",
    name: "Business Website",
    price: "£395",
    description: "Ideal for growing businesses that need more features and better visibility.",
    isPopular: true,
    features: [
      "Up to 8 Pages",
      "Mobile Responsive Design",
      "Advanced Contact Forms",
      "Google Maps Integration",
      "Standard On-Page SEO",
      "Image Gallery / Portfolio",
      "2 Rounds of Revisions"
    ]
  },
  {
    id: "professional",
    name: "Professional",
    price: "£695",
    description: "A comprehensive digital solution for established businesses.",
    features: [
      "Up to 15 Pages",
      "Premium Custom Design",
      "Blog / News Section",
      "Booking System Integration",
      "Advanced SEO Setup",
      "Performance Optimisation",
      "Priority Support"
    ]
  },
  {
    id: "custom",
    name: "Custom Development",
    price: "POA",
    description: "For complex web applications, portals, and bespoke systems.",
    features: [
      "Unlimited Pages",
      "Bespoke System Architecture",
      "API Integrations",
      "E-Commerce Functionality",
      "User Portals & Dashboards",
      "Custom Software Development",
      "Dedicated Account Manager"
    ]
  }
];

export const comparisonFeatures = [
  { name: "Pages Included", starter: "Up to 5", business: "Up to 8", professional: "Up to 15", custom: "Unlimited" },
  { name: "Mobile Responsive", starter: true, business: true, professional: true, custom: true },
  { name: "Contact Forms", starter: "Basic", business: "Advanced", professional: "Advanced", custom: "Custom" },
  { name: "SEO Optimisation", starter: "Basic", business: "Standard", professional: "Advanced", custom: "Comprehensive" },
  { name: "Performance Tuning", starter: false, business: true, professional: true, custom: true },
  { name: "Blog Integration", starter: false, business: false, professional: true, custom: true },
  { name: "Custom API Integration", starter: false, business: false, professional: false, custom: true },
];
