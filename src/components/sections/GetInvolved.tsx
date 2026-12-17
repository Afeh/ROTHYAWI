"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Copy, Heart, HandHeart, Handshake, Loader2, Send } from "lucide-react";
import Image from "next/image";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Modal } from "@/components/ui/Modal";
import { Field, Input, Select, Textarea } from "@/components/ui/Field";
import { PlaceholderText } from "@/components/ui/Placeholder";
import { SuccessCheck } from "@/components/ui/SuccessCheck";
import { Toast, type ToastState } from "@/components/ui/Toast";
import {
  partnerSchema,
  volunteerSchema,
  type PartnerValues,
  type VolunteerValues,
} from "@/lib/validation";
import { fireConfetti, submitToApi } from "@/lib/forms";
import { on } from "@/lib/bus";
import { EASE } from "@/lib/animations";
import { copyText } from "@/lib/utils";

type TabId = "donate" | "volunteer" | "partner";
const TABS = site.getInvolved.tabs;

export function GetInvolved() {
  const [tab, setTab] = useState<TabId>("donate");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [toast, setToast] = useState<ToastState>({ open: false, tone: "success", title: "", message: "" });

  const closeToast = useCallback(() => setToast((t) => ({ ...t, open: false })), []);
  const showToast = useCallback((tone: ToastState["tone"], title: string, message: string) => {
    setToast({ open: true, tone, title, message });
  }, []);

  // Jump to a tab from other sections (Donate / Volunteer CTAs).
  useEffect(() => {
    return on("rothyawi:tab", ({ id }) => setTab(id));
  }, []);

  const selectTab = (id: TabId, focus = false) => {
    setTab(id);
    if (focus) {
      const idx = TABS.findIndex((t) => t.id === id);
      tabRefs.current[idx]?.focus();
    }
  };

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % TABS.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TABS.length - 1;
    else return;
    e.preventDefault();
    selectTab(TABS[next].id as TabId, true);
  };

  return (
    <section
      id="get-involved"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-paper via-[#f2f5e9] to-paper py-20 text-ink sm:py-24"
    >
      <div
        className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #E8B923, transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="mx-auto mb-9 max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-forest"
          >
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            Join the movement
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
            className="fluid-h2 font-medium"
          >
            {site.getInvolved.heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-4 text-base text-ink/70 sm:text-lg"
          >
            {site.getInvolved.intro}
          </motion.p>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Ways to get involved"
            className="no-scrollbar relative flex max-w-full gap-1 overflow-x-auto rounded-full border border-ink/10 bg-white/80 p-1.5 shadow-[0_16px_40px_-30px_rgba(22,33,15,0.5)] backdrop-blur"
          >
            {TABS.map((t, i) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`gi-tab-${t.id}`}
                  aria-selected={active}
                  aria-controls={`gi-panel-${t.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => selectTab(t.id as TabId)}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                  className={`relative shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-300 sm:px-6 ${
                    active ? "text-cream" : "text-ink/70 hover:text-forest"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gi-tab-indicator"
                      className="absolute inset-0 rounded-full bg-forest shadow-[0_8px_20px_-10px_rgba(30,94,46,0.8)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`gi-panel-${tab}`}
          role="tabpanel"
          aria-labelledby={`gi-tab-${tab}`}
          className="relative"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              {tab === "donate" && <DonatePanel onToast={showToast} />}
              {tab === "volunteer" && <VolunteerForm onToast={showToast} />}
              {tab === "partner" && <PartnerForm onToast={showToast} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <Toast toast={toast} onClose={closeToast} />
    </section>
  );
}

/* ── Donate ─────────────────────────────────────────────────────────────── */

type AmountOption = (typeof site.getInvolved.donate.amounts)[number];
type Frequency = (typeof site.getInvolved.donate.frequencies)[number]["id"];

function DonatePanel({ onToast }: { onToast: (tone: ToastState["tone"], title: string, message: string) => void }) {
  const donate = site.getInvolved.donate;
  const [selectedLabel, setSelectedLabel] = useState<string>(donate.amounts[1].label);
  const [customValue, setCustomValue] = useState("");
  const [frequency, setFrequency] = useState<Frequency>("one-time");
  const [chipError, setChipError] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const selected: AmountOption | undefined = donate.amounts.find((a) => a.label === selectedLabel);
  const isCustom = selected?.value === null;
  const amountNumber = isCustom ? Number(customValue) : selected?.value ?? 0;
  const valid = Number.isFinite(amountNumber) && amountNumber > 0;

  const summaryAmount = formatAmount(amountNumber);
  const frequencyLabel = donate.frequencies.find((f) => f.id === frequency)?.label ?? "";

  const detailsText = [
    `${donate.bank.bankName}`,
    `${donate.bank.accountName}`,
    `${donate.bank.accountNumber}`,
  ].join("\n");

  const handleContinue = () => {
    if (!valid) {
      setChipError(true);
      window.setTimeout(() => setChipError(false), 500);
      return;
    }
    if (donate.provider !== "bank" && donate.paymentLink) {
      // Paystack / Flutterwave can be used later by setting provider + paymentLink in site.ts.
      window.open(donate.paymentLink, "_blank", "noopener,noreferrer");
      return;
    }
    setModalOpen(true);
  };

  const copyDetails = async () => {
    const ok = await copyText(detailsText);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
      onToast("success", "Copied", "Account details copied to your clipboard.");
    } else {
      onToast("error", "Could not copy", "Please select the details and copy them manually.");
    }
  };

  return (
    <>
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-[0_40px_80px_-55px_rgba(22,33,15,0.6)] lg:grid-cols-[1.1fr_0.9fr]">
        {/* Form side */}
        <div className="p-6 xs:p-8 sm:p-10">
          <h3 className="font-display text-[clamp(1.7rem,3.2vw,2.5rem)] leading-tight text-ink">{donate.copy}</h3>

          {/* Frequency toggle */}
          <div className="mt-7">
            <p className="mb-2 text-sm font-medium text-ink/70">Frequency</p>
            <div className="inline-flex rounded-full border border-ink/10 bg-paper p-1" role="group" aria-label="Donation frequency">
              {donate.frequencies.map((f) => {
                const active = frequency === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFrequency(f.id)}
                    className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-300 ${
                      active ? "text-cream" : "text-ink/65 hover:text-forest"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="gi-freq-indicator"
                        className="absolute inset-0 rounded-full bg-forest"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Amount chips */}
          <div className={`mt-6 ${chipError ? "animate-shake" : ""}`}>
            <p id="amount-label" className="mb-2 text-sm font-medium text-ink/70">
              Amount
            </p>
            <div className="flex flex-wrap gap-2.5" role="group" aria-labelledby="amount-label">
              {donate.amounts.map((a) => {
                const active = selectedLabel === a.label;
                return (
                  <motion.button
                    key={a.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedLabel(a.label)}
                    whileTap={{ scale: 0.94 }}
                    animate={{ scale: active ? 1.05 : 1 }}
                    transition={{ type: "spring", stiffness: 480, damping: 22 }}
                    className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                      active
                        ? "border-gold bg-gold text-ink shadow-[0_10px_24px_-12px_rgba(232,185,35,0.9)]"
                        : "border-ink/15 bg-paper text-ink/80 hover:border-forest/50 hover:text-forest"
                    }`}
                  >
                    {a.label}
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence initial={false}>
              {isCustom && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 flex items-center gap-2 rounded-xl border border-ink/15 bg-paper px-4 py-1 focus-within:border-forest focus-within:ring-2 focus-within:ring-forest/25">
                    <span className="font-semibold text-ink/60" aria-hidden="true">
                      ₦
                    </span>
                    <label htmlFor="custom-amount" className="sr-only">
                      Custom amount in naira
                    </label>
                    <input
                      id="custom-amount"
                      type="number"
                      inputMode="numeric"
                      min={100}
                      step={100}
                      placeholder="Enter amount"
                      value={customValue}
                      onChange={(e) => setCustomValue(e.target.value)}
                      className="w-full bg-transparent py-2.5 font-sans text-[0.95rem] text-ink outline-none placeholder:text-ink/40"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            {chipError && (
              <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                Please choose an amount, or enter a custom amount.
              </p>
            )}
          </div>

          <MagneticButton className="mt-7 w-full sm:w-auto">
            <Button size="lg" onClick={handleContinue} className="w-full sm:w-auto">
              <Heart className="h-4 w-4" aria-hidden="true" />
              {donate.button}
            </Button>
          </MagneticButton>

          <p className="mt-4 text-xs text-ink/55">
            {frequencyLabel} donation · {valid ? summaryAmount : "amount not set"}
          </p>
          <p className="mt-2 text-xs text-ink/55">{site.forms.privacy}</p>
        </div>

        {/* Brand side */}
        <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden bg-gradient-to-br from-forest to-deep p-8 text-cream sm:p-10">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(232,185,35,0.4), transparent 65%)" }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: "repeating-linear-gradient(45deg, transparent 0 18px, #F0FFD6 18px 19px)",
            }}
            aria-hidden="true"
          />
          <Image src={site.logoWebp} alt={site.logoAlt} width={110} height={132} className="relative h-24 w-auto self-start sm:h-28" />
          <div className="relative mt-8">
            <p className="font-display text-2xl italic leading-snug sm:text-3xl">{site.tagline}</p>
            <p className="mt-3 text-sm text-cream/70">{site.fullName}</p>
          </div>
        </div>
      </div>

      {/* Bank details modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} labelledBy="donate-modal-title">
        <div className="p-6 pt-0 sm:p-8 sm:pt-0">
          <h3 id="donate-modal-title" className="pr-12 font-display text-2xl text-ink sm:text-3xl">
            {donate.modalTitle}
          </h3>
          <p className="mt-1 text-sm text-ink/70">
            {frequencyLabel} · <span className="font-semibold text-forest">{valid ? summaryAmount : "—"}</span>
          </p>

          <dl className="mt-6 divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-paper">
            {[
              { label: "Bank name", value: donate.bank.bankName },
              { label: "Account name", value: donate.bank.accountName },
              { label: "Account number", value: donate.bank.accountNumber },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-3 px-4 py-3">
                <dt className="text-sm text-ink/60">{row.label}</dt>
                <dd className="text-right text-sm font-semibold text-ink">
                  <PlaceholderText text={row.value} />
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-4 text-xs leading-relaxed text-ink/65">
            <PlaceholderText text={donate.modalNote} />
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button onClick={copyDetails} variant="forest" className="flex-1">
              <span className="relative grid h-4 w-4 place-items-center" aria-hidden="true">
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="check"
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="absolute"
                    >
                      <Check className="h-4 w-4" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="absolute"
                    >
                      <Copy className="h-4 w-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
              {copied ? "Copied!" : "Copy account details"}
            </Button>
            <Button variant="outline-dark" onClick={() => setModalOpen(false)}>
              Close
            </Button>
          </div>
          <p className="mt-4 text-xs text-ink/55">{site.forms.privacy}</p>
        </div>
      </Modal>
    </>
  );
}

function formatAmount(amountNumber: number) {
  if (!Number.isFinite(amountNumber) || amountNumber <= 0) return "—";
  return `₦${amountNumber.toLocaleString("en-NG")}`;
}

/* ── Volunteer form ─────────────────────────────────────────────────────── */

function VolunteerForm({ onToast }: { onToast: (tone: ToastState["tone"], title: string, message: string) => void }) {
  const cfg = site.getInvolved.volunteer;
  const [success, setSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<VolunteerValues>({
    resolver: zodResolver(volunteerSchema),
    defaultValues: { type: "volunteer", name: "", email: "", phone: "", interest: "", message: "", company: "" },
  });

  const onSubmit = async (values: VolunteerValues) => {
    const res = await submitToApi(values);
    if (res.ok) {
      setSuccess(true);
      fireConfetti();
      onToast("success", site.forms.successTitle, site.forms.successVolunteer);
      reset();
    } else {
      setError("root", { message: res.error });
      onToast("error", site.forms.errorTitle, res.error);
    }
  };

  return (
    <div className="mx-auto max-w-2xl rounded-[2rem] border border-ink/10 bg-white p-6 shadow-[0_40px_80px_-55px_rgba(22,33,15,0.6)] sm:p-9">
      {success ? (
        <SuccessState message={site.forms.successVolunteer} onReset={() => setSuccess(false)} resetLabel="Send another response" />
      ) : (
        <>
          <div className="mb-6 flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-forest/10 text-forest">
              <HandHeart className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-2xl text-ink sm:text-3xl">Volunteer with us</h3>
              <p className="mt-1 text-sm text-ink/70">{cfg.copy}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" htmlFor="vol-name" error={errors.name?.message}>
              <Input id="vol-name" autoComplete="name" placeholder="Your name" invalid={!!errors.name} aria-describedby={errors.name ? "vol-name-error" : undefined} {...register("name")} />
            </Field>
            <Field label="Email address" htmlFor="vol-email" error={errors.email?.message}>
              <Input id="vol-email" type="email" autoComplete="email" placeholder="you@example.com" invalid={!!errors.email} aria-describedby={errors.email ? "vol-email-error" : undefined} {...register("email")} />
            </Field>
            <Field label="Phone number" htmlFor="vol-phone" error={errors.phone?.message}>
              <Input id="vol-phone" type="tel" autoComplete="tel" placeholder="+234 …" invalid={!!errors.phone} aria-describedby={errors.phone ? "vol-phone-error" : undefined} {...register("phone")} />
            </Field>
            <Field label={cfg.interestLabel} htmlFor="vol-interest" error={errors.interest?.message}>
              <Select id="vol-interest" invalid={!!errors.interest} aria-describedby={errors.interest ? "vol-interest-error" : undefined} {...register("interest")}>
                <option value="">Select an area</option>
                {cfg.interests.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Message" htmlFor="vol-message" error={errors.message?.message} className="sm:col-span-2">
              <Textarea id="vol-message" placeholder="Tell us how you would like to help" invalid={!!errors.message} aria-describedby={errors.message ? "vol-message-error" : undefined} {...register("message")} />
            </Field>

            <Honeypot register={register("company")} id="vol-company" />

            {errors.root?.message && (
              <p role="alert" className="sm:col-span-2 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                {errors.root.message}
              </p>
            )}

            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-[0.95rem] font-semibold text-cream transition hover:bg-[#184d25] active:scale-[0.97] disabled:opacity-60"
              >
                {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
                {isSubmitting ? "Sending…" : cfg.button}
              </button>
              <p className="text-xs text-ink/55">{site.forms.privacy}</p>
            </div>
          </form>
        </>
      )}
    </div>
  );
}

/* ── Partner form ───────────────────────────────────────────────────────── */

function PartnerForm({ onToast }: { onToast: (tone: ToastState["tone"], title: string, message: string) => void }) {
  const cfg = site.getInvolved.partner;
  const [success, setSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PartnerValues>({
    resolver: zodResolver(partnerSchema),
    defaultValues: { type: "partner", organisation: "", contactPerson: "", email: "", message: "", company: "" },
  });

  const onSubmit = async (values: PartnerValues) => {
    const res = await submitToApi(values);
    if (res.ok) {
      setSuccess(true);
      fireConfetti();
      onToast("success", site.forms.successTitle, site.forms.successPartner);
      reset();
    } else {
      setError("root", { message: res.error });
      onToast("error", site.forms.errorTitle, res.error);
    }
  };

  return (
    <div className="mx-auto max-w-2xl rounded-[2rem] border border-ink/10 bg-white p-6 shadow-[0_40px_80px_-55px_rgba(22,33,15,0.6)] sm:p-9">
      {success ? (
        <SuccessState message={site.forms.successPartner} onReset={() => setSuccess(false)} resetLabel="Send another enquiry" />
      ) : (
        <>
          <div className="mb-6 flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-purple/10 text-purple-deep">
              <Handshake className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-2xl text-ink sm:text-3xl">Partner or sponsor</h3>
              <p className="mt-1 text-sm text-ink/70">{cfg.copy}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
            <Field label="Organisation" htmlFor="partner-org" error={errors.organisation?.message}>
              <Input id="partner-org" autoComplete="organization" placeholder="Organisation name" invalid={!!errors.organisation} aria-describedby={errors.organisation ? "partner-org-error" : undefined} {...register("organisation")} />
            </Field>
            <Field label="Contact person" htmlFor="partner-name" error={errors.contactPerson?.message}>
              <Input id="partner-name" autoComplete="name" placeholder="Your name" invalid={!!errors.contactPerson} aria-describedby={errors.contactPerson ? "partner-name-error" : undefined} {...register("contactPerson")} />
            </Field>
            <Field label="Email address" htmlFor="partner-email" error={errors.email?.message} className="sm:col-span-2">
              <Input id="partner-email" type="email" autoComplete="email" placeholder="you@organisation.org" invalid={!!errors.email} aria-describedby={errors.email ? "partner-email-error" : undefined} {...register("email")} />
            </Field>
            <Field label="Message" htmlFor="partner-message" error={errors.message?.message} className="sm:col-span-2">
              <Textarea id="partner-message" placeholder="How would you like to partner with us?" invalid={!!errors.message} aria-describedby={errors.message ? "partner-message-error" : undefined} {...register("message")} />
            </Field>

            <Honeypot register={register("company")} id="partner-company" />

            {errors.root?.message && (
              <p role="alert" className="sm:col-span-2 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                {errors.root.message}
              </p>
            )}

            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-purple px-7 py-3.5 text-[0.95rem] font-semibold text-cream transition hover:bg-[#59227a] active:scale-[0.97] disabled:opacity-60"
              >
                {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
                {isSubmitting ? "Sending…" : cfg.button}
              </button>
              <p className="text-xs text-ink/55">{site.forms.privacy}</p>
            </div>
          </form>
        </>
      )}
    </div>
  );
}

/* ── Shared bits ────────────────────────────────────────────────────────── */

function Honeypot({
  register,
  id,
}: {
  register: UseFormRegisterReturn;
  id: string;
}) {
  return (
    <div className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
      <label htmlFor={id}>Company (leave empty)</label>
      <input id={id} type="text" tabIndex={-1} autoComplete="off" {...register} />
    </div>
  );
}

function SuccessState({
  message,
  onReset,
  resetLabel,
}: {
  message: string;
  onReset: () => void;
  resetLabel: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="flex flex-col items-center py-6 text-center"
      role="status"
    >
      <SuccessCheck className="h-20 w-20" />
      <h3 className="mt-5 font-display text-2xl text-ink sm:text-3xl">{site.forms.successTitle}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink/70">{message}</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-forest/30 px-5 py-2.5 text-sm font-semibold text-forest transition hover:bg-forest hover:text-cream"
      >
        {resetLabel}
      </button>
    </motion.div>
  );
}
