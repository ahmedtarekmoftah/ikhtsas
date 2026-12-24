"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";

export default function CtaSection() {
  const { t, lang } = useLang();
  const ar = lang === "ar";
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#4A0515_0%,#1F0209_100%)] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-0 h-72 w-72 rounded-full bg-[#E11D48]/20 blur-[100px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-12 bottom-0 h-56 w-56 rounded-full bg-[#F3E5AB]/10 blur-[90px]" />
      <div className="relative mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-[720px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#F3E5AB]/90 sm:text-xs">
            {ar ? "ابدأ مشروعك" : "Start your project"}
          </p>
          <h2 className="mt-5 text-[clamp(2rem,4.6vw,3.8rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-white">
            {ar ? "جاهز لتحويل مساحتك؟" : "Ready to upgrade your space?"}
            <span className="block text-[#F3E5AB]">{ar ? "دعنا نساعدك." : "Let’s build it together."}</span>
          </h2>
          <p className="mt-5 max-w-[560px] text-[15px] leading-[1.85] text-white/75 sm:text-[17px]">
            {t("aboutPage.ctaText")}
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C20E32] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_36px_rgba(194,14,50,0.35)] transition-all hover:scale-[1.02] hover:bg-[#E11D48]"
          >
            {t("cta.button")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" strokeWidth={2.2} />
          </Link>
          <a
            href="tel:+97444515215"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/35 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            dir="ltr"
          >
            <Phone className="h-4 w-4 text-[#F3E5AB]" strokeWidth={1.8} />
            +974 4451 5215
          </a>
        </div>
      </div>
    </section>
  );
}
