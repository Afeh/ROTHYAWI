"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Copy, Heart, HandHeart, Handshake, Loader2, Send } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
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
import { submitToApi } from "@/lib/forms";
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
    <section id="get-involved" className="scroll-mt-24 bg-cream text-ink">
      <div className="container-x section-pad">
        <div className="mb-9 max-w-2xl">
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-green">
            <span className="h-0.5 w-8 bg-gold" aria-hidden="true" />
            Join the movement
          </p>
          <h2 className="fluid-h2 mt-4 font-display text-green-dark">{site.getInvolved.heading}</h2>
          <p className="mt-4 text-base leading-[1.7] text-ink/75 sm:text-lg">{site.getInvolved.intro}</p>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Ways to get involved"
          className="no-scrollbar mb-8 inline-flex max-w-full overflow-x-auto border border-ink/15 bg-white"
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
                className={`shrink-0 border-r border-ink/15 px-4 py-2.5 text-sm font-semibold transition-colors duration-300 last:border-r-0 sm:px-6 ${
                  active ? "bg-green text-white" : "text-ink hover:bg-cream"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div id={`gi-panel-${tab}`} role="tabpanel" aria-labelledby={`gi-tab-${tab}`} className="relative">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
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
      <div className="grid overflow-hidden border border-ink/10 bg-white shadow-[0_0_30px_rgba(0,0,0,0.05)] lg:grid-cols-[1.1fr_0.9fr]">
        {/* Form side */}
        <div className="p-6 xs:p-8 sm:p-10">
          <h3 className="font-display text-[clamp(1.6rem,3vw,2.35rem)] font-bold leading-tight text-green-dark">
            {donate.copy}
          </h3>

          {/* Frequency joined button group */}
          <div className="mt-7">
            <p className="mb-2 text-sm font-semibold text-ink">Frequency</p>
            <div className="inline-flex border border-ink/20" role="group" aria-label="Donation frequency">
              {donate.frequencies.map((f, i) => {
                const active = frequency === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFrequency(f.id)}
                    className={`px-5 py-2 text-sm font-semibold transition-colors duration-200 ${
                      i > 0 ? "border-l border-ink/20" : ""
                    } ${active ? "bg-green text-white" : "bg-white text-ink hover:bg-cream"}`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Amount joined button group */}
          <div className={`mt-6 ${chipError ? "animate-shake" : ""}`}>
            <p id="amount-label" className="mb-2 text-sm font-semibold text-ink">
              Amount
            </p>
            <div className="flex w-full max-w-md border border-ink/20" role="group" aria-labelledby="amount-label">
              {donate.amounts.map((a, i) => {
                const active = selectedLabel === a.label;
                return (
                  <button
                    key={a.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedLabel(a.label)}
                    className={`flex-1 px-2 py-2.5 text-xs font-semibold transition-colors duration-200 sm:px-4 sm:text-sm ${
                      i > 0 ? "border-l border-ink/20" : ""
                    } ${active ? "bg-green text-white" : "bg-white text-ink hover:bg-cream"}`}
                  >
                    {a.label}
                  </button>
                );
              })}
            </div>

            {isCustom && (
              <div className="mt-3 flex max-w-xs items-center border border-ink/20 bg-white px-4 focus-within:border-green focus-within:ring-2 focus-within:ring-green/20">
                <span className="font-semibold text-muted" aria-hidden="true">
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
                  className="w-full bg-transparent py-2.5 font-sans text-[0.95rem] text-ink outline-none placeholder:text-muted"
                />
              </div>
            )}
            {chipError && (
              <p role="alert" className="mt-2 text-xs font-semibold text-ink underline decoration-gold decoration-2 underline-offset-2">
                Please choose an amount, or enter a custom amount.
              </p>
            )}
          </div>

          <div className="mt-7">
            <Button variant="gold" size="lg" onClick={handleContinue} className="w-full sm:w-auto">
              <Heart className="h-4 w-4" aria-hidden="true" />
              {donate.button}
            </Button>
          </div>

          <p className="mt-4 text-xs text-muted">
            {frequencyLabel} donation · {valid ? summaryAmount : "amount not set"}
          </p>
          <p className="mt-2 text-xs text-muted">{site.forms.privacy}</p>
        </div>

        {/* Brand side — flat green */}
        <div className="flex flex-col justify-between gap-8 bg-green p-8 text-white sm:p-10">
          <span className="grid h-24 w-24 place-items-center self-start bg-white p-2">
            <Image src={site.logoWebp} alt={site.logoAlt} width={88} height={104} className="h-20 w-auto object-contain" />
          </span>
          <div>
            <p className="font-display text-2xl font-bold leading-snug sm:text-3xl">{site.tagline}</p>
            <p className="mt-3 text-sm text-white/80">{site.fullName}</p>
          </div>
        </div>
      </div>

      {/* Bank details modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} labelledBy="donate-modal-title">
        <div className="p-6 sm:p-8">
          <h3 id="donate-modal-title" className="pr-12 font-display text-2xl font-bold text-green-dark sm:text-3xl">
            {donate.modalTitle}
          </h3>
          <p className="mt-1 text-sm text-muted">
            {frequencyLabel} · <span className="font-semibold text-green">{valid ? summaryAmount : "—"}</span>
          </p>

          <dl className="mt-6 divide-y divide-ink/10 border border-ink/15 bg-white">
            {[
              { label: "Bank name", value: donate.bank.bankName },
              { label: "Account name", value: donate.bank.accountName },
              { label: "Account number", value: donate.bank.accountNumber },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-3 px-4 py-3">
                <dt className="text-sm text-muted">{row.label}</dt>
                <dd className="text-right text-sm font-semibold text-ink">
                  <PlaceholderText text={row.value} />
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-4 text-xs leading-relaxed text-muted">
            <PlaceholderText text={donate.modalNote} />
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button onClick={copyDetails} variant="green" className="flex-1">
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              {copied ? "Copied!" : "Copy account details"}
            </Button>
            <Button variant="outline-green" onClick={() => setModalOpen(false)}>
              Close
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted">{site.forms.privacy}</p>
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
      onToast("success", site.forms.successTitle, site.forms.successVolunteer);
      reset();
    } else {
      setError("root", { message: res.error });
      onToast("error", site.forms.errorTitle, res.error);
    }
  };

  return (
    <div className="max-w-2xl border border-ink/10 bg-white p-6 shadow-[0_0_30px_rgba(0,0,0,0.05)] sm:p-9">
      {success ? (
        <SuccessState message={site.forms.successVolunteer} onReset={() => setSuccess(false)} resetLabel="Send another response" />
      ) : (
        <>
          <div className="mb-6 flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center bg-green text-white">
              <HandHeart className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-2xl font-bold text-green-dark sm:text-3xl">Volunteer with us</h3>
              <p className="mt-1 text-sm text-muted">{cfg.copy}</p>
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
                {isSubmitting ? "Sending…" : cfg.button}
              </button>
              <p className="text-xs text-muted">{site.forms.privacy}</p>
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
      onToast("success", site.forms.successTitle, site.forms.successPartner);
      reset();
    } else {
      setError("root", { message: res.error });
      onToast("error", site.forms.errorTitle, res.error);
    }
  };

  return (
    <div className="max-w-2xl border border-ink/10 bg-white p-6 shadow-[0_0_30px_rgba(0,0,0,0.05)] sm:p-9">
      {success ? (
        <SuccessState message={site.forms.successPartner} onReset={() => setSuccess(false)} resetLabel="Send another enquiry" />
      ) : (
        <>
          <div className="mb-6 flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center bg-green text-white">
              <Handshake className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-2xl font-bold text-green-dark sm:text-3xl">Partner or sponsor</h3>
              <p className="mt-1 text-sm text-muted">{cfg.copy}</p>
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
                {isSubmitting ? "Sending…" : cfg.button}
              </button>
              <p className="text-xs text-muted">{site.forms.privacy}</p>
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
    <div className="flex flex-col items-center py-6 text-center" role="status">
      <SuccessCheck className="h-20 w-20" />
      <h3 className="mt-5 font-display text-2xl font-bold text-green-dark sm:text-3xl">{site.forms.successTitle}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{message}</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex items-center gap-1.5 rounded-[2px] border border-green px-5 py-2.5 text-sm font-semibold text-green transition-colors hover:bg-green hover:text-white"
      >
        {resetLabel}
      </button>
    </div>
  );
}
