"use client";

import Image from "next/image";
import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import HeroHeader from "@/components/HeroHeader";
import SiteFooter from "@/components/SiteFooter";
import CtaSection from "@/components/CtaSection";
import { useLang } from "@/lib/i18n";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const { t, lang } = useLang();

  const contactItems = [
    { icon: Phone, key: "contact.phone", value: "+974 4451 5215", href: "tel:+97444515215" },
    { icon: Mail, key: "contact.email", value: "info@euro-upvc.qa", href: "mailto:info@euro-upvc.qa" },
    { icon: MapPin, key: "contact.location", value: lang === "ar" ? "الدوحة، قطر" : "Doha, Qatar", href: undefined },
  ];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSending(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to send");
      }

      form.reset();
      setSent(true);
    } catch {
      setError(lang === "ar" ? "تعذر إرسال الرسالة. حاول مرة أخرى." : "Could not send the message. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="min-h-svh bg-[#2a050d] text-white">
      <section className="relative flex min-h-svh flex-col overflow-hidden bg-[#3a0816]">
        {/* Background photo (whole section) */}
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/project-2.jpg"
            alt=""
            aria-hidden="true"
            fill
            priority
            unoptimized
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(45,7,18,0.94)_0%,rgba(72,16,30,0.88)_28%,rgba(122,52,62,0.62)_52%,rgba(122,52,62,0.30)_72%,rgba(30,10,14,0.22)_100%)] rtl:bg-[linear-gradient(260deg,rgba(45,7,18,0.94)_0%,rgba(72,16,30,0.88)_28%,rgba(122,52,62,0.62)_52%,rgba(122,52,62,0.30)_72%,rgba(30,10,14,0.22)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(35,5,14,0.30)_0%,rgba(35,5,14,0.06)_35%,rgba(35,5,14,0.18)_70%,rgba(25,4,10,0.52)_100%)]" />
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#ffcfbf]/10 blur-[120px]" />
        </div>

        <div className="relative z-50">
          <HeroHeader active="Contact Us" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1500px] flex-1 items-center gap-10 px-6 pb-16 pt-14 sm:px-10 sm:pb-20 sm:pt-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:px-16 lg:pb-24 lg:pt-20">
          {/* Left */}
          <div className="max-w-[520px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/80">
              {t("contact.eyebrow")}
            </p>
            <h1 className="mt-5 text-[clamp(2.2rem,4.8vw,4rem)] font-extrabold leading-[0.96] tracking-[-0.04em] text-white">
              {t("contact.title")}
            </h1>
            <p className="mt-5 max-w-[420px] text-[15px] leading-[1.8] text-white/82 sm:text-[16px]">
              {t("contact.text")}
            </p>

            <div className="mt-10 space-y-6">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/[0.04] text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <span>
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
                        {t(item.key)}
                      </span>
                      <span className="mt-1 block text-[17px] font-medium tracking-[-0.01em] text-white" dir="ltr">
                        {item.value}
                      </span>
                    </span>
                  </>
                );

                return item.href ? (
                  <a key={item.key} href={item.href} className="group flex items-center gap-4">
                    {inner}
                  </a>
                ) : (
                  <div key={item.key} className="flex items-center gap-4">
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: form */}
          <div className="w-full lg:ms-auto lg:max-w-[620px]">
            <div className="rounded-[1.75rem] border border-white/45 bg-[#f6f1ef]/92 p-5 shadow-[0_24px_70px_rgba(20,2,8,0.28)] backdrop-blur-xl sm:p-7">
              {sent ? (
                <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#8B0A26]/10 text-[#8B0A26]">
                    <ArrowRight className="h-6 w-6 -rotate-45" strokeWidth={1.8} />
                  </span>
                  <h2 className="mt-5 text-[26px] font-bold tracking-[-0.02em] text-[#1A1A1A]">
                    {t("contact.sentTitle")}
                  </h2>
                  <p className="mt-3 max-w-[340px] text-[15px] leading-[1.8] text-[#5d585a]">
                    {t("contact.sentText")}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-7 rounded-full border border-[#8B0A26]/30 px-5 py-2.5 text-[13px] font-semibold text-[#8B0A26] transition hover:bg-[#8B0A26] hover:text-white"
                  >
                    {t("contact.sendAnother")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Field label={t("contact.name")} name="name" type="text" placeholder={t("contact.name")} />
                  <Field label={t("contact.phoneNumber")} name="phone" type="tel" placeholder={t("contact.phoneNumber")} />
                  <Field label={t("contact.emailAddress")} name="email" type="email" placeholder={t("contact.emailAddress")} />
                  <label className="block">
                    <span className="sr-only">{t("contact.message")}</span>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder={t("contact.message")}
                      className="w-full resize-y rounded-[1rem] border border-[#e3dcda] bg-[#efebea] px-5 py-4 text-[15px] text-[#2a2728] outline-none transition placeholder:text-[#7a7576] focus:border-[#8B0A26]/40 focus:bg-white"
                    />
                  </label>

                  {error ? <p className="text-[14px] text-red-600">{error}</p> : null}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={sending}
                      className="group inline-flex items-center gap-3 rounded-full border border-[#ff6a7f]/35 bg-[linear-gradient(180deg,#d81b3f_0%,#a40f2a_100%)] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_34px_rgba(184,15,46,0.38)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(184,15,46,0.5)] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {sending ? (lang === "ar" ? "جارٍ الإرسال..." : "Sending...") : t("contact.send")}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" strokeWidth={2.1} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
      <SiteFooter />
    </div>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
}) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <input
        type={type}
        name={name}
        required
        placeholder={placeholder}
        className="w-full rounded-full border border-[#e3dcda] bg-[#efebea] px-5 py-4 text-[15px] text-[#2a2728] outline-none transition placeholder:text-[#7a7576] focus:border-[#8B0A26]/40 focus:bg-white"
      />
    </label>
  );
}
