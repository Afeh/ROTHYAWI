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
import { fireConfetti, submitToApi } from "@/lib/forms";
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
      // If the select has no matching option, keep the value readable.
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
      fireConfetti();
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
    <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-paper py-20 text-ink sm:py-24">
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #A9BCA0, transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-forest"
          >
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            We&apos;d love to hear from you
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
            className="fluid-h2 font-medium"
          >
            {site.contactSection.heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-4 text-base text-ink/70 sm:text-lg"
          >
            {site.contactSection.intro}
          </motion.p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* Form card */}
          <div className="rounded-[2rem] border border-ink/10 bg-white p-6 shadow-[0_40px_80px_-55px_rgba(22,33,15,0.6)] sm:p-9">
            <AnimatePresence mode="wait" initial={false}>
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="flex flex-col items-center py-8 text-center"
                  role="status"
                >
                  <SuccessCheck className="h-20 w-20" />
                  <h3 className="mt-5 font-display text-2xl text-ink sm:text-3xl">{site.forms.successTitle}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink/70">{site.forms.successContact}</p>
                  <button
                    type="button"
                    onClick={() => setSuccess(false)}
                    className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-forest/30 px-5 py-2.5 text-sm font-semibold text-forest transition hover:bg-forest hover:text-cream"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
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
                    <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 sm:col-span-2">
                      {errors.root.message}
                    </p>
                  )}

                  <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-[0.95rem] font-semibold text-white transition hover:bg-deep active:scale-[0.97] disabled:opacity-60"
                    >
                      {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
                      {isSubmitting ? "Sending…" : site.contactSection.button}
                    </button>
                    <p className="text-xs text-ink/55">{site.forms.privacy}</p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Details */}
          <div className="flex flex-col gap-4">
            {/* Email with copy */}
            <div className="rounded-[1.5rem] border border-ink/10 bg-white p-5 shadow-[0_24px_50px_-45px_rgba(22,33,15,0.6)] sm:p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-forest/10 text-forest">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/55">Email</p>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="mt-0.5 block break-all font-medium text-ink underline-offset-4 hover:text-forest hover:underline"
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
            </div>

            {/* Instagram */}
            <div className="rounded-[1.5rem] border border-ink/10 bg-white p-5 shadow-[0_24px_50px_-45px_rgba(22,33,15,0.6)] sm:p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-forest/10 text-forest">
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/55">Instagram</p>
                  <a
                    href={site.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block font-medium text-ink underline-offset-4 hover:text-forest hover:underline"
                  >
                    {site.contact.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            {/* Facebook */}
            <DetailCard
              icon={<Facebook className="h-5 w-5" aria-hidden="true" />}
              label="Facebook"
            >
              <a
                href={site.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline-offset-4 hover:text-forest hover:underline"
              >
                ROTHYAWI on Facebook
              </a>
            </DetailCard>

            {/* Address */}
            <DetailCard icon={<MapPin className="h-5 w-5" aria-hidden="true" />} label="Address">
              <p className="font-medium leading-relaxed text-ink">{site.contact.address}</p>
            </DetailCard>

            <div className="grid gap-4 xs:grid-cols-2">
              <DetailCard icon={<Phone className="h-5 w-5" aria-hidden="true" />} label="Phone">
                <a
                  href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}
                  className="font-medium text-ink underline-offset-4 hover:text-forest hover:underline"
                >
                  {site.contact.phone}
                </a>
              </DetailCard>
              <DetailCard icon={<MessageCircle className="h-5 w-5" aria-hidden="true" />} label="WhatsApp">
                <a
                  href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline-offset-4 hover:text-forest hover:underline"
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
      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/15 text-ink/70 transition hover:border-forest hover:bg-forest hover:text-cream"
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="check"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <Check className="h-4 w-4" aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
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
    <div className="rounded-[1.5rem] border border-ink/10 bg-white p-5 shadow-[0_24px_50px_-45px_rgba(22,33,15,0.6)]">
      <div className="flex items-start gap-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-forest/10 text-forest">
          {icon}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/55">{label}</p>
          <div className="mt-1 text-sm text-ink/80">{children}</div>
        </div>
      </div>
    </div>
  );
}
