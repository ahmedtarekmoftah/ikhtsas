"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center bg-white p-8 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-brand">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M5 12.5 10 17l9-10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h2 className="mt-5 text-[26px] font-semibold tracking-[-0.02em] text-[#1a1819]">
          Thank you for reaching out.
        </h2>
        <p className="mt-3 max-w-[380px] text-[15px] leading-[1.8] text-muted">
          We&apos;ve received your message and will get back to you as soon as
          possible.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-7 rounded-full border border-brand/30 px-6 py-2.5 text-[14px] font-medium text-brand transition hover:bg-brand hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-7 shadow-[0_20px_60px_rgba(58,1,16,0.06)] sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-[13px] font-medium text-[#3f3b3c]">Full Name</span>
          <input
            type="text"
            name="name"
            required
            placeholder="Your full name"
            className="mt-2 w-full border border-line bg-background px-4 py-3 text-[15px] text-foreground outline-none transition placeholder:text-[#a39b9e] focus:border-brand"
          />
        </label>
        <label className="block">
          <span className="text-[13px] font-medium text-[#3f3b3c]">Phone Number</span>
          <input
            type="tel"
            name="phone"
            required
            placeholder="+974 XXXX XXXX"
            className="mt-2 w-full border border-line bg-background px-4 py-3 text-[15px] text-foreground outline-none transition placeholder:text-[#a39b9e] focus:border-brand"
          />
        </label>
      </div>

      <label className="mt-5 block">
        <span className="text-[13px] font-medium text-[#3f3b3c]">Email Address</span>
        <input
          type="email"
          name="email"
          required
          placeholder="you@example.com"
          className="mt-2 w-full border border-line bg-background px-4 py-3 text-[15px] text-foreground outline-none transition placeholder:text-[#a39b9e] focus:border-brand"
        />
      </label>

      <label className="mt-5 block">
        <span className="text-[13px] font-medium text-[#3f3b3c]">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell us about your project..."
          className="mt-2 w-full resize-y border border-line bg-background px-4 py-3 text-[15px] text-foreground outline-none transition placeholder:text-[#a39b9e] focus:border-brand"
        />
      </label>

      <button
        type="submit"
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-[15px] font-medium text-white shadow-[0_10px_24px_rgba(122,31,75,0.18)] transition hover:-translate-y-0.5 hover:bg-brand-dark sm:w-auto"
      >
        Send Message
        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path d="M5 12h14m-7-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </form>
  );
}
