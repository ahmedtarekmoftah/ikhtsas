"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { usePathname } from "next/navigation";
import { useState } from "react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/design", label: "Design Your Own" },
  { href: "/contact", label: "Contact Us" },
];

export default function SiteHeader({ dark = false }: { dark?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { lang } = useLang();

  return (
    <header
      className={
        dark
          ? "absolute inset-x-0 top-0 z-40"
          : "relative z-40 border-b border-line bg-background/95 backdrop-blur-sm"
      }
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-6 px-6 py-4 lg:px-10">
        <Link
          href="/"
          aria-label="Al Ikhtisas Al Ouroby home"
          className="shrink-0"
          onClick={() => setOpen(false)}
        >
          <Image
            src={lang === "ar" ? "/logo-ar.png" : "/logo.webp"}
            alt="Al Ikhtisas Al Ouroby for Engineering & Building"
            width={335}
            height={491}
            priority
            className={`h-14 w-auto sm:h-16 ${dark ? "brightness-0 invert" : ""}`}
          />
        </Link>

        <nav className="hidden items-center gap-8 text-[14px] lg:flex xl:gap-10">
          {nav.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  dark
                    ? `transition ${active ? "font-medium text-white" : "text-white/70 hover:text-white"}`
                    : `transition ${active ? "font-medium text-brand" : "text-muted hover:text-foreground"}`
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+97444915215"
            className={`inline-flex shrink-0 items-center gap-2 text-[14px] font-medium ${dark ? "text-white" : "text-brand"}`}
          >
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path
                d="M6.6 3h2.7l1.4 4-1.9 1.4a12.5 12.5 0 0 0 6.8 6.8L17 13.3l4 1.4v2.7A2.6 2.6 0 0 1 18.4 20C10.5 19.4 4.6 13.5 4 5.6A2.6 2.6 0 0 1 6.6 3Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
            <span className="hidden sm:inline">+974 4491 5215</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className={`ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
              dark
                ? "border-white/25 text-white"
                : "border-line text-foreground"
            }`}
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none">
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div
          className={`border-t px-6 py-4 lg:hidden ${
            dark
              ? "border-white/10 bg-[#3a0110]"
              : "border-line bg-background"
          }`}
        >
          <nav className="flex flex-col">
            {nav.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`border-b py-3 text-[15px] last:border-0 ${
                    dark
                      ? `border-white/10 ${active ? "font-medium text-white" : "text-white/75"}`
                      : `border-line ${active ? "font-medium text-brand" : "text-foreground"}`
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
