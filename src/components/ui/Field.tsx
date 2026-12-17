"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const inputBase =
  "w-full rounded-xl border bg-white/90 px-4 py-3 font-sans text-[0.95rem] text-ink placeholder:text-ink/45 transition-colors duration-200 focus:outline-none focus-visible:outline-none focus:border-forest focus:ring-2 focus:ring-forest/25 disabled:opacity-60";

const tones = {
  light: "border-ink/15",
  dark: "border-cream/25 bg-cream/10 text-cream placeholder:text-cream/50 focus:border-gold focus:ring-gold/30",
};

export const Input = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean; tone?: "light" | "dark" }>(
  function Input({ className, invalid, tone = "light", ...rest }, ref) {
    return (
      <input
        ref={ref}
        className={cn(inputBase, tones[tone], invalid && "border-red-600 ring-2 ring-red-500/20", className)}
        aria-invalid={invalid || undefined}
        {...rest}
      />
    );
  }
);

export const Textarea = forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean; tone?: "light" | "dark" }>(
  function Textarea({ className, invalid, tone = "light", ...rest }, ref) {
    return (
      <textarea
        ref={ref}
        className={cn(inputBase, "min-h-[130px] resize-y", tones[tone], invalid && "border-red-600 ring-2 ring-red-500/20", className)}
        aria-invalid={invalid || undefined}
        {...rest}
      />
    );
  }
);

export const Select = forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean; tone?: "light" | "dark" }>(
  function Select({ className, invalid, tone = "light", children, ...rest }, ref) {
    return (
      <select
        ref={ref}
        className={cn(inputBase, "appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10", tones[tone], invalid && "border-red-600 ring-2 ring-red-500/20", className)}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2316210f' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
        }}
        aria-invalid={invalid || undefined}
        {...rest}
      >
        {children}
      </select>
    );
  }
);

export function Field({
  label,
  htmlFor,
  error,
  hint,
  tone = "light",
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  tone?: "light" | "dark";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", error && "animate-shake", className)}>
      <label
        htmlFor={htmlFor}
        className={cn(
          "text-sm font-medium",
          tone === "light" ? "text-ink/85" : "text-cream/90"
        )}
      >
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={`${htmlFor}-hint`} className={cn("text-xs", tone === "light" ? "text-ink/60" : "text-cream/60")}>
          {hint}
        </p>
      )}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className={cn("text-xs font-medium", tone === "light" ? "text-red-700" : "text-[#ffb4a8]")}>
          {error}
        </p>
      )}
    </div>
  );
}
