"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Globe, Menu, Phone, X } from "lucide-react";
import { useLang } from "@/lib/i18n";

const navItems = [
  { key: "nav.home", href: "/", activeKey: "Home" },
  { key: "nav.about", href: "/about", activeKey: "About Us" },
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
          className="inline-flex h-11 w-11 items-center justify-center justify-self-start rounded-full border border-white/30 bg-white/[0.06] text-white backdrop-blur-md transition-colors hover:bg-white/15 xl:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" strokeWidth={1.8} /> : <Menu className="h-5 w-5" strokeWidth={1.8} />}
        </button>

        {/* Brand logo */}
        <div className="flex min-w-0 items-center justify-center lg:justify-start">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Al Ikhtisas Al Ouroby - Home">
            <Image
              src={lang === "ar" ? "/logo-ar.png" : "/logo.webp"}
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
                    ? "rounded-full bg-[#59233B] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_0_24px_rgba(89,35,59,0.45)]"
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
      <div
        className={`fixed inset-0 z-[60] overflow-y-auto bg-[linear-gradient(180deg,#3a1526_0%,#59233B_42%,#1f0d16_100%)] xl:hidden ${
          menuOpen ? "visible pointer-events-auto" : "invisible pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="pointer-events-none absolute -top-24 end-[-4rem] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(89,35,59,0.35)_0%,rgba(89,35,59,0)_70%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute bottom-16 start-[-3rem] h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(243,229,171,0.16)_0%,rgba(243,229,171,0)_70%)]" aria-hidden="true" />

        <div className="relative flex min-h-full flex-col px-6 pb-8 pt-6 sm:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" onClick={() => setMenuOpen(false)} aria-label="Home" tabIndex={menuOpen ? 0 : -1}>
              <Image src={lang === "ar" ? "/logo-ar.png" : "/logo.webp"} alt="Al Ikhtisas Al Ouroby" width={335} height={491} className="no-flip h-[56px] w-auto brightness-0 invert" />
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/[0.08] text-white transition-colors hover:bg-white/[0.14]"
            >
              <X className="h-5 w-5" strokeWidth={1.8} />
            </button>
          </div>

          <p className="mt-10 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#F3E5AB]/70">
            {lang === "en" ? "Navigation" : "القائمة"}
          </p>

          <nav className="mt-5 flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = item.activeKey === active;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  tabIndex={menuOpen ? 0 : -1}
                  className={
                    isActive
                      ? "group flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.12] px-5 py-4 text-[24px] font-semibold tracking-[-0.02em] text-white shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
                      : "group flex items-center justify-between rounded-2xl border border-transparent px-5 py-4 text-[24px] font-semibold tracking-[-0.02em] text-white/72 transition-colors hover:border-white/10 hover:bg-white/[0.05] hover:text-white"
                  }
                >
                  <span>{t(item.key)}</span>
                  <span className={isActive ? "h-2.5 w-2.5 rounded-full bg-[#F3E5AB] shadow-[0_0_0_4px_rgba(243,229,171,0.12)]" : "h-2 w-2 rounded-full bg-white/20 transition-colors group-hover:bg-white/40"} />
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto pt-10">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
                {lang === "en" ? "Get in touch" : "تواصل معنا"}
              </p>
              <a href="tel:+97444515215" className="mt-4 inline-flex items-center gap-3 text-[17px] font-medium text-white" dir="ltr" tabIndex={menuOpen ? 0 : -1}>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#59233B]/80 text-[#F3E5AB]">
                  <Phone className="h-[18px] w-[18px]" strokeWidth={1.8} />
                </span>
                <span className="whitespace-nowrap">+974 4451 5215</span>
              </a>
              <button
                type="button"
                onClick={toggleLang}
                tabIndex={menuOpen ? 0 : -1}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                <Globe className="h-4 w-4" strokeWidth={1.6} />
                {lang === "en" ? "العربية" : "English"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

