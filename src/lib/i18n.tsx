"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useState } from "react";

export type Lang = "en" | "ar";
type Dict = Record<string, string>;

const en: Dict = {
  "nav.home": "Home",
  "nav.about": "About Us",
  "nav.projects": "Our Projects",
  "nav.design": "Design Your Own",
  "nav.contact": "Contact Us",
  "nav.quote": "Get a free quote",

  "footer.tagline": "Premium UPVC windows and doors solutions for homes and businesses across Qatar.",
  "footer.rights": "© 2026 Al Ikhtisas Al Ouroby. All rights reserved.",
  "footer.location": "UPVC Windows & Doors — Qatar",

  "hero.eyebrow": "UPVC Windows & Doors — Qatar",
  "hero.title1": "Elegant Windows &",
  "hero.title2": "Doors for Modern Homes",
  "hero.subtitle": "High-quality UPVC solutions that combine elegance, insulation, and durability.",
  "hero.explore": "Explore Our Products",
  "hero.watch": "Watch Our Story",

  "about.eyebrow": "About Al Ikhtisas Al Ouroby",
  "about.title": "Crafting Comfort,",
  "about.title2": "Frame by Frame.",
  "about.p1": "Al Ikhtisas Al Ouroby specializes in premium UPVC windows and doors that bring together modern aesthetics, thermal insulation, and long-lasting performance. Based in Qatar, we help homeowners and businesses create spaces that feel quieter, cooler, and more refined.",
  "about.p2": "From precise manufacturing to professional installation, every detail is handled with care — so your home looks beautiful and performs beautifully, year after year.",
  "about.cta": "Learn more about us",
  "about.years": "Years of\nExperience",
  "about.pillars.eyebrow": "Why clients trust us",
  "about.pillars.title": "Experience. Quality. Trust.",
  "about.pillar1.title": "Experience",
  "about.pillar1.lead": "16+",
  "about.pillar1.text": "Years in the market",
  "about.pillar2.title": "Quality",
  "about.pillar2.lead": "International",
  "about.pillar2.text": "Quality standards",
  "about.pillar3.title": "Trust",
  "about.pillar3.lead": "Hundreds",
  "about.pillar3.text": "of satisfied clients",

  "solutions.eyebrow": "Our Solutions",
  "solutions.title": "Designed for every space.",
  "solutions.title2": "Built for every need.",
  "solutions.subtitle": "From windows to doors and fully custom systems, we deliver UPVC solutions that elevate comfort, style, and performance.",
  "solutions.learn": "Learn more",

  "benefits.eyebrow": "Why Choose UPVC",
  "benefits.title": "More than windows.",
  "benefits.title2": "A better way to live.",
  "benefits.subtitle": "UPVC systems are designed to make your home more comfortable, efficient, and beautiful — with performance you can feel every day.",

  "stats.years": "Years Experience",
  "stats.projects": "Projects Delivered",
  "stats.clients": "Client Satisfaction",
  "stats.support": "Support & Service",

  "projects.eyebrow": "Our Projects",
  "projects.title": "Built with precision.",
  "projects.title2": "Trusted across Qatar.",
  "projects.subtitle": "A glimpse of the spaces we've helped transform with premium UPVC windows and doors.",
  "projects.viewAll": "View all projects",

  "cta.eyebrow": "Ready to upgrade your space?",
  "cta.title": "Let's build something",
  "cta.title2": "beautiful together.",
  "cta.subtitle": "Get expert advice, premium UPVC solutions, and a finish that transforms your home or project.",
  "cta.button": "Get a free quote",
  "cta.call": "Or call us",

  "contact.eyebrow": "Contact Us",
  "contact.title": "Get in Touch",
  "contact.text": "Contact us for inquiries, quotes, or consultations. We're here to help you choose the right UPVC solution.",
  "contact.phone": "Phone",
  "contact.email": "Email",
  "contact.location": "Location",
  "contact.name": "Full Name",
  "contact.phoneNumber": "Phone Number",
  "contact.emailAddress": "Email Address",
  "contact.message": "Message",
  "contact.send": "Send Message",
  "contact.sentTitle": "Message sent",
  "contact.sentText": "Thank you for reaching out. We'll get back to you as soon as possible.",
  "contact.sendAnother": "Send another message",

  "aboutPage.eyebrow": "About Us",
  "aboutPage.title": "A Trusted Name",
  "aboutPage.title2": "in Windows & Doors",
  "aboutPage.text": "With over 16 years of experience, Al Ikhtisas Al Ouroby has become a leading provider of high-quality UPVC and aluminum windows and doors in Qatar.",
  "aboutPage.valuesEyebrow": "What Sets Us Apart",
  "aboutPage.valuesTitle": "Built on quality.",
  "aboutPage.valuesTitle2": "Driven by trust.",
  "aboutPage.valuesText": "Every project we deliver reflects our commitment to precision, durability, and a better living experience for our clients in Qatar.",
  "aboutPage.vision": "Our Vision",
  "aboutPage.visionText": "To be the most trusted name in UPVC and aluminum solutions in Qatar, setting the standard for quality, design, and customer satisfaction.",
  "aboutPage.mission": "Our Mission",
  "aboutPage.missionText": "To deliver premium windows and doors that combine beauty, performance, and durability — with expert craftsmanship and service our clients can rely on.",
  "aboutPage.ctaTitle": "Let's bring quality to your next project.",
  "aboutPage.ctaText": "Talk to our team for expert advice, tailored solutions, and a free quote.",

  "projectsPage.eyebrow": "Our Projects",
  "projectsPage.title": "Our Projects",
  "projectsPage.text": "A selection of our completed projects across residential and commercial spaces in Qatar.",
  "projectsPage.filter.all": "All Projects",
  "projectsPage.filter.residential": "Residential",
  "projectsPage.filter.commercial": "Commercial",
  "projectsPage.filter.villas": "Villas",
  "projectsPage.empty": "No projects found in this category.",

  "design.eyebrow": "Design Your Own",
  "design.title": "Customize Your",
  "design.title2": "Window or Door",
  "design.text": "Choose the type, style, color, and dimensions, and get a real-time preview of your design.",
  "design.start": "Start Designing",
  "design.configEyebrow": "Build your design",
  "design.configTitle": "See it come to life.",
  "design.configTitle2": "In real time.",
  "design.preview": "Live Preview",
  "design.step1": "Select Type",
  "design.step2": "Choose Style",
  "design.step3": "Pick Color",
  "design.step4": "Set Dimensions",
  "design.type": "Type",
  "design.style": "Style",
  "design.color": "Color",
  "design.size": "Size",
  "design.request": "Request this design",
};

const ar: Dict = {
  "nav.home": "الرئيسية",
  "nav.about": "من نحن",
  "nav.projects": "مشاريعنا",
  "nav.design": "صمم بنفسك",
  "nav.contact": "تواصل معنا",
  "nav.quote": "احصل على عرض مجاني",

  "footer.tagline": "حلول نوافذ وأبواب UPVC المميزة للمنازل والشركات في قطر.",
  "footer.rights": "© 2026 الاختصاص الأوروبي. جميع الحقوق محفوظة.",
  "footer.location": "نوافذ وأبواب UPVC — قطر",

  "hero.eyebrow": "نوافذ وأبواب UPVC — قطر",
  "hero.title1": "نوافذ وأبواب أنيقة",
  "hero.title2": "للمنازل العصرية",
  "hero.subtitle": "حلول UPVC عالية الجودة تجمع بين الأناقة والعزل والمتانة.",
  "hero.explore": "استكشف منتجاتنا",
  "hero.watch": "شاهد قصتنا",

  "about.eyebrow": "عن الاختصاص الأوروبي",
  "about.title": "نصنع الراحة،",
  "about.title2": "إطاراً بعد إطار.",
  "about.p1": "يتخصص الاختصاص الأوروبي في نوافذ وأبواب UPVC المميزة التي تجمع بين الجمال العصري والعزل الحراري والأداء طويل الأمد. من مقرنا في قطر، نساعد أصحاب المنازل والشركات على إنشاء مساحات أكثر هدوءاً وبرودة وأناقة.",
  "about.p2": "من التصنيع الدقيق إلى التركيب الاحترافي، نهتم بكل تفصيل — ليبدو منزلك جميلاً ويعمل بكفاءة عالية عاماً بعد عام.",
  "about.cta": "اعرف المزيد عنا",
  "about.years": "سنوات من\nالخبرة",
  "about.pillars.eyebrow": "لماذا يثق بنا العملاء",
  "about.pillars.title": "خبرة. جودة. ثقة.",
  "about.pillar1.title": "الخبرة",
  "about.pillar1.lead": "+16",
  "about.pillar1.text": "سنة في السوق",
  "about.pillar2.title": "الجودة",
  "about.pillar2.lead": "معايير",
  "about.pillar2.text": "جودة عالمية",
  "about.pillar3.title": "الثقة",
  "about.pillar3.lead": "مئات",
  "about.pillar3.text": "العملاء الراضين",

  "solutions.eyebrow": "حلولنا",
  "solutions.title": "مصممة لكل مساحة.",
  "solutions.title2": "ومبنية لكل احتياج.",
  "solutions.subtitle": "من النوافذ إلى الأبواب والأنظمة المخصصة بالكامل، نقدم حلول UPVC ترتقي بالراحة والأناقة والأداء.",
  "solutions.learn": "اعرف المزيد",

  "benefits.eyebrow": "لماذا UPVC",
  "benefits.title": "أكثر من مجرد نوافذ.",
  "benefits.title2": "طريقة أفضل للعيش.",
  "benefits.subtitle": "أنظمة UPVC مصممة لتجعل منزلك أكثر راحة وكفاءة وجمالاً — بأداء تشعر به كل يوم.",

  "stats.years": "سنوات الخبرة",
  "stats.projects": "مشاريع منجزة",
  "stats.clients": "رضا العملاء",
  "stats.support": "الدعم والخدمة",

  "projects.eyebrow": "مشاريعنا",
  "projects.title": "تنفيذ بدقة.",
  "projects.title2": "ثقة في جميع أنحاء قطر.",
  "projects.subtitle": "لمحة عن المساحات التي ساعدنا في تحويلها بنوافذ وأبواب UPVC المميزة.",
  "projects.viewAll": "عرض كل المشاريع",

  "cta.eyebrow": "جاهز لتطوير مساحتك؟",
  "cta.title": "لنبنِ شيئاً",
  "cta.title2": "جميلاً معاً.",
  "cta.subtitle": "احصل على استشارة خبراء وحلول UPVC مميزة ولمسة نهائية تحول منزلك أو مشروعك.",
  "cta.button": "احصل على عرض مجاني",
  "cta.call": "أو اتصل بنا",

  "contact.eyebrow": "تواصل معنا",
  "contact.title": "تواصل معنا",
  "contact.text": "تواصل معنا للاستفسارات أو عروض الأسعار أو الاستشارات. نحن هنا لمساعدتك في اختيار حل UPVC المناسب.",
  "contact.phone": "الهاتف",
  "contact.email": "البريد الإلكتروني",
  "contact.location": "الموقع",
  "contact.name": "الاسم الكامل",
  "contact.phoneNumber": "رقم الهاتف",
  "contact.emailAddress": "البريد الإلكتروني",
  "contact.message": "رسالتك",
  "contact.send": "إرسال الرسالة",
  "contact.sentTitle": "تم إرسال الرسالة",
  "contact.sentText": "شكراً لتواصلك معنا. سنعود إليك في أقرب وقت ممكن.",
  "contact.sendAnother": "إرسال رسالة أخرى",

  "aboutPage.eyebrow": "من نحن",
  "aboutPage.title": "اسم موثوق",
  "aboutPage.title2": "في عالم النوافذ والأبواب",
  "aboutPage.text": "مع أكثر من 16 عاماً من الخبرة، أصبح الاختصاص الأوروبي مزوداً رائداً للنوافذ والأبواب عالية الجودة من UPVC والألمنيوم في قطر.",
  "aboutPage.valuesEyebrow": "ما يميزنا",
  "aboutPage.valuesTitle": "نبني على الجودة.",
  "aboutPage.valuesTitle2": "ويقودنا الثقة.",
  "aboutPage.valuesText": "يعكس كل مشروع نقدمه التزامنا بالدقة والمتانة وتجربة معيشية أفضل لعملائنا في قطر.",
  "aboutPage.vision": "رؤيتنا",
  "aboutPage.visionText": "أن نكون الاسم الأكثر ثقة في حلول UPVC والألمنيوم في قطر، ونضع المعيار للجودة والتصميم ورضا العملاء.",
  "aboutPage.mission": "مهمتنا",
  "aboutPage.missionText": "تقديم نوافذ وأبواب مميزة تجمع بين الجمال والأداء والمتانة — بحرفية خبيرة وخدمة يمكن لعملائنا الاعتماد عليها.",
  "aboutPage.ctaTitle": "لنقدم الجودة لمشروعك القادم.",
  "aboutPage.ctaText": "تحدث إلى فريقنا للحصول على استشارة خبيرة وحلول مصممة خصيصاً وعرض مجاني.",

  "projectsPage.eyebrow": "مشاريعنا",
  "projectsPage.title": "مشاريعنا",
  "projectsPage.text": "مجموعة مختارة من مشاريعنا المنجزة في المساحات السكنية والتجارية في قطر.",
  "projectsPage.filter.all": "كل المشاريع",
  "projectsPage.filter.residential": "سكني",
  "projectsPage.filter.commercial": "تجاري",
  "projectsPage.filter.villas": "فلل",
  "projectsPage.empty": "لا توجد مشاريع في هذه الفئة.",

  "design.eyebrow": "صمم بنفسك",
  "design.title": "خصص",
  "design.title2": "نافذتك أو بابك",
  "design.text": "اختر النوع والتصميم واللون والأبعاد، واحصل على معاينة فورية لتصميمك.",
  "design.start": "ابدأ التصميم",
  "design.configEyebrow": "ابنِ تصميمك",
  "design.configTitle": "شاهده ينبض بالحياة.",
  "design.configTitle2": "في الوقت الفعلي.",
  "design.preview": "معاينة مباشرة",
  "design.step1": "اختر النوع",
  "design.step2": "اختر التصميم",
  "design.step3": "اختر اللون",
  "design.step4": "حدد الأبعاد",
  "design.type": "النوع",
  "design.style": "التصميم",
  "design.color": "اللون",
  "design.size": "المقاس",
  "design.request": "اطلب هذا التصميم",
};

const dictionaries: Record<Lang, Dict> = { en, ar };

type I18nContextValue = {
  lang: Lang;
  dir: "ltr" | "rtl";
  t: (key: string) => string;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [resolved, setResolved] = useState(false);

  useLayoutEffect(() => {
    const saved = window.localStorage.getItem("lang");
    if (saved === "ar" || saved === "en") setLang(saved);
    setResolved(true);
  }, []);

  useLayoutEffect(() => {
    if (!resolved) return;
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    html.style.visibility = "";
  }, [lang, resolved]);

  useEffect(() => {
    if (!resolved) return;
    window.localStorage.setItem("lang", lang);
  }, [lang, resolved]);

  useEffect(() => {
    if (!resolved) return;
    const html = document.documentElement;
    html.classList.add("lang-switching");
    const id = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        html.classList.remove("lang-switching");
      });
    });
    return () => window.cancelAnimationFrame(id);
  }, [lang, resolved]);

  const value = useMemo<I18nContextValue>(() => {
    const dict = dictionaries[lang];
    return {
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      t: (key: string) => dict[key] ?? en[key] ?? key,
      setLang,
      toggleLang: () => setLang((l) => (l === "en" ? "ar" : "en")),
    };
  }, [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export const I18nProvider = LanguageProvider;

export function useLang() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}

export const useI18n = useLang;
