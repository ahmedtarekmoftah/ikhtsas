"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Gem,
  Hammer,
  Layers,
  Phone,
  Play,
  ShieldCheck,
  Volume2,
  X,
} from "lucide-react";
import HeroHeader from "@/components/HeroHeader";
import SiteFooter from "@/components/SiteFooter";
import { useLang } from "@/lib/i18n";

export default function Home() {
  const { t, lang } = useLang();
  const [storyOpen, setStoryOpen] = useState(false);
  const ar = lang === "ar";

  const solutions = [
    {
      title: ar ? "نوافذ UPVC" : "UPVC Windows",
      description: ar
        ? "أنظمة نوافذ منزلقة ومفصلية وثابتة مصممة لأقصى قدر من الضوء والعزل وسهولة الاستخدام اليومي."
        : "Sliding, casement, and fixed window systems designed for maximum light, insulation, and smooth everyday use.",
      image: "/images/photo-2.jpg",
    },
    {
      title: ar ? "أبواب UPVC" : "UPVC Doors",
      description: ar
        ? "حلول أبواب أنيقة ومتينة تعزز الأمان والراحة ومظهر كل مدخل."
        : "Elegant, durable door solutions that improve security, comfort, and the look of every entrance.",
      image: "/images/photo-3.jpg",
    },
    {
      title: ar ? "حلول مخصصة" : "Custom Solutions",
      description: ar
        ? "تصاميم مصنوعة حسب المقاس لتناسب مساحتك وأسلوبك ومتطلبات مشروعك في قطر."
        : "Made-to-measure designs tailored to your space, style, and project requirements across Qatar.",
      image: "/images/photo-4.jpg",
    },
  ];

  const benefits = [
    { icon: ShieldCheck, title: ar ? "عزل فائق" : "Superior Insulation", text: ar ? "يساعد على إبقاء الداخل أكثر برودة وتقليل استهلاك الطاقة في مناخ قطر." : "Helps keep interiors cooler and reduces energy consumption in Qatar's climate." },
    { icon: Volume2, title: ar ? "تقليل الضوضاء" : "Sound Reduction", text: ar ? "يخلق مساحات داخلية أكثر هدوءاً بتقليل الضوضاء الخارجية." : "Creates quieter indoor spaces by minimizing outside noise and disturbance." },
    { icon: Gem, title: ar ? "أناقة عصرية" : "Modern Elegance", text: ar ? "تصاميم نظيفة وتشطيبات فاخرة تكمل العمارة المعاصرة." : "Clean profiles and premium finishes that complement contemporary architecture." },
    { icon: Hammer, title: ar ? "متانة عالية" : "Built for Durability", text: ar ? "أنظمة UPVC مقاومة للعوامل الجوية ومصممة لأداء موثوق لسنوات." : "Weather-resistant UPVC systems made to perform reliably for years." },
    { icon: Clock3, title: ar ? "صيانة منخفضة" : "Low Maintenance", text: ar ? "سهلة التنظيف ومقاومة للتآكل ومصممة لراحة البال." : "Easy to clean, corrosion-resistant, and designed for hassle-free ownership." },
    { icon: Layers, title: ar ? "مقاس مخصص" : "Custom Fit", text: ar ? "يتم قياس وتصنيع كل مشروع ليتناسب بدقة مع مساحتك ورؤيتك." : "Every project is measured and crafted to match your exact opening and vision." },
  ];

  const projects = [
    { src: "/images/project-1.jpg", alt: ar ? "فيلا حديثة بنوافذ UPVC كبيرة" : "Modern villa with large UPVC windows" },
    { src: "/images/project-2.jpg", alt: ar ? "منزل فاخر بأبواب ونوافذ UPVC" : "Luxury home exterior with UPVC doors and windows" },
    { src: "/images/project-3.jpg", alt: ar ? "مشروع سكني بتركيب نوافذ UPVC" : "Residential project with UPVC window installation" },
    { src: "/images/project-4.jpg", alt: ar ? "تفاصيل وتشطيب نافذة UPVC" : "UPVC window detail and finish" },
  ];

  const checks = ar
    ? ["قطاعات UPVC مميزة مصممة لمناخ قطر", "قياس دقيق وتركيب نظيف وخدمة ما بعد البيع موثوقة", "حلول مخصصة للفلل والشقق والأعمال"]
    : ["Premium UPVC profiles engineered for Qatar's climate", "Precise measurement, clean installation, and reliable aftercare", "Tailored solutions for villas, apartments, and businesses"];

  return (
    <div className="min-h-svh bg-[#1A0208] text-white">
      {/* HERO */}
      <section id="home" className="relative flex min-h-svh w-full flex-col overflow-hidden bg-[#35040e] sm:aspect-[16/9] sm:min-h-0">
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/hero-home-mobile.jpeg"
            alt=""
            fill
            priority
            unoptimized
            className="no-flip object-cover object-center sm:hidden"
            sizes="100vw"
          />
          <Image
            src={ar ? "/hero-home-ar.webp" : "/hero-home-en.webp"}
            alt=""
            fill
            priority
            unoptimized
            className="no-flip hidden object-cover object-[68%_center] sm:block sm:object-center"
            sizes="100vw"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,2,8,0.28)_0%,rgba(20,2,8,0.08)_28%,rgba(20,2,8,0.18)_55%,rgba(20,2,8,0.72)_100%)] sm:bg-none" />

        <HeroHeader active="Home" />

        <div className="relative z-10 flex flex-1 flex-col justify-end px-5 pb-10 pt-8 sm:justify-start sm:px-8 sm:pb-14 sm:pt-[120px] lg:px-12 lg:pb-12 lg:ps-[98px] lg:pt-[50px]">
          <div className="max-w-[640px]">
            <div className="flex items-center gap-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/85 sm:text-xs">{t("hero.eyebrow")}</p>
              <span aria-hidden="true" className="h-px w-24 bg-gradient-to-r from-gold/80 via-gold/30 to-transparent sm:w-32" />
            </div>

            <h1 className="mt-6 text-[clamp(2.8rem,7.2vw,5.8rem)] font-extrabold leading-[0.93] tracking-[-0.04em]">
              <span className="block">{ar ? "مصممة لتدوم" : "Built for"}</span>
              <span className="block">
                {ar ? "وتمنح " : "Lasting "}
                <span className="text-[#F3E5AB]">{ar ? "الراحة" : "Living"}</span>
              </span>
            </h1>

            <p className="mt-5 max-w-[440px] text-[15px] leading-[1.8] text-white/80 sm:text-[16px]">{t("hero.subtitle")}</p>

            <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <Link href="/projects" className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#ff5c7a]/50 bg-[#C20E32] px-6 py-3.5 text-[13px] font-semibold text-white shadow-[0_0_0_1px_rgba(255,92,122,0.18),0_12px_36px_rgba(194,14,50,0.45)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#E11D48] hover:shadow-[0_0_0_1px_rgba(255,92,122,0.35),0_16px_48px_rgba(225,29,72,0.6)] active:scale-[0.99] sm:px-7">
                {t("hero.explore")}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180" strokeWidth={2.2} />
              </Link>

              <button type="button" onClick={() => setStoryOpen(true)} className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/50 bg-transparent px-6 py-3.5 text-[13px] font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white/10 sm:px-7">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/60 transition-transform duration-300 group-hover:scale-110">
                  <Play className="ms-0.5 h-[11px] w-[11px] fill-current rtl:scale-x-[-1]" strokeWidth={1.5} />
                </span>
                {t("hero.watch")}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-[#F4EFEA] px-5 py-16 text-[#1A1A1A] sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <div className="relative">
            <div className="pointer-events-none absolute -start-3 -top-3 h-24 w-24 border-s-[3px] border-t-[3px] border-[#8B0A26] sm:h-32 sm:w-32" />
            <div className="pointer-events-none absolute -bottom-3 -end-3 h-24 w-24 border-b-[3px] border-e-[3px] border-[#8B0A26] sm:h-32 sm:w-32" />
            <div className="relative aspect-[4/4.8] overflow-hidden rounded-sm bg-[#ddd5cf] sm:aspect-[4/4.2]">
              <Image src="/images/about-detail.jpg" alt={ar ? "تفاصيل تركيب نافذة UPVC" : "UPVC window installation detail"} fill className="object-cover" sizes="(min-width: 1024px) 42vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0208]/25 via-transparent to-transparent" />
            </div>
            <div className="absolute bottom-6 start-6 bg-[#4A0515] px-6 py-5 text-white shadow-[0_16px_40px_rgba(0,0,0,0.25)] sm:bottom-8 sm:start-8">
              <p className="text-4xl font-extrabold leading-none tracking-[-0.04em]">16<span className="text-[#F3E5AB]">+</span></p>
              <p className="mt-2 text-[12px] font-medium uppercase tracking-[0.2em] text-white/75">{ar ? "سنوات من الخبرة" : "Years of expertise"}</p>
            </div>
          </div>

          <div>
            <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8B0A26] sm:text-xs">
              <span className="h-px w-8 bg-[#8B0A26]/50" />
              {t("about.eyebrow")}
            </p>
            <h2 className="mt-5 text-[clamp(2rem,4.5vw,3.8rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#1A1A1A]">
              {ar ? "مصنوعة للراحة." : "Crafted for comfort."}
              <span className="block text-[#8B0A26]">{ar ? "ومبنية لتدوم." : "Built to last."}</span>
            </h2>
            <p className="mt-6 max-w-[560px] text-[15px] leading-[1.9] text-[#555555] sm:text-[17px]">
              {ar
                ? "الاختصاص الأوروبي مزود موثوق لنوافذ وأبواب UPVC في قطر. مع أكثر من 16 عاماً من الخبرة، نقدم حلولاً تجمع بين التصميم الأنيق والعزل القوي والأداء طويل الأمد للمنازل الحديثة والمساحات التجارية."
                : "Al Ikhtisas Al Ouroby is a trusted provider of UPVC windows and doors in Qatar. With over 16 years of experience, we deliver solutions that combine elegant design, strong insulation, and long-lasting performance for modern homes and commercial spaces."}
            </p>

            <div className="mt-8 space-y-4">
              {checks.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8B0A26]" strokeWidth={1.8} />
                  <p className="text-[15px] leading-[1.7] text-[#444]">{item}</p>
                </div>
              ))}
            </div>

            <Link href="/about" className="group mt-9 inline-flex items-center gap-2.5 rounded-full bg-[#8B0A26] px-7 py-3.5 text-[13px] font-semibold text-white shadow-[0_10px_28px_rgba(139,10,38,0.25)] transition-all hover:-translate-y-0.5 hover:bg-[#A30D2D]">
              {t("about.cta")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="bg-[linear-gradient(180deg,#35040E_0%,#1F0209_100%)] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[680px]">
              <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#F3E5AB]/90 sm:text-xs">
                <span className="h-px w-8 bg-[#F3E5AB]/60" />
                {t("solutions.eyebrow")}
              </p>
              <h2 className="mt-5 text-[clamp(2rem,4.5vw,3.8rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-white">
                {ar ? "نوافذ وأبواب،" : "Windows & doors,"}
                <span className="block text-[#F3E5AB]">{ar ? "مصنوعة للعيش العصري." : "made for modern living."}</span>
              </h2>
            </div>
            <p className="max-w-[420px] text-[15px] leading-[1.85] text-white/72">
              {ar ? "من النوافذ الأنيقة إلى الأبواب الآمنة، نقدم أنظمة UPVC ترتقي بالراحة والكفاءة والأناقة." : "From elegant windows to secure doors, we provide UPVC systems that elevate comfort, efficiency, and style."}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {solutions.map((item, index) => (
              <article key={item.title} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" sizes="(min-width: 768px) 33vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A0208] via-[#1A0208]/25 to-transparent" />
                  <div className="absolute start-5 top-5 font-mono text-[12px] tracking-[0.16em] text-[#F3E5AB]/90">0{index + 1}</div>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <h3 className="text-[24px] font-bold tracking-[-0.02em] text-white">{item.title}</h3>
                  <p className="mt-3 max-w-[320px] text-[14px] leading-[1.75] text-white/75">{item.description}</p>
                  <div className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-[#F3E5AB]">
                    {t("solutions.learn")}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:scale-x-[-1]" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#FBF7F5] px-5 py-16 text-[#1A1A1A] sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1400px]">
          <div className="mx-auto max-w-[760px] text-center">
            <p className="inline-flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8B0A26] sm:text-xs">
              <span className="h-px w-8 bg-[#8B0A26]/50" />
              {ar ? "لماذا تختارنا" : "Why Choose Us"}
              <span className="h-px w-8 bg-[#8B0A26]/50" />
            </p>
            <h2 className="mt-5 text-[clamp(2rem,4.5vw,3.8rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#1A1A1A]">
              {ar ? "جودة تشعر بها،" : "Quality you can feel,"}
              <span className="block text-[#8B0A26]">{ar ? "كل يوم." : "every day."}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[620px] text-[15px] leading-[1.85] text-[#555555] sm:text-[17px]">
              {ar ? "نجمع بين المواد المميزة والعمل الاحترافي والتصميم المدروس لنقدم حلول UPVC مصممة للحياة في قطر." : "We combine premium materials, expert workmanship, and thoughtful design to deliver UPVC solutions built for life in Qatar."}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="rounded-2xl border border-[#8B0A26]/10 bg-white p-7 shadow-[0_8px_24px_rgba(53,4,14,0.04)] transition-transform duration-300 hover:-translate-y-1">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8B0A26]/[0.08] text-[#8B0A26]">
                    <Icon className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-5 text-[19px] font-bold tracking-[-0.01em] text-[#1A1A1A]">{benefit.title}</h3>
                  <p className="mt-3 text-[14px] leading-[1.8] text-[#5d585a]">{benefit.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-[#F4EFEA] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8B0A26] sm:text-xs">
                <span className="h-px w-8 bg-[#8B0A26]/50" />
                {t("projects.eyebrow")}
              </p>
              <h2 className="mt-5 text-[clamp(2rem,4.5vw,3.8rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#1A1A1A]">
                {ar ? "مساحات تحولت" : "Spaces transformed"}
                <span className="block text-[#8B0A26]">{ar ? "بدقة عالية." : "with precision."}</span>
              </h2>
            </div>
            <Link href="/projects" className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#8B0A26] transition-colors hover:text-[#A30D2D]">
              {t("projects.viewAll")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" strokeWidth={2} />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-12 md:grid-rows-2">
            <div className="group relative min-h-[300px] overflow-hidden rounded-2xl md:col-span-7 md:row-span-2 md:min-h-[620px]">
              <Image src={projects[0].src} alt={projects[0].alt} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(min-width: 768px) 58vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0208]/55 via-transparent to-transparent" />
              <div className="absolute inset-x-6 bottom-6">
                <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F3E5AB]/90">{ar ? "فيلا سكنية" : "Residential Villa"}</p>
                <p className="mt-2 text-[24px] font-bold tracking-[-0.02em] text-white">{ar ? "راحة عصرية بإطار جميل." : "Modern comfort, beautifully framed."}</p>
              </div>
            </div>
            <div className="group relative min-h-[260px] overflow-hidden rounded-2xl md:col-span-5">
              <Image src={projects[1].src} alt={projects[1].alt} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(min-width: 768px) 40vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0208]/45 via-transparent to-transparent" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 md:col-span-5">
              <div className="group relative min-h-[220px] overflow-hidden rounded-2xl">
                <Image src={projects[2].src} alt={projects[2].alt} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(min-width: 768px) 20vw, 100vw" />
              </div>
              <div className="group relative min-h-[220px] overflow-hidden rounded-2xl">
                <Image src={projects[3].src} alt={projects[3].alt} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(min-width: 768px) 20vw, 100vw" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#4A0515_0%,#1F0209_100%)] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-[#E11D48]/20 blur-[100px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-[#F3E5AB]/10 blur-[100px]" />
        <div className="relative mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-[760px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#F3E5AB]/90 sm:text-xs">{t("cta.eyebrow")}</p>
            <h2 className="mt-5 text-[clamp(2rem,4.8vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-white">
              {ar ? "جاهز لتطوير" : "Ready to upgrade your"}
              <span className="block text-[#F3E5AB]">{ar ? "نوافذك وأبوابك؟" : "windows & doors?"}</span>
            </h2>
            <p className="mt-5 max-w-[560px] text-[15px] leading-[1.85] text-white/75 sm:text-[17px]">{t("cta.subtitle")}</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href="/contact" className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#ff5c7a]/50 bg-[#C20E32] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_36px_rgba(194,14,50,0.35)] transition-all hover:scale-[1.02] hover:bg-[#E11D48]">
              {t("cta.button")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" strokeWidth={2.2} />
            </Link>
            <a href="tel:+97444515215" className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/35 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10" dir="ltr">
              <Phone className="h-4 w-4 text-[#F3E5AB]" strokeWidth={1.8} />
              +974 4451 5215
            </a>
          </div>
        </div>
      </section>

      {storyOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-5" role="dialog" aria-modal="true" aria-label={t("hero.watch")}>
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#120106] shadow-2xl">
            <button type="button" onClick={() => setStoryOpen(false)} className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-video">
              <Image src="/images/project-2.jpg" alt="Al Ikhtisas Al Ouroby" fill className="object-cover opacity-70" />
              <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#F3E5AB]/90">Al Ikhtisas Al Ouroby</p>
                  <p className="mt-4 text-2xl font-bold text-white sm:text-3xl">{ar ? "قصتنا قريباً" : "Our story video coming soon"}</p>
                  <p className="mt-3 text-white/70">{ar ? "تواصل معنا لمعرفة المزيد عن حلول UPVC لدينا." : "Contact us to learn more about our UPVC solutions."}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
