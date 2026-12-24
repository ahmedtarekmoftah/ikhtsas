"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Globe, Menu, Phone, X } from "lucide-react";
import { useLang } from "@/lib/i18n";

const navItems = [
  { key: "nav.home", href: "/", activeKey: "Home" },
  { key: "nav.about", href: "/about", activeKey: "About Us" },
  { key: "nav.projects", href: "/projects", activeKey: "Our Projects" },
  { key: "nav.design", href: "/design", activeKey: "Design Your Own" },
  { key: "nav.contact", href: "/contact", activeKey: "Contact Us" },
];

export default function HeroHeader({ active = "Home" }: { active?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, toggleLang, t } = useLang();

  return (
    <>
      {/* Header */}
      <header className="relative z-20 grid w-full grid-cols-[44px_1fr_44px] items-center gap-3 px-5 py-5 sm:px-8 lg:flex lg:grid-cols-none lg:justify-between lg:gap-4 lg:px-12 lg:py-7">
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center justify-self-start rounded-full border border-white/30 bg-white/[0.06] backdrop-blur-md transition-colors hover:bg-white/15 xl:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" strokeWidth={1.8} /> : <Menu className="h-5 w-5" strokeWidth={1.8} />}
        </button>

        {/* Brand logo */}
        <div className="flex min-w-0 items-center justify-center lg:justify-start">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Al Ikhtisas Al Ouroby - Home">
            <Image
              src="/logo.webp"
              alt="Al Ikhtisas Al Ouroby"
              width={335}
              height={491}
              priority
              className="no-flip h-[56px] w-auto brightness-0 invert drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)] sm:h-[64px] lg:h-[70px]"
            />
          </Link>
        </div>

        {/* Center nav */}
        <nav className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-black/15 p-1.5 backdrop-blur-md xl:flex">
          {navItems.map((item) => {
            const isActive = item.activeKey === active;
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "rounded-full bg-[#B80F2E] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_0_24px_rgba(225,29,72,0.45)]"
                    : "rounded-full px-4 py-2.5 text-[13px] font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                }
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        {/* Right utilities */}
        <div className="flex shrink-0 items-center justify-end gap-3 lg:gap-4">
          <button
            type="button"
            aria-label="Change language"
            onClick={toggleLang}
            className="hidden items-center gap-2 rounded-full px-2 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white md:inline-flex"
          >
            <Globe className="h-[18px] w-[18px]" strokeWidth={1.6} />
            <span className="tracking-wide">{lang === "en" ? "AR" : "EN"}</span>
            <ChevronDown className="h-4 w-4 text-white/60" strokeWidth={1.6} />
          </button>

          <span className="hidden h-7 w-px bg-white/25 md:block" aria-hidden="true" />

          <a
            href="tel:+97444515215"
            className="hidden items-center gap-2 rounded-full border border-white/40 bg-white/[0.04] px-4 py-2.5 text-[13px] font-semibold tracking-wide text-white backdrop-blur-md transition-all hover:border-white/80 hover:bg-white/10 sm:px-5 lg:inline-flex"
            dir="ltr"
          >
            <Phone className="h-4 w-4 text-white" strokeWidth={1.8} />
            <span className="whitespace-nowrap">+974 4451 5215</span>
          </a>

          <div className="h-11 w-11 xl:hidden" aria-hidden="true" />
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-[#1a0208]/97 backdrop-blur-xl xl:hidden">
          <div className="flex h-full flex-col px-6 py-6 sm:px-8">
            <div className="flex items-center justify-between">
              <Link href="/" onClick={() => setMenuOpen(false)} aria-label="Home">
                <Image src="/logo.webp" alt="Al Ikhtisas Al Ouroby" width={335} height={491} className="no-flip h-[56px] w-auto brightness-0 invert" />
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/[0.06] text-white"
              >
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>

            <nav className="mt-12 flex flex-1 flex-col justify-center gap-2">
              {navItems.map((item) => {
                const isActive = item.activeKey === active;
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={
                      isActive
                        ? "rounded-2xl bg-[#B80F2E] px-5 py-4 text-start text-[28px] font-semibold tracking-[-0.02em] text-white"
                        : "rounded-2xl px-5 py-4 text-start text-[28px] font-semibold tracking-[-0.02em] text-white/78 transition-colors hover:bg-white/5 hover:text-white"
                    }
                  >
                    {t(item.key)}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 border-t border-white/10 pt-6">
              <a href="tel:+97444515215" className="inline-flex items-center gap-3 text-[16px] font-medium text-white" dir="ltr">
                <Phone className="h-5 w-5 text-white" strokeWidth={1.8} />
                +974 4451 5215
              </a>
              <button
                type="button"
                onClick={toggleLang}
                className="mt-5 flex items-center gap-2 text-sm font-medium text-white/75"
              >
                <Globe className="h-4 w-4" strokeWidth={1.6} />
                {lang === "en" ? "العربية" : "English"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

