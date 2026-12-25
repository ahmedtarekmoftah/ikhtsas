"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import HeroHeader from "@/components/HeroHeader";
import SiteFooter from "@/components/SiteFooter";
import CtaSection from "@/components/CtaSection";
import { projects } from "@/lib/projects";
import { useLang } from "@/lib/i18n";

type Category = "All Projects" | "Residential" | "Commercial" | "Villas";

export default function ProjectsPage() {
  const [active, setActive] = useState<Category>("All Projects");
  const { t, lang } = useLang();
  const ar = lang === "ar";

  const filters: { key: Category; label: string }[] = [
    { key: "All Projects", label: t("projectsPage.filter.all") },
    { key: "Residential", label: t("projectsPage.filter.residential") },
    { key: "Commercial", label: t("projectsPage.filter.commercial") },
    { key: "Villas", label: t("projectsPage.filter.villas") },
  ];

  const catLabel = (cat: string) => {
    if (!ar) return cat;
    if (cat === "Residential") return "سكني";
    if (cat === "Commercial") return "تجاري";
    if (cat === "Villas") return "فلل";
    return cat;
  };

  const visible = useMemo(() => {
    const filtered = active === "All Projects" ? projects : projects.filter((p) => p.category === active);
    return filtered.slice(0, 3);
  }, [active]);

  return (
    <div className="min-h-svh bg-white text-[#1A1A1A]">
      <div className="bg-[#4A0515]">
        <HeroHeader active="Our Projects" />
      </div>

      <main>
        <section className="relative overflow-hidden bg-white">
          {/* Mobile image on top */}
          <div className="w-full lg:hidden">
            <Image
              src="/zxcv.webp"
              alt={ar ? "مشاريع الاختصاص الأوروبي" : "Al Ikhtisas Al Ouroby projects"}
              width={2200}
              height={1200}
              priority
              unoptimized
              className="h-auto w-full object-cover object-top"
              sizes="100vw"
            />
          </div>

          {/* Desktop image (old layout) */}
          <div className="pointer-events-none absolute end-0 top-0 hidden w-[62%] lg:block">
            <Image
              src="/zxcv.webp"
              alt=""
              width={2200}
              height={2200}
              aria-hidden="true"
              priority
              unoptimized
              className="h-auto w-full object-cover object-top"
              sizes="62vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#ffffff_0%,#ffffff_22%,rgba(255,255,255,0.72)_38%,rgba(255,255,255,0.0)_58%)] rtl:bg-[linear-gradient(270deg,#ffffff_0%,#ffffff_22%,rgba(255,255,255,0.72)_38%,rgba(255,255,255,0.0)_58%)]" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent" />
          </div>

          <div className="relative mx-auto max-w-[1400px] px-5 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-12 lg:px-12 lg:pb-10 lg:pt-20">
            <div className="max-w-[640px]">
              <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#8B0A26]">
                {t("projectsPage.eyebrow")}
              </p>
              <h1 className="mt-5 text-[clamp(2.6rem,5.5vw,4.8rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#7A1030]">
                {t("projectsPage.title")}
              </h1>
              <p className="mt-6 max-w-[560px] text-[16px] leading-[1.85] text-[#4f4a4c] sm:text-[18px]">
                {t("projectsPage.text")}
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                {filters.map((filter) => {
                  const isActive = filter.key === active;
                  return (
                    <button
                      key={filter.key}
                      type="button"
                      onClick={() => setActive(filter.key)}
                      className={
                        isActive
                          ? "rounded-full bg-[#6D0F2B] px-7 py-3 text-[14px] font-semibold text-white shadow-[0_10px_24px_rgba(109,15,43,0.22)] transition-all"
                          : "rounded-full border border-[#d8d2d4] bg-white px-7 py-3 text-[14px] font-medium text-[#3f3a3c] transition-all hover:border-[#8B0A26]/35 hover:text-[#8B0A26]"
                      }
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-fit max-w-full px-5 pb-14 sm:px-8 sm:pb-16 lg:mx-0 lg:me-auto lg:px-12 lg:pb-20">
            <div
              className={`grid gap-5 rounded-[33px] bg-white p-[10px] ${
                visible.length === 1
                  ? "grid-cols-1 md:grid-cols-[minmax(0,430px)]"
                  : visible.length === 2
                    ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-[repeat(2,minmax(0,430px))]"
                    : "grid-cols-1 md:grid-cols-2 xl:grid-cols-[repeat(3,minmax(0,430px))]"
              }`}
            >
              {visible.map((project, index) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group relative overflow-hidden rounded-[1.75rem] bg-[#e9e2e5] shadow-[0_10px_30px_rgba(26,2,8,0.08)]"
                >
                  <div className="relative aspect-[4/3.35] min-h-[280px]">
                    <Image 
                      src={project.image}
                      alt={project.alt}
                      fill
                      priority={index < 3}
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                      sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <span className="inline-flex rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B0A26]">
                        {catLabel(project.category)}
                      </span>
                      <h2 className="mt-3 text-[24px] font-bold tracking-[-0.02em] text-white">
                        {project.title}
                      </h2>
                      <p className="mt-1 text-[14px] text-white/80">
                        {project.location}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            {visible.length === 0 && (
              <p className="py-16 text-center text-[#6d6769]">
                {t("projectsPage.empty")}
              </p>
            )}
          </div>
        </section>
      </main>

      <CtaSection />
      <SiteFooter />
    </div>
  );
}
