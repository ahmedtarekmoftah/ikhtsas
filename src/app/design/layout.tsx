import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design Your Own",
  description:
    "Design your own UPVC or aluminum door with Al Ikhtisas Al Ouroby. Choose the system, type, color, and dimensions to match your space.",
  openGraph: {
    title: "Design Your Own | Al Ikhtisas Al Ouroby",
    description:
      "Configure your door by system, type, color, and dimensions with Al Ikhtisas Al Ouroby.",
    url: "/design",
    images: [{ url: "/design-hero.webp", width: 1200, height: 630, alt: "Design your own door - Al Ikhtisas Al Ouroby" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Design Your Own | Al Ikhtisas Al Ouroby",
    description:
      "Configure your door by system, type, color, and dimensions.",
    images: ["/design-hero.webp"],
  },
};

export default function DesignLayout({ children }: { children: React.ReactNode }) {
  return children;
}
