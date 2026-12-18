"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Check,
  Copy,
  Facebook,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { site } from "@/content/site";
import { Field, Input, Select, Textarea } from "@/components/ui/Field";
import { SuccessCheck } from "@/components/ui/SuccessCheck";
import { Toast, type ToastState } from "@/components/ui/Toast";
import { contactSchema, type ContactValues } from "@/lib/validation";
import { submitToApi } from "@/lib/forms";
import { on } from "@/lib/bus";
import { EASE } from "@/lib/animations";
import { copyText } from "@/lib/utils";

export function Contact() {
  const [success, setSuccess] = useState(false);
  const [toast, setToast] = useState<ToastState>({ open: false, tone: "success", title: "", message: "" });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyTimer = useRef<number | null>(null);

  const closeToast = useCallback(() => setToast((t) => ({ ...t, open: false })), []);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { type: "contact", name: "", email: "", subject: "", message: "", company: "" },
  });

  // Pre-fill the subject from other sections (e.g. Scholarship enquiry).
  useEffect(() => {
    return on("rothyawi:prefill-contact", ({ subject }) => {
      setSuccess(false);
      setValue("subject", subject, { shouldValidate: false });
      const select = document.getElementById("contact-subject") as HTMLSelectElement | null;
      if (select) {
        const hasOption = Array.from(select.options).some((o) => o.value === subject);
        if (!hasOption) {
          const opt = document.createElement("option");
          opt.value = subject;
          opt.textContent = subject;
          opt.dataset.dynamic = "true";
          select.appendChild(opt);
        }
      }
    });
  }, [setValue]);

  const onSubmit = async (values: ContactValues) => {
    const res = await submitToApi(values);
    if (res.ok) {
      setSuccess(true);
      setToast({ open: true, tone: "success", title: site.forms.successTitle, message: site.forms.successContact });
      reset({ type: "contact", name: "", email: "", subject: "", message: "", company: "" });
    } else {
      setError("root", { message: res.error });
      setToast({ open: true, tone: "error", title: site.forms.errorTitle, message: res.error });
    }
  };

  const copyValue = async (key: string, value: string) => {
    const ok = await copyText(value);
    if (!ok) return;
    setCopiedKey(key);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopiedKey(null), 2000);
  };

  const subjectOptions = [...site.forms.subjects];

  return (
    <section id="contact" className="scroll-mt-24 bg-cream text-ink">
      <div className="container-x section-pad">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-green">
            <span className="h-0.5 w-8 bg-gold" aria-hidden="true" />
            We&apos;d love to hear from you
          </p>
          <h2 className="fluid-h2 mt-4 font-display text-green-dark">{site.contactSection.heading}</h2>
          <p className="mt-4 text-base leading-[1.7] text-ink/75 sm:text-lg">{site.contactSection.intro}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* Form card */}
          <div className="border border-ink/10 bg-white p-6 shadow-[0_0_30px_rgba(0,0,0,0.05)] sm:p-9">
            <AnimatePresence mode="wait" initial={false}>
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="flex flex-col items-center py-8 text-center"
                  role="status"
                >
                  <SuccessCheck className="h-20 w-20" />
                  <h3 className="mt-5 font-display text-2xl font-bold text-green-dark sm:text-3xl">
                    {site.forms.successTitle}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                    {site.forms.successContact}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSuccess(false)}
                    className="mt-6 inline-flex items-center gap-1.5 rounded-[2px] border border-green px-5 py-2.5 text-sm font-semibold text-green transition-colors hover:bg-green hover:text-white"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="relative grid gap-5 sm:grid-cols-2"
                >
                  <Field label="Full name" htmlFor="contact-name" error={errors.name?.message}>
                    <Input id="contact-name" autoComplete="name" placeholder="Your name" invalid={!!errors.name} aria-describedby={errors.name ? "contact-name-error" : undefined} {...register("name")} />
                  </Field>
                  <Field label="Email address" htmlFor="contact-email" error={errors.email?.message}>
                    <Input id="contact-email" type="email" autoComplete="email" placeholder="you@example.com" invalid={!!errors.email} aria-describedby={errors.email ? "contact-email-error" : undefined} {...register("email")} />
                  </Field>
                  <Field label="Subject" htmlFor="contact-subject" error={errors.subject?.message} className="sm:col-span-2">
                    <Select id="contact-subject" invalid={!!errors.subject} aria-describedby={errors.subject ? "contact-subject-error" : undefined} {...register("subject")}>
                      <option value="">Select a subject</option>
                      {subjectOptions.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </Select>
                  </Field>
                  <Field label="Message" htmlFor="contact-message" error={errors.message?.message} className="sm:col-span-2">
                    <Textarea id="contact-message" placeholder="Write your message here" invalid={!!errors.message} aria-describedby={errors.message ? "contact-message-error" : undefined} {...register("message")} />
                  </Field>

                  <div className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                    <label htmlFor="contact-company">Company (leave empty)</label>
                    <input id="contact-company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
                  </div>

                  {errors.root?.message && (
                    <p role="alert" className="border border-ink bg-cream px-4 py-3 text-sm font-semibold text-ink sm:col-span-2">
                      {errors.root.message}
                    </p>
                  )}

                  <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-green px-7 py-3.5 text-[0.95rem] font-semibold text-white transition-colors duration-300 hover:bg-green-dark disabled:opacity-60"
                    >
                      {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
                      {isSubmitting ? "Sending…" : site.contactSection.button}
                    </button>
                    <p className="text-xs text-muted">{site.forms.privacy}</p>
                  </div>
                </form>
              )}
            </AnimatePresence>
          </div>

          {/* Details */}
          <div className="flex flex-col gap-4">
            {/* Email with copy */}
            <div className="flex items-start gap-4 border border-ink/10 bg-white p-5 shadow-[0_0_30px_rgba(0,0,0,0.05)]">
              <span className="grid h-11 w-11 shrink-0 place-items-center bg-green text-white">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Email</p>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="mt-1 block break-all text-sm font-semibold text-ink underline-offset-4 hover:text-green hover:underline"
                >
                  {site.contact.email}
                </a>
              </div>
              <CopyButton
                copied={copiedKey === "email"}
                onClick={() => copyValue("email", site.contact.email)}
                label="Copy email address"
              />
            </div>

            {/* Instagram */}
            <DetailCard icon={<Instagram className="h-5 w-5" aria-hidden="true" />} label="Instagram">
              <a
                href={site.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ink underline-offset-4 hover:text-green hover:underline"
              >
                {site.contact.instagramHandle}
              </a>
            </DetailCard>

            {/* Facebook */}
            <DetailCard icon={<Facebook className="h-5 w-5" aria-hidden="true" />} label="Facebook">
              <a
                href={site.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ink underline-offset-4 hover:text-green hover:underline"
              >
                ROTHYAWI on Facebook
              </a>
            </DetailCard>

            {/* Address */}
            <DetailCard icon={<MapPin className="h-5 w-5" aria-hidden="true" />} label="Address">
              <p className="font-semibold leading-relaxed text-ink">{site.contact.address}</p>
            </DetailCard>

            <div className="grid gap-4 xs:grid-cols-2">
              <DetailCard icon={<Phone className="h-5 w-5" aria-hidden="true" />} label="Phone">
                <a
                  href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}
                  className="font-semibold text-ink underline-offset-4 hover:text-green hover:underline"
                >
                  {site.contact.phone}
                </a>
              </DetailCard>
              <DetailCard icon={<MessageCircle className="h-5 w-5" aria-hidden="true" />} label="WhatsApp">
                <a
                  href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-ink underline-offset-4 hover:text-green hover:underline"
                >
                  {site.contact.whatsapp}
                </a>
              </DetailCard>
            </div>
          </div>
        </div>
      </div>

      <Toast toast={toast} onClose={closeToast} />
    </section>
  );
}

function CopyButton({ copied, onClick, label }: { copied: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={copied ? "Copied" : label}
      className="grid h-10 w-10 shrink-0 place-items-center rounded-[2px] border border-ink/20 text-ink transition-colors hover:bg-green hover:text-white"
    >
      {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}

function DetailCard({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-ink/10 bg-white p-5 shadow-[0_0_30px_rgba(0,0,0,0.05)]">
      <div className="flex items-start gap-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center bg-green text-white">
          {icon}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{label}</p>
          <div className="mt-1 text-sm text-ink">{children}</div>
        </div>
      </div>
    </div>
  );
}
