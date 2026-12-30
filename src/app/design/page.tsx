"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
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

const DOOR_IMAGE_STYLE: Record<string, CSSProperties> = {
  "1000x2500": { position: "absolute", height: "88%", width: "100%", left: 0, right: 0, bottom: 0, top: "auto" },
  "1000x3000": { position: "absolute", height: "92%", width: "100%", left: 0, right: 0, bottom: 0, top: "auto" },
  "2000x3000": { position: "absolute", height: "80%", width: "100%", left: 0, right: 0, bottom: 0, top: "auto" },
  "1000x2200": { position: "absolute", height: "86%", width: "100%", left: 0, right: 0, bottom: 0, top: "auto" },
  "2000x2200": { position: "absolute", height: "82%", width: "100%", left: 0, right: 0, bottom: 0, top: "auto" },
  "800x2100-2200": { position: "absolute", height: "84%", width: "100%", left: 0, right: 0, bottom: 0, top: "auto" },
};

const BG_BY_SIZE: Record<string, string> = {
  "1000x2500": "/design/doors/bgs/bg-all.jpeg",
  "1000x3000": "/design/doors/bgs/bg-all.jpeg",
  "2000x3000": "/design/doors/bgs/bg-all.jpeg",
  "1000x2200": "/design/doors/bgs/bg-all.jpeg",
  "2000x2200": "/design/doors/bgs/bg-all.jpeg",
  "800x2100-2200": "/design/doors/bgs/bg-all.jpeg",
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

  const colorSlugMap: Record<string, string> = {
    "Black": "black",
    "Dark Grey": "dark-grey",
    "Anodized bm-08": "anodized-bm08",
    "White": "white",
    "Gale gray": "gale-gray",
    "Mahogany": "mahogany",
  };
  const colorSlug = colorSlugMap[selectedColor.name] ?? selectedColor.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const previewSrc = category === "aluminum"
    ? `/design/doors/aluminum/${selectedType.value === "single" ? "Single" : "Double"}/aluminum-${selectedType.value}-${colorSlug}-${selectedSize.value}.webp`
    : `/design/doors/upvc/${selectedType.value === "folding" ? "Folding" : selectedType.value === "sliding" ? "Sliding" : "Swing"}/upvc-${selectedType.value}-${colorSlug}-${selectedSize.value}.webp`;

  const bgSrc = BG_BY_SIZE[selectedSize.value] ?? "/design/doors/bgs/bg-all.jpeg";

  useEffect(() => {
    Object.values(BG_BY_SIZE).forEach((src) => {
      const img = new window.Image();
      img.decoding = "async";
      img.src = src;
    });
  }, []);

  const loadedSrcs = useRef<Set<string>>(new Set());
  const initialMarked = useRef(false);
  if (!initialMarked.current) { loadedSrcs.current.add(previewSrc); initialMarked.current = true; }
  const [shownSrc, setShownSrc] = useState(previewSrc);
  const [incomingSrc, setIncomingSrc] = useState<string | null>(null);
  const [incomingReady, setIncomingReady] = useState(false);
  const shownSrcRef = useRef(previewSrc);
  const prevSelectionRef = useRef({ category, type: selectedType.value, size: selectedSize.value, color: selectedColor.name });

  useEffect(() => { shownSrcRef.current = shownSrc; }, [shownSrc]);

  useEffect(() => {
    if (previewSrc === shownSrcRef.current) return;
    let cancelled = false;

    const prev = prevSelectionRef.current;
    const colorOnly =
      prev.category === category &&
      prev.type === selectedType.value &&
      prev.size === selectedSize.value &&
      prev.color !== selectedColor.name;
    prevSelectionRef.current = { category, type: selectedType.value, size: selectedSize.value, color: selectedColor.name };

    const swapInstant = () => {
      if (cancelled) return;
      loadedSrcs.current.add(previewSrc);
      setIncomingSrc(null);
      setIncomingReady(false);
      setShownSrc(previewSrc);
      shownSrcRef.current = previewSrc;
    };

    const swapSmooth = () => {
      if (cancelled) return;
      loadedSrcs.current.add(previewSrc);
      setIncomingSrc(previewSrc);
      setIncomingReady(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!cancelled) setIncomingReady(true);
        });
      });
    };

    const apply = colorOnly ? swapSmooth : swapInstant;

    if (loadedSrcs.current.has(previewSrc)) {
      apply();
      return () => { cancelled = true; };
    }

    const img = new window.Image();
    img.decoding = "async";
    img.onload = apply;
    img.onerror = apply;
    img.src = previewSrc;
    return () => { cancelled = true; };
  }, [previewSrc, category, selectedType.value, selectedSize.value, selectedColor.name]);

  const handleIncomingDone = () => {
    if (incomingSrc) {
      setShownSrc(incomingSrc);
      setIncomingSrc(null);
      setIncomingReady(false);
    }
  };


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

        <div className="relative z-10 mx-auto grid w-full max-w-none flex-1 gap-8 px-5 pb-10 pt-6 sm:px-8 sm:pb-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-4 lg:px-12 lg:pb-10 lg:pt-6">
          <div className="order-1 relative mx-auto flex w-full max-w-[760px] items-center justify-center lg:order-2 lg:max-w-none">
            <div className="relative h-[40svh] w-full min-h-[360px] sm:h-[62svh] lg:h-[90svh]">
              <Image
                src="/design-hero.webp"
                alt="Modern UPVC window showcase"
                fill
                priority
                unoptimized
                className="no-flip object-contain drop-shadow-[0_30px_55px_rgba(0,0,0,0.45)]"
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </div>
          </div>

          <div className="order-2 mx-auto w-full max-w-[920px] pb-4 lg:order-1 lg:mx-0 lg:pb-10">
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

          <div className="mt-12 overflow-hidden rounded-[2rem] border border-[#e7dddf] bg-white shadow-[0_10px_30px_rgba(53,4,14,0.05)]">
            <div className="grid lg:grid-cols-[1fr_1fr]">
              <div className="p-6 sm:p-8 lg:p-10">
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
                  <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#8B0A26] px-7 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#A30D2D]">
                    {t("design.request")}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={2} />
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[420px] border-t border-[#e7dddf] bg-[#f6f3f2] lg:min-h-full lg:border-s lg:border-t-0">
                <Image
                  src={bgSrc}
                  alt=""
                  aria-hidden
                  fill
                  unoptimized
                  className="object-cover object-bottom"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                <img
                  src={shownSrc}
                  alt={`${ar ? selectedType.labelAr : selectedType.labelEn} - ${ar ? selectedColor.nameAr : selectedColor.name} - ${ar ? selectedSize.labelAr : selectedSize.labelEn}`}
                  decoding="async"
                  className="object-contain object-bottom"
                  style={DOOR_IMAGE_STYLE[selectedSize.value] ?? { position: "absolute", height: "86%", width: "100%", left: 0, right: 0, bottom: 0, top: "auto" }}
                />
                {incomingSrc ? (
                  <img
                    src={incomingSrc}
                    alt={`${ar ? selectedType.labelAr : selectedType.labelEn} - ${ar ? selectedColor.nameAr : selectedColor.name} - ${ar ? selectedSize.labelAr : selectedSize.labelEn}`}
                    decoding="async"
                    className={`object-contain object-bottom transition-opacity duration-500 ease-out ${incomingReady ? "opacity-100" : "opacity-0"}`}
                    style={DOOR_IMAGE_STYLE[selectedSize.value] ?? { position: "absolute", height: "86%", width: "100%", left: 0, right: 0, bottom: 0, top: "auto" }}
                    onTransitionEnd={handleIncomingDone}
                  />
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
      <SiteFooter />
    </div>
  );
}
