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
      <section className="relative flex min-h-svh flex-col  bg-[linear-gradient(135deg,#4A0515_0%,#1F0209_100%)] text-white">
        <div className="relative flex min-h-svh flex-1 flex-col">
          <div aria-hidden="true" className="absolute inset-0">
            <Image src="/about-mobile-hero.jpeg" alt="" fill priority unoptimized className="object-cover object-center sm:hidden" sizes="100vw" />
            <Image src="/about-heros.webp" alt="" fill priority unoptimized className="hidden object-cover object-top sm:block" sizes="100vw" />
            <div className="absolute inset-0 bg-black/25 sm:bg-black/0" />
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/70 via-black/20 to-transparent sm:hidden" />
          </div>
          <div className="relative z-50 flex flex-1 flex-col">
            <HeroHeader active="About Us" />

            <div className="flex flex-1 flex-col justify-end px-5 pb-24 pt-6 sm:justify-center sm:px-8 sm:pb-28 sm:pt-10 lg:px-12 lg:pb-36 lg:pt-14">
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
          </div>
          {/* Curved bottom */}
          <div className="relative -mb-[2px] h-[60px] w-full overflow-hidden sm:h-[82px] lg:h-[102px]">
            <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="absolute -bottom-px left-0 block h-[calc(100%+2px)] w-full" aria-hidden="true">
              <path d="M0,102 L0,40 C180,80 360,100 720,70 C1080,40 1260,10 1440,35 L1440,102 Z" fill="#ffffff" />
            </svg>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
          <div className="relative overflow-hidden rounded-[2rem] min-h-[340px] sm:min-h-[440px]">
            <Image
              src="/images/project-3.jpg"
              alt={ar ? "فيلا حديثة بنوافذ UPVC" : "Modern villa with UPVC windows"}
              fill
              quality={95} className="object-cover"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A0208]/35 via-transparent to-transparent" />
            <div className="absolute bottom-6 start-6 rounded-2xl bg-white/92 px-5 py-4 shadow-[0_12px_28px_rgba(0,0,0,0.16)] backdrop-blur-sm">
              <p className="text-[34px] font-extrabold leading-none tracking-[-0.04em] text-[#8B0A26]">16<span className="text-[#D4A24C]">+</span></p>
              <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#5f5a5c]">{ar ? "عاماً من الخبرة" : "Years of experience"}</p>
            </div>
          </div>

          <div>
            <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8B0A26] sm:text-xs">
              <span className="h-px w-8 bg-[#8B0A26]/50" />
              {ar ? "لماذا يثق بنا العملاء" : "Why clients trust us"}
            </p>
            <h2 className="mt-5 text-[clamp(2rem,4.4vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#1A1A1A]">
              {ar ? "خبرة وجودة" : "Experience & quality"}
              <span className="block text-[#8B0A26]">{ar ? "تبني الثقة." : "you can rely on."}</span>
            </h2>
            <p className="mt-5 max-w-[560px] text-[16px] leading-[1.9] text-[#555555] sm:text-[17px]">
              {ar
                ? "نجمع بين الخبرة الطويلة والمعايير العالمية وخدمة موثوقة لنقدم حلول نوافذ وأبواب تستحق ثقة عملائنا."
                : "We combine long experience, international standards, and reliable service to deliver window and door solutions our clients can trust."}
            </p>

            <div className="mt-9 space-y-5">
              <div className="flex items-start gap-4 border-b border-[#8B0A26]/10 pb-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#8B0A26]/[0.08] text-[#8B0A26]">
                  <Award className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <div>
                  <p className="text-[19px] font-bold text-[#1A1A1A]">{ar ? "الخبرة" : "Experience"}</p>
                  <p className="mt-1 text-[15px] leading-[1.75] text-[#5d585a]">{ar ? "أكثر من 16 عامًا في السوق القطري." : "More than 16 years in the Qatar market."}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 border-b border-[#8B0A26]/10 pb-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#8B0A26]/[0.08] text-[#8B0A26]">
                  <BadgeCheck className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <div>
                  <p className="text-[19px] font-bold text-[#1A1A1A]">{ar ? "الجودة" : "Quality"}</p>
                  <p className="mt-1 text-[15px] leading-[1.75] text-[#5d585a]">{ar ? "معايير عالمية ومواد موثوقة تدوم طويلاً." : "International standards and trusted materials built to last."}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#8B0A26]/[0.08] text-[#8B0A26]">
                  <Handshake className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <div>
                  <p className="text-[19px] font-bold text-[#1A1A1A]">{ar ? "الثقة" : "Trust"}</p>
                  <p className="mt-1 text-[15px] leading-[1.75] text-[#5d585a]">{ar ? "مئات العملاء الراضين عن نتائجنا وخدمتنا." : "Hundreds of clients satisfied with our results and service."}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[#F4EFEA] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:items-start lg:gap-14">
            <div>
              <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8B0A26] sm:text-xs">
                <span className="h-px w-8 bg-[#8B0A26]/50" />
                {t("aboutPage.valuesEyebrow")}
              </p>
              <h2 className="mt-5 text-[clamp(2rem,4.5vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#1A1A1A]">
                {t("aboutPage.valuesTitle")}
                <span className="block text-[#8B0A26]">{t("aboutPage.valuesTitle2")}</span>
              </h2>
              <p className="mt-6 max-w-[420px] text-[16px] leading-[1.9] text-[#555555] sm:text-[17px]">
                {t("aboutPage.valuesText")}
              </p>
              <div className="mt-8 h-px w-24 bg-[#8B0A26]/25" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {values.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group rounded-[1.5rem] border border-[#8B0A26]/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(53,4,14,0.08)]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8B0A26] text-white shadow-[0_8px_18px_rgba(139,10,38,0.18)]">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <span className="font-mono text-[12px] tracking-[0.16em] text-[#8B0A26]/45">0{i + 1}</span>
                    </div>
                    <h3 className="mt-5 text-[20px] font-bold tracking-[-0.01em] text-[#1A1A1A]">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.8] text-[#5d585a]">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* MISSION / VISION */}
      <section className="relative overflow-hidden bg-[#35040e] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-[#E11D48]/15 blur-[100px]" />
          <div className="absolute right-0 top-0 h-full w-[28%] bg-white/[0.03]" />
        </div>

        <div className="relative mx-auto max-w-[1400px]">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-14">
            <div>
              <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#F3E5AB]/90 sm:text-xs">
                <span className="h-px w-8 bg-[#F3E5AB]/60" />
                {ar ? "رؤيتنا ورسالتنا" : "Our Vision & Mission"}
              </p>
              <h2 className="mt-5 text-[clamp(2rem,4.5vw,3.8rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-white">
                {ar ? "غاية واضحة" : "A clear purpose."}
                <span className="block text-[#F3E5AB]">{ar ? "ومعايير لا نتنازل عنها." : "Standards we never compromise."}</span>
              </h2>
            </div>
            <p className="max-w-[560px] text-[16px] leading-[1.9] text-white/70 sm:text-[17px] lg:justify-self-end">
              {ar
                ? "نؤمن بأن النوافذ والأبواب ليست مجرد تفاصيل، بل جزء أساسي من راحة المكان وجماله وجودة العيش فيه."
                : "We believe windows and doors are more than details — they shape comfort, beauty, and the quality of everyday living."}
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm sm:p-9">
              <div className="absolute -end-4 -top-8 text-[120px] font-extrabold leading-none text-white/[0.04]">01</div>
              <div className="relative">
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3E5AB] text-[#35040e]">
                    <Eye className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F3E5AB]/80">{ar ? "الرؤية" : "Vision"}</p>
                    <h3 className="mt-1 text-[30px] font-bold tracking-[-0.02em] text-white">{ar ? "رؤيتنا" : "Our Vision"}</h3>
                  </div>
                </div>
                <p className="mt-7 max-w-[500px] text-[18px] leading-[1.95] text-white/78 sm:text-[20px]">
                  {t("aboutPage.visionText")}
                </p>
                <div className="mt-8 h-px w-full bg-gradient-to-r from-[#F3E5AB]/35 to-transparent rtl:bg-gradient-to-l" />
                <p className="mt-5 text-[13px] font-medium tracking-[0.08em] text-white/45">{ar ? "نحو الريادة في حلول UPVC" : "Toward leadership in UPVC solutions"}</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.03)_100%)] p-7 sm:p-9">
              <div className="absolute -end-4 -top-8 text-[120px] font-extrabold leading-none text-white/[0.04]">02</div>
              <div className="relative">
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F3E5AB]/30 bg-[#F3E5AB]/10 text-[#F3E5AB]">
                    <Target className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F3E5AB]/80">{ar ? "الرسالة" : "Mission"}</p>
                    <h3 className="mt-1 text-[30px] font-bold tracking-[-0.02em] text-white">{ar ? "مهمتنا" : "Our Mission"}</h3>
                  </div>
                </div>
                <p className="mt-7 max-w-[500px] text-[18px] leading-[1.95] text-white/78 sm:text-[20px]">
                  {t("aboutPage.missionText")}
                </p>
                <div className="mt-8 h-px w-full bg-gradient-to-r from-[#F3E5AB]/35 to-transparent rtl:bg-gradient-to-l" />
                <p className="mt-5 text-[13px] font-medium tracking-[0.08em] text-white/45">{ar ? "جودة تُرى وتُحس كل يوم" : "Quality you see and feel every day"}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1400px]">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#8B0A26]/10 bg-[#FBF7F5] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="pointer-events-none absolute -end-16 -top-16 h-56 w-56 rounded-full bg-[#8B0A26]/[0.05]" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-10 start-10 h-32 w-32 rounded-full bg-[#F3E5AB]/40 blur-2xl" aria-hidden="true" />

            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-10">
              <div className="max-w-[760px]">
                <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8B0A26] sm:text-xs">
                  <span className="h-px w-8 bg-[#8B0A26]/50" />
                  {ar ? "ابدأ مشروعك معنا" : "Start your project with us"}
                </p>
                <h2 className="mt-5 text-[clamp(2rem,4.8vw,3.8rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#1A1A1A]">
                  {ar ? "جاهز لتحويل مساحتك؟" : "Ready to transform your space?"}
                  <span className="block text-[#8B0A26]">{ar ? "دعنا نساعدك." : "Let us help."}</span>
                </h2>
                <p className="mt-5 max-w-[560px] text-[16px] leading-[1.9] text-[#555555] sm:text-[17px]">
                  {t("aboutPage.ctaText")}
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col lg:items-stretch">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#8B0A26] px-8 py-4 text-[15px] font-semibold text-white shadow-[0_12px_28px_rgba(139,10,38,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#A30D2D]"
                >
                  {t("cta.button")}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" strokeWidth={2.2} />
                </Link>
                <a
                  href="tel:+97444515215"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-[#8B0A26]/20 bg-white px-8 py-4 text-[15px] font-semibold text-[#1A1A1A] transition-colors hover:border-[#8B0A26]/40"
                  dir="ltr"
                >
                  <Phone className="h-4 w-4 text-[#8B0A26]" strokeWidth={1.8} />
                  +974 4451 5215
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
