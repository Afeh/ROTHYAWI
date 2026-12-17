"use client";

import { forwardRef } from "react";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "forest" | "purple" | "outline-light" | "outline-dark" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold tracking-wide transition-[transform,background-color,color,box-shadow,border-color] duration-300 ease-[var(--ease-brand)] active:scale-[0.97] disabled:opacity-60 disabled:pointer-events-none select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-gold text-ink shadow-[0_10px_30px_-10px_rgba(232,185,35,0.75)] hover:bg-[#f2c63f] hover:shadow-[0_14px_36px_-10px_rgba(232,185,35,0.9)]",
  forest: "bg-forest text-cream hover:bg-[#184d25] shadow-[0_10px_28px_-12px_rgba(30,94,46,0.7)]",
  purple: "bg-purple text-cream hover:bg-[#59227a] shadow-[0_10px_28px_-12px_rgba(107,42,140,0.7)]",
  "outline-light":
    "border border-cream/50 text-cream hover:bg-cream/10 hover:border-cream backdrop-blur-sm",
  "outline-dark":
    "border border-forest/40 text-forest hover:bg-forest hover:text-cream",
  ghost: "text-forest hover:bg-forest/10",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-[0.95rem]",
  lg: "px-8 py-4 text-base",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & { href?: undefined };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & { href: string };

type Props = ButtonAsButton | ButtonAsLink;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, Props>(function Button(
  { variant = "primary", size = "md", className, children, ...rest },
  ref
) {
  const classes = cn(base, variants[variant], sizes[size], className);
  if (rest.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }
  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} className={classes} {...buttonProps}>
      {children}
    </button>
  );
});
