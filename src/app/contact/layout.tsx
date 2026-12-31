import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Al Ikhtisas Al Ouroby for UPVC windows and doors in Qatar. Request a quote, ask a question, or discuss your project with our team.",
  openGraph: {
    title: "Contact Us | Al Ikhtisas Al Ouroby",
    description:
      "Get in touch with Al Ikhtisas Al Ouroby for UPVC windows and doors in Qatar.",
    url: "/contact",
    images: [{ url: "/images/project-2.jpg", width: 1200, height: 630, alt: "Contact Al Ikhtisas Al Ouroby" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Al Ikhtisas Al Ouroby",
    description:
      "Request a quote or discuss your UPVC windows and doors project in Qatar.",
    images: ["/images/project-2.jpg"],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
