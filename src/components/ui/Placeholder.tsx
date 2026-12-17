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
        "inline-block rounded-md border border-dashed px-2 py-0.5 align-baseline text-[0.9em] font-medium",
        tone === "light"
          ? "border-gold/70 bg-gold-soft/60 text-[#5a4510]"
          : "border-gold/60 bg-gold/15 text-gold",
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
