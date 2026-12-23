"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, BadgeCheck, Eye, Handshake, Phone, Ruler, ShieldCheck, Target, Users, Wrench } from "lucide-react";
import HeroHeader from "@/components/HeroHeader";
import SiteFooter from "@/components/SiteFooter";
import { useLang } from "@/lib/i18n";

export default function AboutPage() {
  const { lang, t } = useLang();
  const ar = lang === "ar";

  const pillars = [
    { icon: Award, title: t("about.pillar1.title"), lead: t("about.pillar1.lead"), text: t("about.pillar1.text") },
    { icon: Users, title: t("about.pillar2.title"), lead: t("about.pillar2.lead"), text: t("about.pillar2.text") },
    { icon: Handshake, title: t("about.pillar3.title"), lead: t("about.pillar3.lead"), text: t("about.pillar3.text") },
  ];

  const values = [
    { icon: ShieldCheck, title: ar ? "جودة مميزة" : "Premium Quality", text: ar ? "نستخدم أنظمة UPVC موثوقة مصممة للمتانة والعزل والأداء طويل الأمد." : "We use trusted UPVC systems built for durability, insulation, and long-term performance." },
    { icon: Ruler, title: ar ? "مصمم حسب المقاس" : "Made to Measure", text: ar ? "يتم قياس كل نافذة وباب بدقة وتصنيعه ليناسب مساحتك تماماً." : "Every window and door is precisely measured and tailored to fit your space perfectly." },
    { icon: Wrench, title: ar ? "تركيب احترافي" : "Expert Installation", text: ar ? "يقدم فريقنا ذو الخبرة تركيباً نظيفاً ودقيقاً مع الاهتمام بكل التفاصيل." : "Our experienced team delivers clean, accurate installation with attention to every detail." },
    { icon: BadgeCheck, title: ar ? "دعم موثوق" : "Reliable Support", text: ar ? "من الاستشارة إلى ما بعد التركيب، نقف وراء عملنا بخدمة يمكن الاعتماد عليها." : "From consultation to aftercare, we stand behind our work with dependable service." },
  ];

  return (
    <div className="min-h-svh bg-[#1F0209] text-white">
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#4A0515_0%,#1F0209_100%)] text-white">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-top bg-no-repeat rtl-flip"
            style={{ backgroundImage: "url('/about-house.jpg')" }}
          />
          <div className="relative z-10">
            <HeroHeader active="About Us" />

            <div className="px-5 pb-24 pt-6 sm:px-8 sm:pb-28 sm:pt-10 lg:px-12 lg:pb-36 lg:pt-14">
              <div className="max-w-[680px]">
                <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/80 sm:text-xs">
                  {t("aboutPage.eyebrow")}
                  <span
                    aria-hidden="true"
                    className="h-px w-24 bg-gradient-to-r from-gold/80 via-gold/30 to-transparent sm:w-36"
                  />
                </p>

                <h1 className="mt-5 text-[clamp(2.4rem,5.6vw,4.6rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-white">
                  {t("aboutPage.title")}
                  <span className="block">{t("aboutPage.title2")}</span>
                </h1>

                <p className="mt-6 max-w-xl text-[16px] leading-[1.85] text-white/90 sm:text-[19px]">
                  {t("aboutPage.text")}
                </p>
              </div>
            </div>

            <div className="w-full">
              <Image
                src="/about-cardxv.png"
                alt={
                  ar
                    ? "خبرة وجودة وثقة الاختصاص الأوروبي"
                    : "Al Ikhtisas Al Ouroby experience, quality, and trust"
                }
                width={1152}
                height={864}
                className="block h-auto w-full"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[#F4EFEA] px-5 py-16 text-[#1A1A1A] sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
            <div>
              <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8B0A26] sm:text-xs">
                <span className="h-px w-8 bg-[#8B0A26]/50" />
                {t("aboutPage.valuesEyebrow")}
              </p>
              <h2 className="mt-5 text-[clamp(2rem,4.5vw,3.7rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-[#1A1A1A]">
                {t("aboutPage.valuesTitle")}
                <span className="block text-[#8B0A26]">
                  {t("aboutPage.valuesTitle2")}
                </span>
              </h2>
            </div>
            <p className="max-w-[620px] text-[16px] leading-[1.9] text-[#555555] sm:text-[17px] lg:ms-auto">
              {t("aboutPage.valuesText")}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {values.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[1.75rem] border border-[#8B0A26]/10 bg-white p-7 shadow-[0_10px_30px_rgba(53,4,14,0.05)]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8B0A26]/[0.08] text-[#8B0A26]">
                    <Icon className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-5 text-[20px] font-bold tracking-[-0.01em] text-[#1A1A1A]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.8] text-[#5d585a]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* VISION / MISSION */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-8 lg:grid-cols-2">
          <div className="rounded-[2rem] bg-[#F8F4F2] p-8 sm:p-10">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8B0A26] text-white">
                <Eye className="h-6 w-6" strokeWidth={1.7} />
              </span>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8B0A26]">
                {t("aboutPage.vision")}
              </p>
            </div>
            <p className="mt-6 max-w-[520px] text-[18px] leading-[1.9] text-[#3f3a3c] sm:text-[20px]">
              {t("aboutPage.visionText")}
            </p>
          </div>
          <div className="rounded-[2rem] bg-[#35040E] p-8 text-white sm:p-10">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#F3E5AB]">
                <Target className="h-6 w-6" strokeWidth={1.7} />
              </span>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F3E5AB]/90">
                {t("aboutPage.mission")}
              </p>
            </div>
            <p className="mt-6 max-w-[520px] text-[18px] leading-[1.9] text-white/82 sm:text-[20px]">
              {t("aboutPage.missionText")}
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#4A0515_0%,#1F0209_100%)] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 top-0 h-72 w-72 rounded-full bg-[#E11D48]/20 blur-[100px]"
        />
        <div className="relative mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-[720px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#F3E5AB]/90 sm:text-xs">
              {t("nav.contact")}
            </p>
            <h2 className="mt-5 text-[clamp(2rem,4.6vw,3.8rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-white">
              {t("aboutPage.ctaTitle")}
            </h2>
            <p className="mt-5 max-w-[560px] text-[15px] leading-[1.85] text-white/75 sm:text-[17px]">
              {t("aboutPage.ctaText")}
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#ff5c7a]/50 bg-[#C20E32] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_36px_rgba(194,14,50,0.35)] transition-all hover:scale-[1.02] hover:bg-[#E11D48]"
            >
              {t("cta.button")}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180"
                strokeWidth={2.2}
              />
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

      <SiteFooter />
    </div>
  );
}
