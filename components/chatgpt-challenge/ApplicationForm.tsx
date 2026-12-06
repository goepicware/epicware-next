"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "./motion";
import WhatsAppButton from "./WhatsAppButton";
import { trackEvent } from "@/lib/meta-tracking";
import { FORM_ENDPOINT } from "./constants";

const inputClass =
  "flex h-11 w-full rounded-xl border border-[#E3DDCF] bg-[#F6F3EC] px-3 py-2 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A55] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

const labelClass = "text-sm font-medium text-[#111827]";

export default function ApplicationForm() {
  const [form, setForm] = useState({
    businessName: "",
    website: "",
    gbpLink: "",
    targetService: "",
    customerSearch: "",
    serviceArea: "",
    whatsapp: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  // Honeypot + time-trap, paired with server-side checks in
  // app/api/chatgpt-challenge-lead/route.ts — same pattern as
  // components/contact/ContactForm.tsx.
  const [honeypot, setHoneypot] = useState("");
  const [formRenderedAt] = useState(() => Date.now());
  const statusRef = useRef<HTMLDivElement>(null);

  const set = (field: keyof typeof form, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, honeypot, formRenderedAt }),
      });
      if (!res.ok) throw new Error("Failed");

      // Standard event only — form contents never go to the pixel.
      trackEvent("Lead", { customData: { content_name: "The 48-Hour ChatGPT Ranking Challenge" } });

      setStatus("success");
      setForm({ businessName: "", website: "", gbpLink: "", targetService: "", customerSearch: "", serviceArea: "", whatsapp: "" });
    } catch {
      setStatus("error");
    } finally {
      statusRef.current?.focus();
    }
  };

  return (
    <section id="apply" className="bg-[#111827] bg-[radial-gradient(ellipse_900px_500px_at_50%_-10%,rgba(15,122,85,0.10),transparent_65%)] py-20 lg:py-28">
      <div className="max-w-xl mx-auto px-6">
        <motion.div {...fadeUp(0)} className="text-center mb-10">
          <h2 className="font-display font-bold text-white leading-[1.1] tracking-[-0.02em] mb-4" style={{ fontSize: "clamp(1.7rem, 3vw, 2.4rem)" }}>
            Apply to qualify.
          </h2>
          <p className="text-white/55 text-[0.98rem] leading-relaxed">
            We assess every application within 24 hours and only accept challenges we believe we
            can win.
          </p>
        </motion.div>

        <div className="rounded-2xl bg-white border border-[#E3DDCF] p-7 lg:p-9 shadow-sm">
        {status === "success" ? (
          <div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className="text-center py-6">
            <div className="w-14 h-14 rounded-full bg-[#0F7A55]/15 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl text-[#0F7A55]">✓</span>
            </div>
            <p className="text-[#111827] text-[1.05rem] leading-relaxed">
              Got it. We are checking your site, your Google profile and your search now. You
              will hear from us on WhatsApp within 24 hours.
            </p>
          </div>
        ) : (
          <motion.form {...fadeUp(0.08)} onSubmit={handleSubmit} className="space-y-5">
            <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", top: "-9999px", height: 0, width: 0, overflow: "hidden" }}>
              <label htmlFor="cc_company_website">Company Website</label>
              <input
                id="cc_company_website"
                name="cc_company_website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="businessName" className={labelClass}>
                Business name
              </label>
              <input
                id="businessName"
                required
                autoComplete="organization"
                value={form.businessName}
                onChange={(e) => set("businessName", e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label htmlFor="website" className={labelClass}>
                  Website address
                </label>
                <input
                  id="website"
                  type="url"
                  required
                  autoComplete="url"
                  placeholder="https://"
                  value={form.website}
                  onChange={(e) => set("website", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="gbpLink" className={labelClass}>
                  Google Maps link
                </label>
                <input
                  id="gbpLink"
                  type="url"
                  required
                  placeholder="https://maps.google.com/..."
                  value={form.gbpLink}
                  onChange={(e) => set("gbpLink", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="targetService" className={labelClass}>
                What service do you most want to be recommended for?
              </label>
              <input
                id="targetService"
                required
                value={form.targetService}
                onChange={(e) => set("targetService", e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="customerSearch" className={labelClass}>
                What would a customer type into ChatGPT to find you?
              </label>
              <input
                id="customerSearch"
                required
                value={form.customerSearch}
                onChange={(e) => set("customerSearch", e.target.value)}
                className={inputClass}
                aria-describedby="customerSearch-helper"
              />
              <p id="customerSearch-helper" className="text-xs text-white/40">
                We will refine it with you.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label htmlFor="serviceArea" className={labelClass}>
                  Where do you serve?
                </label>
                <input
                  id="serviceArea"
                  required
                  autoComplete="address-level2"
                  placeholder="e.g. Changi, Singapore"
                  value={form.serviceArea}
                  onChange={(e) => set("serviceArea", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="whatsapp" className={labelClass}>
                  Your WhatsApp number
                </label>
                <input
                  id="whatsapp"
                  required
                  type="tel"
                  autoComplete="tel"
                  placeholder="+65 8XXX XXXX"
                  value={form.whatsapp}
                  onChange={(e) => set("whatsapp", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            {status === "error" && (
              <div ref={statusRef} tabIndex={-1} role="alert" aria-live="assertive" className="space-y-3">
                <p className="text-sm text-[#C8321D]">
                  Something went wrong. Please try again or message us on WhatsApp.
                </p>
                <WhatsAppButton
                  label="Message us on WhatsApp"
                  className="inline-flex items-center justify-center h-11 px-5 rounded-full border border-[#111827]/15 text-[#111827] font-semibold text-sm hover:bg-[#F6F3EC] transition-all duration-200"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex items-center justify-center w-full h-12 rounded-full bg-[#111827] text-white font-bold text-sm hover:bg-[#1f2937] disabled:opacity-60 transition-all duration-200"
            >
              {status === "submitting" ? "Submitting…" : "Apply to qualify"}
            </button>

            <p className="text-xs text-[#9CA3AF] text-center">
              Applications are assessed first. We only accept challenges we believe we can win.
            </p>
          </motion.form>
        )}
        </div>

        {status !== "success" && (
          <div className="mt-8 text-center">
            <p className="text-white/50 text-sm mb-3">Prefer WhatsApp?</p>
            <WhatsAppButton
              label="Message us on WhatsApp"
              className="inline-flex items-center justify-center h-11 px-6 rounded-full border border-white/20 text-white font-semibold text-sm hover:bg-white/10 transition-all duration-200"
            />
          </div>
        )}
      </div>
    </section>
  );
}
