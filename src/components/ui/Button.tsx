"use client";

import { forwardRef } from "react";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "gold" | "green" | "outline-green" | "outline-light" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-[2px] font-sans font-semibold tracking-wide transition-colors duration-300 disabled:opacity-60 disabled:pointer-events-none select-none";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-green-dark hover:bg-green-dark hover:text-white",
  green: "bg-green text-white hover:bg-green-dark",
  "outline-green": "border border-green text-green hover:bg-green hover:text-white",
  "outline-light": "border border-ink/40 text-ink hover:border-green-dark hover:bg-green-dark hover:text-white",
  ghost: "text-green hover:bg-green/10",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-[0.95rem]",
  lg: "px-7 py-3.5 text-base",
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
  { variant = "gold", size = "md", className, children, ...rest },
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
