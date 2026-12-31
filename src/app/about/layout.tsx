import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Al Ikhtisas Al Ouroby, a trusted UPVC windows and doors provider in Qatar with over 16 years of experience in quality, insulation, and craftsmanship.",
  openGraph: {
    title: "About Us | Al Ikhtisas Al Ouroby",
    description:
      "Learn about Al Ikhtisas Al Ouroby, a trusted UPVC windows and doors provider in Qatar with over 16 years of experience.",
    url: "/about",
    images: [{ url: "/about-mobile-hero.jpeg", width: 1200, height: 630, alt: "About Al Ikhtisas Al Ouroby" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Al Ikhtisas Al Ouroby",
    description:
      "Trusted UPVC windows and doors provider in Qatar with over 16 years of experience.",
    images: ["/about-mobile-hero.jpeg"],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
