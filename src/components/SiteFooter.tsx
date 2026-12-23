"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/i18n";

const links = [
  { href: "/", key: "nav.home" },
  { href: "/about", key: "nav.about" },
  { href: "/projects", key: "nav.projects" },
  { href: "/design", key: "nav.design" },
  { href: "/contact", key: "nav.contact" },
];

export default function SiteFooter() {
  const { t } = useLang();
  return (
    <footer className="border-t border-white/10 bg-[#140106] px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Image
            src="/al-ikhtisas-logos.png"
            alt="Al Ikhtisas Al Ouroby"
            width={335}
            height={491}
            className="no-flip h-14 w-auto brightness-0 invert"
          />
          <p className="mt-5 max-w-[360px] text-[14px] leading-[1.8] text-white/60">
            {t("footer.tagline")}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-[14px] text-white/70">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-white">
              {t(link.key)}
            </Link>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-8 flex max-w-[1400px] flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <p>{t("footer.rights")}</p>
        <p>{t("footer.location")}</p>
      </div>
    </footer>
  );
}
