import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Styled marker for unknown content that the client still needs to supply. */
export function Placeholder({
  children,
  className,
  tone = "light",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={cn(
        "inline-block rounded-[2px] border border-dashed px-2 py-0.5 align-baseline text-[0.9em] font-medium",
        tone === "light"
          ? "border-muted/70 bg-muted/10 text-muted"
          : "border-white/50 bg-white/10 text-white/80",
        className
      )}
    >
      {children}
    </span>
  );
}

/** Renders a raw "[PLACEHOLDER: ...]" string through the styled Placeholder pill. */
export function PlaceholderText({
  text,
  tone = "light",
  className,
}: {
  text: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const match = /^\[PLACEHOLDER:\s*(.*)\]$/.exec(text.trim());
  if (!match) return <>{text}</>;
  return (
    <Placeholder tone={tone} className={className}>
      [PLACEHOLDER: {match[1]}]
    </Placeholder>
  );
}

/** Neutral grey frame for a photo slot that has no real photograph yet. */
export function PhotoPlaceholder({
  label = "[PLACEHOLDER: photo]",
  className,
  tone = "light",
  iconClassName,
  showLabel = true,
  position = "center",
}: {
  label?: string;
  className?: string;
  tone?: "light" | "dark";
  iconClassName?: string;
  showLabel?: boolean;
  position?: "center" | "bottom";
}) {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center gap-2 border border-dashed p-3 text-center",
        position === "bottom" ? "justify-end pb-4" : "justify-center",
        tone === "light"
          ? "border-muted/50 bg-muted/10 text-muted"
          : "border-white/30 bg-white/5 text-white/70",
        className
      )}
      role="img"
      aria-label={label}
    >
      <ImageIcon className={cn("h-8 w-8", iconClassName)} aria-hidden="true" />
      {showLabel && (
        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.14em]">
          {label}
        </span>
      )}
    </div>
  );
}
