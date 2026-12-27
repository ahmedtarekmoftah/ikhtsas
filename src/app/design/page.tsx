"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowRight, Layers, Palette, Ruler, SquareStack } from "lucide-react";
import HeroHeader from "@/components/HeroHeader";
import SiteFooter from "@/components/SiteFooter";
import CtaSection from "@/components/CtaSection";
import { useLang } from "@/lib/i18n";

type CategoryId = "aluminum" | "upvc";

type ColorOption = { name: string; nameAr: string; swatch: string };
type SizeOption = { value: string; labelEn: string; labelAr: string; noteEn?: string; noteAr?: string };

const categories: { id: CategoryId; labelEn: string; labelAr: string }[] = [
  { id: "aluminum", labelEn: "Doors Aluminum", labelAr: "أبواب ألمنيوم" },
  { id: "upvc", labelEn: "Doors UPVC", labelAr: "أبواب UPVC" },
];

const typesByCategory: Record<CategoryId, { value: string; labelEn: string; labelAr: string }[]> = {
  aluminum: [
    { value: "single", labelEn: "Single door", labelAr: "باب مفرد" },
    { value: "double", labelEn: "Double door", labelAr: "باب مزدوج" },
  ],
  upvc: [
    { value: "folding", labelEn: "Folding", labelAr: "قابل للطي" },
    { value: "sliding", labelEn: "Sliding", labelAr: "سحاب" },
    { value: "swing", labelEn: "Swing", labelAr: "مفصلي" },
  ],
};

const colorsByCategory: Record<CategoryId, ColorOption[]> = {
  aluminum: [
    { name: "Black", nameAr: "أسود", swatch: "#1a1a1a" },
    { name: "Dark Grey", nameAr: "رمادي داكن", swatch: "#4b4f55" },
    { name: "Anodized bm-08", nameAr: "أنودايزد BM-08", swatch: "#8a7d6a" },
  ],
  upvc: [
    { name: "White", nameAr: "أبيض", swatch: "#f4f2ef" },
    { name: "Black", nameAr: "أسود", swatch: "#1a1a1a" },
    { name: "Gale gray", nameAr: "رمادي فاتح", swatch: "#9a9a96" },
    { name: "Mahogany", nameAr: "ماهوجني", swatch: "#6f3b2a" },
  ],
};

const upvcSizes: SizeOption[] = [
  { value: "1000x2200", labelEn: "1000 × 2200 mm", labelAr: "1000 × 2200 مم", noteEn: "For rooms and exit door", noteAr: "للغرف وباب الخروج" },
  { value: "2000x2200", labelEn: "2000 × 2200 mm", labelAr: "2000 × 2200 مم", noteEn: "For main entrance", noteAr: "للمدخل الرئيسي" },
  { value: "800x2100-2200", labelEn: "800 × 2100 / 2200 mm", labelAr: "800 × 2100 / 2200 مم", noteEn: "For bathroom", noteAr: "للحمام" },
];

const aluminumSizes: Record<string, SizeOption[]> = {
  single: [
    { value: "1000x2500", labelEn: "1000 × 2500 mm", labelAr: "1000 × 2500 مم" },
    { value: "1000x3000", labelEn: "1000 × 3000 mm", labelAr: "1000 × 3000 مم" },
  ],
  double: [
    { value: "2000x3000", labelEn: "2000 × 3000 mm", labelAr: "2000 × 3000 مم" },
  ],
};

export default function DesignPage() {
  const { t, lang } = useLang();
  const ar = lang === "ar";

  const [activeStep, setActiveStep] = useState(0);
  const [category, setCategory] = useState<CategoryId>("aluminum");
  const [typeValue, setTypeValue] = useState<string>(typesByCategory.aluminum[0].value);
  const [colorName, setColorName] = useState<string>(colorsByCategory.aluminum[0].name);
  const [sizeValue, setSizeValue] = useState<string>(aluminumSizes.single[0].value);

  const availableTypes = typesByCategory[category];
  const availableColors = colorsByCategory[category];
  const availableSizes = useMemo(
    () => (category === "upvc" ? upvcSizes : (aluminumSizes[typeValue] ?? aluminumSizes.single)),
    [category, typeValue]
  );

  const selectedType = availableTypes.find((x) => x.value === typeValue) ?? availableTypes[0];
  const selectedColor = availableColors.find((x) => x.name === colorName) ?? availableColors[0];
  const selectedSize = availableSizes.find((x) => x.value === sizeValue) ?? availableSizes[0];


  const stepLabels = [
    ar ? "اختر النظام" : "Select System",
    ar ? "اختر النوع" : "Choose Type",
    t("design.step3"),
    t("design.step4"),
  ];

  const steps = [
    { num: "1", title: stepLabels[0], icon: SquareStack },
    { num: "2", title: stepLabels[1], icon: Layers },
    { num: "3", title: stepLabels[2], icon: Palette },
    { num: "4", title: stepLabels[3], icon: Ruler },
  ];

  const scrollToConfigurator = () => {
    document.getElementById("configurator")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onCategoryChange = (id: CategoryId) => {
    setCategory(id);
    const nextType = typesByCategory[id][0].value;
    setTypeValue(nextType);
    setColorName(colorsByCategory[id][0].name);
    const nextSizes = id === "upvc" ? upvcSizes : (aluminumSizes[nextType] ?? aluminumSizes.single);
    setSizeValue(nextSizes[0].value);
  };

  const onTypeChange = (nextType: string) => {
    setTypeValue(nextType);
    const nextSizes = category === "upvc" ? upvcSizes : (aluminumSizes[nextType] ?? aluminumSizes.single);
    if (!nextSizes.some((s) => s.value === sizeValue)) setSizeValue(nextSizes[0].value);
  };

  return (
    <div className="min-h-svh bg-[#2a050d] text-white">
      <section className="relative flex min-h-svh flex-col overflow-hidden bg-[radial-gradient(ellipse_70%_55%_at_72%_35%,#f0b78a_0%,#c96a5a_18%,#7a1a2e_38%,#3d0816_62%,#1a0208_100%)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute left-[55%] top-[10%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#ffcfad]/25 blur-[120px]" />
          <div className="absolute bottom-0 left-0 right-0 h-[34%] bg-gradient-to-t from-[#120105] via-[#2a050d]/70 to-transparent" />
          <div className="absolute inset-y-0 left-0 w-[58%] bg-[linear-gradient(90deg,rgba(26,2,8,0.78)_0%,rgba(42,5,13,0.55)_42%,rgba(42,5,13,0.0)_100%)]" />
        </div>

        <div className="relative z-50">
          <HeroHeader active="Design Your Own" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-none flex-1 gap-8 px-5 pb-10 pt-6 sm:px-8 sm:pb-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-4 lg:px-12 lg:pb-10 lg:pt-6">
          <div className="order-1 relative mx-auto flex w-full max-w-[760px] items-center justify-center lg:order-2 lg:max-w-none">
            <div className="relative h-[62svh] w-full min-h-[360px] sm:h-[62svh] lg:h-[90svh]">
              <Image
                src="/asdf.png"
                alt="Modern UPVC window showcase"
                fill
                priority
                unoptimized
                className="no-flip object-contain drop-shadow-[0_30px_55px_rgba(0,0,0,0.45)]"
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </div>
          </div>

          <div className="order-2 mx-auto w-full max-w-[760px] pb-4 lg:order-1 lg:mx-0 lg:pb-10">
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
                      key={s.num}
                      type="button"
                      onClick={() => {
                        setActiveStep(i);
                        scrollToConfigurator();
                      }}
                      className="flex items-center gap-4 px-4 py-4 text-start transition-colors hover:bg-black/[0.02] sm:px-5"
                    >
                      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${active ? "bg-[#8B0A26] text-white" : "bg-[#8B0A26]/10 text-[#7c1228]"}`}>
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <span>
                        <span className="block text-[12px] font-semibold tracking-[0.04em] text-[#8B0A26]/80">{s.num}</span>
                        <span className="mt-0.5 block text-[15px] font-semibold leading-tight text-[#2a2325]">{s.title}</span>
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
        </div>
      </section>

      <section id="configurator" className="bg-[#F7F3F1] px-5 py-16 text-[#1A1A1A] sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto w-full max-w-none">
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
                <div>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#6d6769]">1. {ar ? "اختر النظام" : "Select System"}</p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {categories.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => onCategoryChange(c.id)}
                        className={`rounded-full border px-4 py-2.5 text-[14px] transition ${category === c.id ? "border-[#8B0A26] bg-[#8B0A26] text-white" : "border-[#ddd3d6] text-[#2a2728] hover:border-[#8B0A26]/40 hover:text-[#8B0A26]"}`}
                      >
                        {ar ? c.labelAr : c.labelEn}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#6d6769]">2. {ar ? "اختر النوع" : "Choose Type"}</p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {availableTypes.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => onTypeChange(opt.value)}
                        className={`rounded-full border px-4 py-2.5 text-[14px] transition ${selectedType.value === opt.value ? "border-[#8B0A26] bg-[#8B0A26] text-white" : "border-[#ddd3d6] text-[#2a2728] hover:border-[#8B0A26]/40 hover:text-[#8B0A26]"}`}
                      >
                        {ar ? opt.labelAr : opt.labelEn}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#6d6769]">3. {t("design.step3")}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {availableColors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setColorName(c.name)}
                        className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-[14px] transition ${
                          selectedColor.name === c.name
                            ? "border-[#8B0A26] bg-[#8B0A26]/5 font-medium text-[#8B0A26]"
                            : "border-[#ddd3d6] text-[#2a2728] hover:border-[#8B0A26]/40"
                        }`}
                      >
                        <span className="h-5 w-5 rounded-full border border-black/10" style={{ background: c.swatch }} />
                        {ar ? c.nameAr : c.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#6d6769]">4. {t("design.step4")}</p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {availableSizes.map((option) => {
                      const selected = selectedSize.value === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setSizeValue(option.value)}
                          className={`rounded-[1rem] border px-4 py-3 text-start transition ${selected ? "border-[#8B0A26] bg-[#8B0A26] text-white" : "border-[#ddd3d6] text-[#2a2728] hover:border-[#8B0A26]/40 hover:text-[#8B0A26]"}`}
                        >
                          <span className="block text-[14px] font-medium">{ar ? option.labelAr : option.labelEn}</span>
                          {(option.noteEn || option.noteAr) && (
                            <span className={`mt-1 block text-[12px] ${selected ? "text-white/75" : "text-[#6d6769]"}`}>
                              {ar ? option.noteAr : option.noteEn}
                            </span>
                          )}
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

            <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-[#e7dddf] bg-white sm:min-h-[560px] lg:min-h-[720px]">
              <DoorPreview
                category={category}
                typeValue={selectedType.value}
                color={selectedColor.swatch}
                colorName={ar ? selectedColor.nameAr : selectedColor.name}
                sizeLabel={ar ? selectedSize.labelAr : selectedSize.labelEn}
                note={ar ? selectedSize.noteAr : selectedSize.noteEn}
                ar={ar}
                systemLabel={ar ? (category === "aluminum" ? "أبواب ألمنيوم" : "أبواب UPVC") : (category === "aluminum" ? "Doors Aluminum" : "Doors UPVC")}
                typeLabel={ar ? selectedType.labelAr : selectedType.labelEn}
              />
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
      <SiteFooter />
    </div>
  );
}


function DoorPreview({
  category,
  typeValue,
  color,
  colorName,
  sizeLabel,
  note,
  ar,
  systemLabel,
  typeLabel,
}: {
  category: "aluminum" | "upvc";
  typeValue: string;
  color: string;
  colorName: string;
  sizeLabel: string;
  note?: string;
  ar: boolean;
  systemLabel: string;
  typeLabel: string;
}) {
  const nums = sizeLabel.match(/\d+/g)?.map(Number) || [1000, 2200];
  const wMm = nums[0] || 1000;
  const hMm = nums[1] || 2200;
  const aspect = wMm / hMm;

  const maxH = 560;
  const maxW = 460;
  let doorH = maxH;
  let doorW = doorH * aspect;
  if (doorW > maxW) { doorW = maxW; doorH = doorW / aspect; }
  if (doorH < 360) { doorH = 360; doorW = doorH * aspect; }

  const frame = Math.max(16, doorW * 0.045);
  const leafGap = 4;
  const panelCount = category === "aluminum" ? (typeValue === "double" ? 2 : 1) : (typeValue === "folding" ? 4 : typeValue === "sliding" ? 2 : 1);
  const leafW = (doorW - frame * 2 - leafGap * (panelCount - 1)) / panelCount;
  const leafH = doorH - frame * 2;
  const glassPad = Math.max(18, leafW * 0.16);

  const isDark = ["#1a1a1a", "#3b3d40", "#4b4f55", "#6f3b2a", "#2f2f2f"].includes(color.toLowerCase());
  const frameStroke = isDark ? "rgba(255,255,255,0.28)" : "rgba(60,35,20,0.22)";
  const innerFrame = isDark ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.55)";
  const handleColor = isDark ? "#D8C48A" : "#B7BCC2";
  const handleShadow = "rgba(0,0,0,0.28)";

  const totalW = Math.round(doorW);
  const totalH = Math.round(doorH);
  const padX = 90;
  const padY = 60;
  const svgW = totalW + padX * 2;
  const svgH = totalH + padY * 2;
  const ox = padX;
  const oy = padY;
  const leaves = Array.from({ length: panelCount }, (_, i) => ({ x: ox + frame + i * (leafW + leafGap), y: oy + frame, w: leafW, h: leafH, i }));

  // Real interior photo behind the configurable door.
  const bg = category === "aluminum" ? "/images/project-3.jpg" : "/images/project-2.jpg";

  return (
    <div className="flex h-full min-h-[420px] flex-col sm:min-h-[560px] lg:min-h-[720px]">
      <div className="flex items-start justify-between gap-4 border-b border-[#e7dddf] bg-white/80 px-5 py-4 backdrop-blur-sm sm:px-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B0A26]">{systemLabel}</p>
          <p className="mt-1 text-[18px] font-semibold tracking-[-0.02em] text-[#1f1d1e]">{typeLabel}</p>
        </div>
        <div className="text-end">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#6d6769]">{ar ? "اللون" : "Color"}</p>
          <div className="mt-1 inline-flex items-center gap-2 text-[14px] font-medium text-[#1f1d1e]">
            <span className="h-4 w-4 rounded-full border border-black/10" style={{ background: color }} />
            {colorName}
          </div>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 sm:px-8 sm:py-8">
        <Image src={bg} alt="" fill unoptimized className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(24,12,10,0.18)_0%,rgba(24,12,10,0.08)_35%,rgba(24,12,10,0.28)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,rgba(34,24,20,0.0)_0%,rgba(34,24,20,0.35)_100%)]" />

        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="relative z-10 h-full max-h-[610px] w-full max-w-[700px] drop-shadow-[0_28px_40px_rgba(0,0,0,0.38)]" role="img" aria-label={`${systemLabel} ${typeLabel} preview`}>
          <defs>
            <linearGradient id="wallShade" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#f7f2ee" />
              <stop offset="100%" stopColor="#ddd1c9" />
            </linearGradient>
            <linearGradient id="frameGradReal" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor={isDark ? "#ffffff" : "#ffffff"} stopOpacity={isDark ? 0.18 : 0.55} />
              <stop offset="18%" stopColor={color} stopOpacity="1" />
              <stop offset="55%" stopColor={color} stopOpacity="0.96" />
              <stop offset="100%" stopColor={isDark ? "#000000" : "#7a5a48"} stopOpacity={isDark ? 0.35 : 0.25} />
            </linearGradient>
            <linearGradient id="frameGrad2" x1="1" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.92" />
              <stop offset="100%" stopColor={color} stopOpacity="1" />
            </linearGradient>
            <linearGradient id="glassReal" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#d9eef8" stopOpacity="0.55" />
              <stop offset="35%" stopColor="#b9d7e8" stopOpacity="0.28" />
              <stop offset="50%" stopColor="#eef9ff" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#9fc3da" stopOpacity="0.42" />
            </linearGradient>
            <linearGradient id="glassSheen" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.0" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="0.0" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.35" />
              <stop offset="58%" stopColor="#ffffff" stopOpacity="0.0" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0" />
            </linearGradient>
            <filter id="innerShadow" x="-10%" y="-10%" width="130%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000" floodOpacity="0.28" />
            </filter>
            <pattern id="floorTiles" x="0" y="0" width="44" height="22" patternUnits="userSpaceOnUse">
              <rect width="44" height="22" fill="rgba(210,198,188,0.25)" />
              <path d="M0 22 L44 0" stroke="rgba(120,95,82,0.16)" strokeWidth="1" />
            </pattern>
          </defs>

          {/* wall opening */}
          <rect x={ox - 22} y={oy - 22} width={totalW + 44} height={totalH + 34} rx="4" fill="url(#wallShade)" opacity="0.96" />
          <rect x={ox - 10} y={oy - 10} width={totalW + 20} height={totalH + 20} rx="3" fill="#cfc2b8" opacity="0.85" />

          {/* floor */}
          <rect x={ox - 90} y={oy + totalH + 8} width={totalW + 180} height={50} fill="url(#floorTiles)" opacity="0.75" />
          <line x1={ox - 80} y1={oy + totalH + 10} x2={ox + totalW + 80} y2={oy + totalH + 10} stroke="rgba(90,65,52,0.45)" strokeWidth="2.2" />

          {/* outer frame */}
          <g filter="url(#innerShadow)">
            <rect x={ox} y={oy} width={totalW} height={totalH} rx="4" fill="url(#frameGradReal)" stroke={frameStroke} strokeWidth="1.2" />
            <rect x={ox + 5} y={oy + 5} width={totalW - 10} height={totalH - 10} rx="3" fill="none" stroke={innerFrame} strokeWidth="1" />
            <rect x={ox + frame} y={oy + frame} width={totalW - frame * 2} height={totalH - frame * 2} rx="2" fill="#dbe7ef" />

            {/* subtle outside view */}
            <rect x={ox + frame} y={oy + frame} width={totalW - frame * 2} height={totalH - frame * 2} rx="2" fill="url(#glassReal)" opacity="0.18" />

            {leaves.map((leaf) => {
              const glassX = leaf.x + glassPad;
              const glassY = leaf.y + glassPad;
              const glassW = Math.max(20, leaf.w - glassPad * 2);
              const glassH = Math.max(40, leaf.h - glassPad * 2);
              const handleX = leaf.i % 2 === 0 ? leaf.x + leaf.w - Math.max(12, frame * 0.75) : leaf.x + Math.max(12, frame * 0.75);
              const hingeLeft = leaf.i % 2 === 0;
              const centerMullion = glassY + glassH * 0.54;
              return (
                <g key={leaf.i}>
                  {/* leaf frame */}
                  <rect x={leaf.x} y={leaf.y} width={leaf.w} height={leaf.h} rx="2.5" fill="url(#frameGrad2)" stroke={frameStroke} strokeWidth="1" />
                  <rect x={leaf.x + 4} y={leaf.y + 4} width={Math.max(10, leaf.w - 8)} height={Math.max(10, leaf.h - 8)} rx="2" fill="none" stroke={innerFrame} strokeWidth="0.8" />

                  {/* glass */}
                  <rect x={glassX} y={glassY} width={glassW} height={glassH} rx="2" fill="url(#glassReal)" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
                  <rect x={glassX} y={glassY} width={glassW} height={glassH} rx="2" fill="url(#glassSheen)" />
                  {/* reflection lines */}
                  <line x1={glassX + glassW * 0.12} y1={glassY + glassH * 0.08} x2={glassX + glassW * 0.38} y2={glassY + glassH * 0.92} stroke="rgba(255,255,255,0.35)" strokeWidth="2.2" />
                  <line x1={glassX + glassW * 0.2} y1={glassY + glassH * 0.06} x2={glassX + glassW * 0.52} y2={glassY + glassH * 0.94} stroke="rgba(255,255,255,0.18)" strokeWidth="5" />

                  {/* mullion */}
                  <rect x={glassX} y={centerMullion - 3} width={glassW} height={6} rx="1.5" fill="url(#frameGrad2)" stroke={frameStroke} strokeWidth="0.6" />

                  {/* handle */}
                  <rect x={handleX - 4} y={leaf.y + leaf.h * 0.47} width="8" height={Math.min(64, leaf.h * 0.16)} rx="4" fill={handleColor} stroke={handleShadow} strokeWidth="0.5" />
                  <rect x={handleX - 2} y={leaf.y + leaf.h * 0.47 + 4} width="4" height={Math.min(56, leaf.h * 0.16) - 8} rx="2" fill="rgba(255,255,255,0.35)" />

                  {/* lock plate */}
                  <rect x={handleX - 8} y={leaf.y + leaf.h * 0.46} width="16" height={Math.min(76, leaf.h * 0.18)} rx="3" fill="none" stroke={isDark ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.1)"} strokeWidth="0.8" />

                  {category === "upvc" && typeValue === "swing" && (
                    <path d={`M ${leaf.x + leaf.w - 4} ${leaf.y + leaf.h * 0.30} Q ${leaf.x + leaf.w * 0.35} ${leaf.y + leaf.h * 0.52} ${leaf.x + leaf.w - 4} ${leaf.y + leaf.h * 0.78}`} fill="none" stroke="rgba(139,10,38,0.35)" strokeWidth="1.8" strokeDasharray="7 6" />
                  )}
                  {category === "upvc" && typeValue === "sliding" && (
                    <g opacity="0.9">
                      <line x1={leaf.x + leaf.w * 0.28} y1={leaf.y + leaf.h - 14} x2={leaf.x + leaf.w * 0.72} y2={leaf.y + leaf.h - 14} stroke="#8B0A26" strokeWidth="1.8" strokeLinecap="round" />
                      {leaf.i === 0 ? (
                        <polygon points={`${leaf.x + leaf.w*0.72},${leaf.y + leaf.h - 18} ${leaf.x + leaf.w*0.78},${leaf.y + leaf.h - 14} ${leaf.x + leaf.w*0.72},${leaf.y + leaf.h - 10}`} fill="#8B0A26" />
                      ) : (
                        <polygon points={`${leaf.x + leaf.w*0.28},${leaf.y + leaf.h - 18} ${leaf.x + leaf.w*0.22},${leaf.y + leaf.h - 14} ${leaf.x + leaf.w*0.28},${leaf.y + leaf.h - 10}`} fill="#8B0A26" />
                      )}
                    </g>
                  )}
                  {category === "upvc" && typeValue === "folding" && leaf.i < panelCount - 1 && (
                    <g>
                      <line x1={leaf.x + leaf.w + leafGap / 2} y1={leaf.y + 18} x2={leaf.x + leaf.w + leafGap / 2} y2={leaf.y + leaf.h - 18} stroke="rgba(139,10,38,0.35)" strokeWidth="1.2" strokeDasharray="5 4" />
                    </g>
                  )}
                  {hingeLeft && category === "aluminum" && (
                    <g>
                      <circle cx={leaf.x + 8} cy={leaf.y + leaf.h * 0.22} r="2.4" fill={handleColor} stroke={handleShadow} strokeWidth="0.4" />
                      <circle cx={leaf.x + 8} cy={leaf.y + leaf.h * 0.78} r="2.4" fill={handleColor} stroke={handleShadow} strokeWidth="0.4" />
                    </g>
                  )}
                  {!hingeLeft && category === "aluminum" && typeValue === "double" && (
                    <g>
                      <circle cx={leaf.x + leaf.w - 8} cy={leaf.y + leaf.h * 0.22} r="2.4" fill={handleColor} stroke={handleShadow} strokeWidth="0.4" />
                      <circle cx={leaf.x + leaf.w - 8} cy={leaf.y + leaf.h * 0.78} r="2.4" fill={handleColor} stroke={handleShadow} strokeWidth="0.4" />
                    </g>
                  )}
                </g>
              );
            })}
          </g>

          {/* width dimension */}
          <line x1={ox} y1={oy + totalH + 34} x2={ox + totalW} y2={oy + totalH + 34} stroke="#F3E5AB" strokeWidth="1.4" />
          <line x1={ox} y1={oy + totalH + 28} x2={ox} y2={oy + totalH + 40} stroke="#F3E5AB" strokeWidth="1.4" />
          <line x1={ox + totalW} y1={oy + totalH + 28} x2={ox + totalW} y2={oy + totalH + 40} stroke="#F3E5AB" strokeWidth="1.4" />
          <rect x={ox + totalW / 2 - 34} y={oy + totalH + 40} width="68" height="20" rx="10" fill="rgba(42,5,13,0.72)" />
          <text x={ox + totalW / 2} y={oy + totalH + 54} textAnchor="middle" fontSize="12" fontWeight="700" fill="#F7F1E8">{wMm} mm</text>

          {/* height dimension */}
          <line x1={ox - 30} y1={oy} x2={ox - 30} y2={oy + totalH} stroke="#F3E5AB" strokeWidth="1.4" />
          <line x1={ox - 36} y1={oy} x2={ox - 24} y2={oy} stroke="#F3E5AB" strokeWidth="1.4" />
          <line x1={ox - 36} y1={oy + totalH} x2={ox - 24} y2={oy + totalH} stroke="#F3E5AB" strokeWidth="1.4" />
          <g transform={`rotate(-90 ${ox - 44} ${oy + totalH / 2})`}>
            <rect x={ox - 78} y={oy + totalH / 2 - 10} width="68" height="20" rx="10" fill="rgba(42,5,13,0.72)" />
            <text x={ox - 44} y={oy + totalH / 2 + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#F7F1E8">{hMm} mm</text>
          </g>
        </svg>
      </div>

      <div className="border-t border-[#e7dddf] bg-white/85 px-5 py-4 backdrop-blur-sm sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#6d6769]">{ar ? "المقاس المحدد" : "Selected size"}</p>
            <p className="mt-1 text-[15px] font-semibold text-[#1f1d1e]">{sizeLabel}</p>
            {note ? <p className="mt-0.5 text-[12px] text-[#6d6769]">{note}</p> : null}
          </div>
          <div className="rounded-full bg-[#8B0A26]/[0.06] px-4 py-2 text-[12px] font-medium text-[#7a1632]">
            {ar ? "معاينة مباشرة حسب اختياراتك" : "Live preview based on your selections"}
          </div>
        </div>
      </div>
    </div>
  );
}
