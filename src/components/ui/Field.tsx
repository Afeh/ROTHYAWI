"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const inputBase =
  "w-full rounded-[2px] border bg-white px-4 py-3 font-sans text-[0.95rem] text-ink placeholder:text-muted transition-colors duration-200 focus:outline-none focus-visible:outline-none focus:border-green focus:ring-2 focus:ring-green/20 disabled:opacity-60";

const tones = {
  light: "border-ink/25",
  dark: "border-white/30 bg-white/5 text-white placeholder:text-white/50 focus:border-gold focus:ring-gold/30",
};

export const Input = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean; tone?: "light" | "dark" }
>(function Input({ className, invalid, tone = "light", ...rest }, ref) {
  return (
    <input
      ref={ref}
      className={cn(inputBase, tones[tone], invalid && "border-ink ring-2 ring-ink/15", className)}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
});

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean; tone?: "light" | "dark" }
>(function Textarea({ className, invalid, tone = "light", ...rest }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn(
        inputBase,
        "min-h-[130px] resize-y",
        tones[tone],
        invalid && "border-ink ring-2 ring-ink/15",
        className
      )}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
});

export const Select = forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean; tone?: "light" | "dark" }
>(function Select({ className, invalid, tone = "light", children, ...rest }, ref) {
  return (
    <select
      ref={ref}
      className={cn(
        inputBase,
        "appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10",
        tones[tone],
        invalid && "border-ink ring-2 ring-ink/15",
        className
      )}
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
});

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
        className={cn("text-sm font-semibold", tone === "light" ? "text-ink" : "text-white")}
      >
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={`${htmlFor}-hint`} className={cn("text-xs", tone === "light" ? "text-muted" : "text-white/70")}>
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className={cn(
            "text-xs font-semibold underline decoration-2 underline-offset-2",
            tone === "light" ? "text-ink decoration-gold" : "text-white decoration-gold"
          )}
        >
          {error}
        </p>
      )}
    </div>
  );
}
