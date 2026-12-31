import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Tajawal } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import PageTransition from "@/components/PageTransition";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://euro-upvc.qa";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Al Ikhtisas Al Ouroby | UPVC Windows & Doors in Qatar",
    template: "%s | Al Ikhtisas Al Ouroby",
  },
  description:
    "High-quality UPVC windows and doors in Qatar, combining elegance, insulation, and durability for modern homes.",
  keywords: [
    "UPVC windows Qatar",
    "UPVC doors Qatar",
    "Al Ikhtisas Al Ouroby",
    "windows and doors Doha",
    "UPVC installation Qatar",
  ],
  openGraph: {
    type: "website",
    locale: "en_QA",
    url: "/",
    siteName: "Al Ikhtisas Al Ouroby",
    title: "Al Ikhtisas Al Ouroby | UPVC Windows & Doors in Qatar",
    description:
      "High-quality UPVC windows and doors in Qatar, combining elegance, insulation, and durability for modern homes.",
    images: [
      {
        url: "/hero-home-en.webp",
        width: 1200,
        height: 630,
        alt: "Al Ikhtisas Al Ouroby UPVC windows and doors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Al Ikhtisas Al Ouroby | UPVC Windows & Doors in Qatar",
    description:
      "High-quality UPVC windows and doors in Qatar, combining elegance, insulation, and durability for modern homes.",
    images: ["/hero-home-en.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${tajawal.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var l=localStorage.getItem('lang');if(l==='ar'){document.documentElement.lang='ar';document.documentElement.dir='rtl';document.documentElement.dataset.lang='ar';document.documentElement.style.visibility='hidden';setTimeout(function(){document.documentElement.style.visibility='';},1500);}else{document.documentElement.lang='en';document.documentElement.dir='ltr';document.documentElement.dataset.lang='en';document.documentElement.style.visibility='';}}catch(e){document.documentElement.style.visibility='';}})();`,
          }}
        />
        <Providers><PageTransition>{children}</PageTransition></Providers>
      </body>
    </html>
  );
}
