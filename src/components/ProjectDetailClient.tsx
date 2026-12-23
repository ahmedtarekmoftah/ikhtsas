"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import HeroHeader from "@/components/HeroHeader";
import SiteFooter from "@/components/SiteFooter";
import { projects, type Project } from "@/lib/projects";
import { useLang } from "@/lib/i18n";

export default function ProjectDetailClient({ project }: { project: Project }) {
  const { lang, t } = useLang();
  const ar = lang === "ar";
  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div className="min-h-svh bg-white text-[#1A1A1A]">
      <div className="bg-[#4A0515]">
        <HeroHeader active="Our Projects" />
      </div>

      <main>
        <section className="bg-[#F7F3F1] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          <div className="mx-auto max-w-[1400px]">
            <Link href="/projects" className="inline-flex items-center gap-2 text-[14px] font-medium text-[#8B0A26] transition hover:text-[#A30D2D]">
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={1.8} />
              {ar ? "العودة إلى المشاريع" : "Back to projects"}
            </Link>

            <div className="mt-8 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-14">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#8B0A26]">{project.category}</p>
                <h1 className="mt-5 text-[clamp(2.2rem,5vw,4.2rem)] font-extrabold leading-[1.0] tracking-[-0.04em] text-[#1A1A1A]">
                  {project.title}
                </h1>
                <p className="mt-5 flex items-center gap-2 text-[15px] text-[#5d585a]">
                  <MapPin className="h-4 w-4 text-[#8B0A26]" strokeWidth={1.7} />
                  {project.location}
                </p>
                <p className="mt-6 max-w-[620px] text-[16px] leading-[1.9] text-[#555555] sm:text-[17px]">
                  {project.description}
                </p>
              </div>

              <div className="relative overflow-hidden rounded-[2rem] bg-[#ddd5cf] shadow-[0_16px_40px_rgba(26,2,8,0.10)]">
                <div className="relative aspect-[4/3.2] min-h-[320px]">
                  <Image src={project.image} alt={project.alt} fill priority className="object-cover" sizes="(min-width: 1024px) 55vw, 100vw" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="rounded-[2rem] border border-[#8B0A26]/10 bg-[#FBF7F5] p-8 sm:p-10">
              <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#8B0A26]">{ar ? "نطاق المشروع" : "Project Scope"}</p>
              <h2 className="mt-4 text-[30px] font-bold tracking-[-0.03em] text-[#1A1A1A]">{ar ? "ما الذي قدمناه" : "What we delivered"}</h2>
              <div className="mt-8 space-y-4">
                {project.scope.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8B0A26]" strokeWidth={1.8} />
                    <p className="text-[16px] leading-[1.75] text-[#444]">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#8B0A26]/10 bg-white p-8 sm:p-10">
              <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#8B0A26]">{ar ? "أبرز المميزات" : "Key Highlights"}</p>
              <h2 className="mt-4 text-[30px] font-bold tracking-[-0.03em] text-[#1A1A1A]">{ar ? "مصمم للراحة والأناقة" : "Built for comfort & style"}</h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <div key={item} className="rounded-2xl bg-[#F7F3F1] px-5 py-4">
                    <p className="text-[15px] font-medium text-[#2f2a2c]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F4EFEA] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1400px]">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#8B0A26]">{ar ? "مشاريع أخرى" : "More Projects"}</p>
                <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-extrabold tracking-[-0.04em] text-[#1A1A1A]">{ar ? "استكشف المزيد من أعمالنا" : "Explore more work"}</h2>
              </div>
              <Link href="/projects" className="hidden items-center gap-2 text-[14px] font-semibold text-[#8B0A26] sm:inline-flex">
                {ar ? "كل المشاريع" : "All projects"} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <Link key={item.slug} href={`/projects/${item.slug}`} className="group overflow-hidden rounded-[1.75rem] bg-white shadow-[0_10px_30px_rgba(26,2,8,0.08)]">
                  <div className="relative aspect-[4/3.35]">
                    <Image src={item.image} alt={item.alt} fill className="object-cover transition duration-700 group-hover:scale-[1.03]" sizes="(min-width: 768px) 33vw, 100vw" />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/45 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">{item.category}</p>
                      <p className="mt-2 text-[20px] font-bold tracking-[-0.02em] text-white">{item.title}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[linear-gradient(135deg,#4A0515_0%,#1F0209_100%)] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="relative mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#F3E5AB]/90">{ar ? "ابدأ مشروعك" : "Start your project"}</p>
              <h2 className="mt-5 text-[clamp(2rem,4.5vw,3.8rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-white">
                {ar ? "تريد نتيجة مشابهة؟" : "Want a similar result?"}
                <span className="block text-[#F3E5AB]">{ar ? "لنتحدث." : "Let's talk."}</span>
              </h2>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C20E32] px-7 py-4 text-sm font-semibold text-white">
                {t("cta.button")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <a href="tel:+97444515215" dir="ltr" className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/35 px-7 py-4 text-sm font-semibold text-white">
                <Phone className="h-4 w-4 text-[#F3E5AB]" /> +974 4451 5215
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
