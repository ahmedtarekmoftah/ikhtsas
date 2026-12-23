export type ProjectCategory = "Residential" | "Commercial" | "Villas";

export type Project = {
  slug: string;
  title: string;
  location: string;
  category: ProjectCategory;
  image: string;
  alt: string;
  description: string;
  scope: string[];
  highlights: string[];
};

export const projects: Project[] = [
  {
    slug: "luxury-villa-residence",
    title: "Luxury Villa Residence",
    location: "Doha, Qatar",
    category: "Villas",
    image: "/images/project-1.jpg",
    alt: "Modern luxury villa with floor-to-ceiling black-framed windows",
    description:
      "A premium villa project featuring elegant UPVC window and door systems designed to maximize natural light while delivering comfort, insulation, and a clean modern finish.",
    scope: ["UPVC windows", "Sliding systems", "Custom measurements", "On-site installation"],
    highlights: ["Thermal insulation", "Quiet interiors", "Modern black-framed look", "Built for Qatar climate"],
  },
  {
    slug: "private-villa-estate",
    title: "Private Villa Estate",
    location: "Lusail, Qatar",
    category: "Residential",
    image: "/images/project-2.jpg",
    alt: "Luxury home exterior with black-framed windows and warm interior lighting",
    description:
      "A residential estate upgraded with high-performance UPVC windows and doors, combining refined aesthetics with practical durability for everyday living.",
    scope: ["Window replacement", "Door systems", "Weather sealing", "Finishing & handover"],
    highlights: ["Energy efficiency", "Smooth operation", "Elegant profiles", "Low maintenance"],
  },
  {
    slug: "contemporary-family-home",
    title: "Contemporary Family Home",
    location: "Al Waab, Qatar",
    category: "Residential",
    image: "/images/project-3.jpg",
    alt: "Contemporary home with large UPVC windows and outdoor landscaping",
    description:
      "A family home project focused on bright interiors and comfortable living, using UPVC solutions tailored to the villa’s architecture and daily needs.",
    scope: ["Large window openings", "Custom sizing", "Installation", "Quality inspection"],
    highlights: ["More natural light", "Dust protection", "Noise reduction", "Clean modern finish"],
  },
  {
    slug: "modern-glass-facade",
    title: "Modern Glass Facade",
    location: "West Bay, Qatar",
    category: "Commercial",
    image: "/images/photo-2.jpg",
    alt: "Commercial building with modern glass facade",
    description:
      "A commercial project delivering a sharp, professional look with durable window and door systems suited for high-use environments.",
    scope: ["Commercial glazing", "UPVC systems", "Site coordination", "Precision fitting"],
    highlights: ["Professional appearance", "Durable performance", "Comfort control", "Custom fit"],
  },
  {
    slug: "palm-view-villa",
    title: "Palm View Villa",
    location: "The Pearl, Qatar",
    category: "Villas",
    image: "/images/photo-1.jpg",
    alt: "Villa exterior with palm trees and black-framed windows",
    description:
      "A villa project designed around open views and natural light, with UPVC installations that complement the property’s premium outdoor setting.",
    scope: ["Villa windows", "View-facing openings", "Sealing & insulation", "Installation"],
    highlights: ["Open views", "Weather resistance", "Premium finish", "Comfortable interiors"],
  },
  {
    slug: "signature-window-detail",
    title: "Signature Window Detail",
    location: "Msheireb, Qatar",
    category: "Commercial",
    image: "/images/project-4.jpg",
    alt: "Close-up of premium UPVC window installation",
    description:
      "A detail-focused installation showcasing the clean lines, precise fitting, and quality finish of Al Ikhtisas Al Ouroby UPVC systems.",
    scope: ["Detailed installation", "Profile finishing", "Hardware alignment", "Final inspection"],
    highlights: ["Precise detailing", "Clean installation", "Quality hardware", "Long-lasting result"],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
