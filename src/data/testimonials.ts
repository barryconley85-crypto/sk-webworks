export interface Testimonial {
  id: string;
  name: string;
  company: string;
  location: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    company: "Mitchell's Bakery",
    location: "Leeds",
    quote: "SK WebWorks completely transformed our online presence. Our new site is beautiful, fast, and we've seen a 40% increase in online orders within the first month. Highly recommended!",
    rating: 5
  },
  {
    id: "2",
    name: "James Thornton",
    company: "Thornton Logistics",
    location: "Sheffield",
    quote: "Professional, responsive, and incredibly knowledgeable. They built a custom quote system for our haulage business that has saved our team countless hours every week.",
    rating: 5
  },
  {
    id: "3",
    name: "Emma Clarke",
    company: "Clarke Training Academy",
    location: "Manchester",
    quote: "We needed a complex course booking platform and SK WebWorks delivered flawlessly. The design is premium and the backend is so easy for our staff to manage.",
    rating: 5
  },
  {
    id: "4",
    name: "David Roberts",
    company: "Apex Financial",
    location: "London",
    quote: "The level of detail and polish SK WebWorks brought to our project is outstanding. They understood our brand immediately and delivered a site that truly reflects our expertise.",
    rating: 5
  },
  {
    id: "5",
    name: "Chloe Evans",
    company: "Bloom Florists",
    location: "Nottingham",
    quote: "From start to finish, the process was seamless. They explained everything clearly without technical jargon and delivered a stunning e-commerce site ahead of schedule.",
    rating: 5
  },
  {
    id: "6",
    name: "Marcus Johnson",
    company: "TechFlow IT Services",
    location: "Birmingham",
    quote: "As an IT company, we have high standards for web development. SK WebWorks exceeded them all. The performance, code quality, and modern design are top-tier.",
    rating: 5
  }
];
