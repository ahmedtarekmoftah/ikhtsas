"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Layers, Palette, Ruler, SquareStack } from "lucide-react";
import HeroHeader from "@/components/HeroHeader";
import SiteFooter from "@/components/SiteFooter";
import { useLang } from "@/lib/i18n";

const steps = [
  { num: "1", title: "Select Type", icon: SquareStack },
  { num: "2", title: "Choose Style", icon: Layers },
  { num: "3", title: "Pick Color", icon: Palette },
  { num: "4", title: "Set Dimensions", icon: Ruler },
];

const types = ["Sliding Window", "Casement Window", "Tilt & Turn", "Door"];
const styles = ["2 Panels", "3 Panels", "4 Panels", "Fixed + Openable"];
const colors = [
  { name: "White", swatch: "#f4f2ef" },
  { name: "Anthracite", swatch: "#3b3d40" },
  { name: "Bronze", swatch: "#6b4a34" },
  { name: "Golden Oak", swatch: "#b98a54" },
];

const allImages = [
  "/images/design-window.jpg",
  "/images/photo-1.jpg",
  "/images/photo-2.jpg",
  "/images/photo-3.jpg",
  "/images/photo-4.jpg",
  "/images/photo-5.jpg",
  "/images/photo-6.jpg",
  "/images/project-1.jpg",
  "/images/project-2.jpg",
  "/images/project-3.jpg",
  "/images/project-4.jpg",
  "/images/about-detail.jpg",
];

const dimensionOptions = [
  { label: "180 × 140 cm", width: 180, height: 140 },
  { label: "220 × 150 cm", width: 220, height: 150 },
  { label: "260 × 180 cm", width: 260, height: 180 },
  { label: "300 × 210 cm", width: 300, height: 210 },
];

function getPreviewImage(type: string, style: string, colorName: string, sizeLabel: string) {
  const typeIndex = types.indexOf(type);
  const styleIndex = styles.indexOf(style);
  const colorIndex = colors.findIndex((c) => c.name === colorName);
  const sizeIndex = dimensionOptions.findIndex((d) => d.label === sizeLabel);
  const index = (typeIndex * 64 + styleIndex * 16 + colorIndex * 4 + (sizeIndex < 0 ? 0 : sizeIndex)) % allImages.length;
  return allImages[index];
}

export default function DesignPage() {
  const { t, lang } = useLang();
  const ar = lang === "ar";
  const [activeStep, setActiveStep] = useState(0);
  const [type, setType] = useState(types[0]);
  const [style, setStyle] = useState(styles[0]);
  const [color, setColor] = useState(colors[0]);
  const [selectedSize, setSelectedSize] = useState(dimensionOptions[1].label);
  const selectedDimension = dimensionOptions.find((d) => d.label === selectedSize) ?? dimensionOptions[1];
  const { width, height } = selectedDimension;
  const previewImage = getPreviewImage(type, style, color.name, selectedSize);
  const stepLabels = [t("design.step1"), t("design.step2"), t("design.step3"), t("design.step4")];

  const scrollToConfigurator = () => {
    document.getElementById("configurator")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-svh bg-[#2a050d] text-white">
      <section className="relative flex min-h-svh flex-col overflow-hidden bg-[radial-gradient(ellipse_70%_55%_at_72%_35%,#f0b78a_0%,#c96a5a_18%,#7a1a2e_38%,#3d0816_62%,#1a0208_100%)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute left-[55%] top-[10%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#ffcfad]/25 blur-[120px]" />
          <div className="absolute bottom-0 left-0 right-0 h-[34%] bg-gradient-to-t from-[#120105] via-[#2a050d]/70 to-transparent" />
          <div className="absolute inset-y-0 left-0 w-[58%] bg-[linear-gradient(90deg,rgba(26,2,8,0.78)_0%,rgba(42,5,13,0.55)_42%,rgba(42,5,13,0.0)_100%)]" />
        </div>

        <div className="relative z-10">
          <HeroHeader active="Design Your Own" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1600px] flex-1 gap-4 px-5 pb-10 pt-10 sm:px-8 sm:pb-14 sm:pt-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-4 lg:px-12 lg:pb-10 lg:pt-6">
          <div className="max-w-[760px] pb-4 lg:pb-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-white/80 sm:text-xs">
              {t("design.eyebrow")}
            </p>
            <h1 className="mt-6 text-[clamp(2.6rem,5.6vw,5.2rem)] font-extrabold leading-[0.96] tracking-[-0.04em] text-white">
              {t("design.title")}
              <span className="block">{t("design.title2")}</span>
            </h1>
            <p className="mt-7 max-w-[560px] text-[16px] leading-[1.85] text-white/78 sm:text-[18px]">
              {t("design.text")}
            </p>

            <div className="mt-10 rounded-[2rem] border border-white/35 bg-[#f6f1ee]/88 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.22)] backdrop-blur-xl">
              <div className="grid grid-cols-1 divide-y divide-[#d8c8c8] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
                {steps.map((s, i) => {
                  const Icon = s.icon;
                  const active = i === activeStep;
                  return (
                    <button
                      key={s.title}
                      type="button"
                      onClick={() => {
                        setActiveStep(i);
                        scrollToConfigurator();
                      }}
                      className="flex items-center gap-4 px-4 py-4 text-left transition-colors hover:bg-black/[0.02] sm:px-5"
                    >
                      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${active ? "bg-[#8B0A26] text-white" : "bg-[#8B0A26]/10 text-[#7c1228]"}`}>
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <span>
                        <span className="block text-[12px] font-semibold tracking-[0.04em] text-[#8B0A26]/80">{s.num}</span>
                        <span className="mt-0.5 block text-[15px] font-semibold leading-tight text-[#2a2325]">{stepLabels[i]}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToConfigurator}
              className="group mt-9 inline-flex items-center gap-3 rounded-full border border-[#ff6a7f]/40 bg-[linear-gradient(180deg,#d81b3f_0%,#a40f2a_100%)] px-8 py-4 text-[15px] font-semibold text-white shadow-[0_14px_34px_rgba(184,15,46,0.42)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(184,15,46,0.55)]"
            >
              {t("design.start")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" strokeWidth={2.2} />
            </button>
          </div>

          <div className="relative mx-auto flex h-full w-full max-w-[760px] items-center justify-center lg:max-w-none">
            <div className="relative flex h-full w-full items-center justify-center py-2 sm:py-6 lg:py-10">
              <div className="relative mx-auto flex h-full w-full items-center justify-center">
                <div className="relative h-[66svh] w-full min-h-[440px] lg:h-[90svh]">
                  <Image
                    src="/asdf.png"
                    alt="Modern UPVC window showcase"
                    fill
                    priority
                    className="object-contain drop-shadow-[0_30px_55px_rgba(0,0,0,0.45)]"
                    sizes="(min-width: 1024px) 58vw, 100vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="configurator" className="bg-[#F7F3F1] px-5 py-16 text-[#1A1A1A] sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-[700px]">
            <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8B0A26] sm:text-xs">
              <span className="h-px w-8 bg-[#8B0A26]/50" />
              {t("design.configEyebrow")}
            </p>
            <h2 className="mt-5 text-[clamp(2rem,4.5vw,3.6rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-[#1A1A1A]">
              {t("design.configTitle")}
              <span className="block text-[#8B0A26]">{t("design.configTitle2")}</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-14">
            <div className="rounded-[2rem] border border-[#e7dddf] bg-white p-6 shadow-[0_10px_30px_rgba(53,4,14,0.05)] sm:p-8">
              <div className="space-y-8">
                <OptionGrid label={`1. ${t("design.step1")}`} options={types} value={type} onChange={setType} />
                <OptionGrid label={`2. ${t("design.step2")}`} options={styles} value={style} onChange={setStyle} />

                <div>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#6d6769]">3. {t("design.step3")}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {colors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setColor(c)}
                        className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-[14px] transition ${
                          color.name === c.name
                            ? "border-[#8B0A26] bg-[#8B0A26]/5 font-medium text-[#8B0A26]"
                            : "border-[#ddd3d6] text-[#2a2728] hover:border-[#8B0A26]/40"
                        }`}
                      >
                        <span className="h-5 w-5 rounded-full border border-black/10" style={{ background: c.swatch }} />
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#6d6769]">4. {t("design.step4")}</p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {dimensionOptions.map((option) => {
                      const selected = selectedSize === option.label;
                      return (
                        <button
                          key={option.label}
                          type="button"
                          onClick={() => setSelectedSize(option.label)}
                          className={`rounded-full border px-4 py-2.5 text-[14px] transition ${
                            selected
                              ? "border-[#8B0A26] bg-[#8B0A26] text-white"
                              : "border-[#ddd3d6] text-[#2a2728] hover:border-[#8B0A26]/40 hover:text-[#8B0A26]"
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[#eee6e8] pt-6">
                <button type="button" className="inline-flex items-center gap-2 rounded-full bg-[#8B0A26] px-7 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#A30D2D]">
                  {t("design.request")}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={2} />
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-[#e7dddf] bg-[linear-gradient(180deg,#fbf6f7_0%,#efe6e8_100%)] p-6 sm:p-8">
              <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70 blur-2xl" />
              <div className="relative flex items-center justify-between gap-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8B0A26]">{t("design.preview")}</p>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[12px] text-[#4a4446] shadow-sm">
                  <span className="h-3 w-3 rounded-full border border-black/10" style={{ background: color.swatch }} />
                  {color.name}
                </span>
              </div>

              <div className="relative mt-6 flex items-center justify-center px-2 py-4 sm:py-8">
                <div className="relative aspect-[4/3] w-full max-w-[720px]">
                  <Image
                    key={`${type}-${style}-${color.name}-${selectedSize}`}
                    src={previewImage}
                    alt={`${type} in ${color.name}`}
                    fill
                    className="object-contain drop-shadow-[0_24px_40px_rgba(34,24,28,0.2)]"
                    sizes="(min-width: 1024px) 42vw, 92vw"
                  />
                </div>
              </div>

              <div className="relative mt-6 grid grid-cols-3 gap-3 border-t border-black/[0.07] pt-5 text-center">
                <Meta label={t("design.type")} value={type} />
                <Meta label={t("design.style")} value={style} />
                <Meta label={t("design.size")} value={`${width} × ${height} cm`} mono />
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function OptionGrid({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#6d6769]">{label}</p>
      <div className="mt-5 flex flex-wrap gap-2.5">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`rounded-full border px-4 py-2.5 text-[14px] transition ${
              value === option ? "border-[#8B0A26] bg-[#8B0A26] text-white" : "border-[#ddd3d6] text-[#2a2728] hover:border-[#8B0A26]/40 hover:text-[#8B0A26]"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function Meta({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.16em] text-[#6d6769]">{label}</p>
      <p className={`mt-1 text-[14px] font-medium text-[#1f1d1e] ${mono ? "font-mono text-[13px]" : ""}`}>{value}</p>
    </div>
  );
}
