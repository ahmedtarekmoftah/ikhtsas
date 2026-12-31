"use client";

import Image from "next/image";
import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import HeroHeader from "@/components/HeroHeader";
import SiteFooter from "@/components/SiteFooter";
import CtaSection from "@/components/CtaSection";
import { useLang } from "@/lib/i18n";

type FormFields = { name: string; phone: string; email: string; message: string };
type FormErrors = Partial<Record<keyof FormFields, string>>;

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});
  const { t, lang } = useLang();
  const ar = lang === "ar";

  const contactItems = [
    { icon: Phone, key: "contact.phone", value: "+974 4451 5215", href: "tel:+97444515215" },
    { icon: Mail, key: "contact.email", value: "sales@euroupvc.com", href: "mailto:sales@euroupvc.com" },
    { icon: MapPin, key: "contact.location", value: ar ? "الدوحة، قطر" : "Doha, Qatar", href: undefined },
  ];

  function validate(payload: FormFields): FormErrors {
    const next: FormErrors = {};
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email);
    const phoneOk = /^[+\d\s().-]{7,20}$/.test(payload.phone);

    if (!payload.name.trim()) next.name = ar ? "يرجى إدخال الاسم الكامل." : "Please enter your full name.";
    else if (payload.name.trim().length < 2) next.name = ar ? "الاسم قصير جدًا." : "Name is too short.";

    if (!payload.phone.trim()) next.phone = ar ? "يرجى إدخال رقم الهاتف." : "Please enter your phone number.";
    else if (!phoneOk) next.phone = ar ? "يرجى إدخال رقم هاتف صحيح." : "Please enter a valid phone number.";

    if (!payload.email.trim()) next.email = ar ? "يرجى إدخال البريد الإلكتروني." : "Please enter your email address.";
    else if (!emailOk) next.email = ar ? "يرجى إدخال بريد إلكتروني صحيح." : "Please enter a valid email address.";

    if (!payload.message.trim()) next.message = ar ? "يرجى كتابة رسالتك." : "Please write your message.";
    else if (payload.message.trim().length < 10) next.message = ar ? "الرسالة قصيرة جدًا. يرجى إضافة تفاصيل أكثر." : "Your message is too short. Please add a bit more detail.";

    return next;
  }

  function clearFieldError(name: keyof FormFields) {
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      company: String(formData.get("company") || "").trim(), // honeypot
    };

    const nextErrors = validate(payload);
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setError(ar ? "يرجى تصحيح الحقول المحددة ثم المحاولة مرة أخرى." : "Please fix the highlighted fields and try again.");
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error((data as { error?: string }).error || (ar ? "تعذر إرسال الرسالة." : "Failed to send message."));
      }

      form.reset();
      setFieldErrors({});
      setSent(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      setError(msg || (ar ? "تعذر إرسال الرسالة الآن. يرجى المحاولة لاحقًا." : "Could not send your message right now. Please try again later."));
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
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#59233B]/10 text-[#59233B]">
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
                    onClick={() => { setSent(false); setError(""); setFieldErrors({}); }}
                    className="mt-7 rounded-full border border-[#59233B]/30 px-5 py-2.5 text-[13px] font-semibold text-[#59233B] transition hover:bg-[#59233B] hover:text-white"
                  >
                    {t("contact.sendAnother")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Honeypot field for spam bots */}
                  <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] top-auto h-0 w-0 opacity-0" />
                  <Field label={t("contact.name")} name="name" type="text" placeholder={t("contact.name")} error={fieldErrors.name} onChange={() => clearFieldError("name")} />
                  <Field label={t("contact.phoneNumber")} name="phone" type="tel" placeholder={t("contact.phoneNumber")} error={fieldErrors.phone} onChange={() => clearFieldError("phone")} />
                  <Field label={t("contact.emailAddress")} name="email" type="email" placeholder={t("contact.emailAddress")} error={fieldErrors.email} onChange={() => clearFieldError("email")} />
                  <label className="block">
                    <span className="sr-only">{t("contact.message")}</span>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder={t("contact.message")}
                      onChange={() => clearFieldError("message")}
                      className={`w-full resize-y rounded-[1rem] border bg-[#efebea] px-5 py-4 text-[15px] text-[#2a2728] outline-none transition placeholder:text-[#7a7576] focus:bg-white ${fieldErrors.message ? "border-[#59233B] focus:border-[#59233B]" : "border-[#e3dcda] focus:border-[#59233B]/40"}`}
                    />
                    {fieldErrors.message ? <p className="mt-2 text-[13px] font-medium text-[#59233B]">{fieldErrors.message}</p> : null}
                  </label>

                  {error ? (
                    <div className="rounded-[1rem] border border-[#f0cfd3] bg-[#fff5f6] px-4 py-3 text-[14px] leading-[1.7] text-[#59233B]">
                      {error}
                    </div>
                  ) : null}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={sending}
                      className="group inline-flex items-center gap-3 rounded-full border border-[#59233B]/35 bg-[linear-gradient(180deg,#59233B_0%,#59233B_100%)] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_34px_rgba(89,35,59,0.38)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(89,35,59,0.5)] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {sending ? (ar ? "جارٍ الإرسال..." : "Sending...") : t("contact.send")}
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
  error,
  onChange,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  error?: string;
  onChange: () => void;
}) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        onChange={onChange}
        className={`w-full rounded-full border bg-[#efebea] px-5 py-4 text-[15px] text-[#2a2728] outline-none transition placeholder:text-[#7a7576] focus:bg-white ${error ? "border-[#59233B] focus:border-[#59233B]" : "border-[#e3dcda] focus:border-[#59233B]/40"}`}
      />
      {error ? <p className="mt-2 text-[13px] font-medium text-[#59233B]">{error}</p> : null}
    </label>
  );
}
