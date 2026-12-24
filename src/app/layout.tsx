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

export const metadata: Metadata = {
  title: "Al Ikhtisas Al Ouroby | UPVC Windows & Doors in Qatar",
  description:
    "High-quality UPVC windows and doors in Qatar, combining elegance, insulation, and durability for modern homes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${tajawal.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <Providers><PageTransition>{children}</PageTransition></Providers>
      </body>
    </html>
  );
}
