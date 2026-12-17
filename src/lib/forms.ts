export type SubmitResult = { ok: true } | { ok: false; error: string };

export async function submitToApi(payload: unknown): Promise<SubmitResult> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) {
      return {
        ok: false,
        error:
          data.error ||
          "Something went wrong. Please try again, or email us directly at rothyawi@gmail.com.",
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Network error. Please check your connection and try again, or email us directly.",
    };
  }
}

export async function fireConfetti() {
  try {
    const mod = await import("canvas-confetti");
    const confetti = mod.default;
    const colors = ["#1F5A36", "#A9BCA0", "#B8963E", "#FFFFFF"];
    const common = {
      colors,
      ticks: 160,
      gravity: 0.85,
      decay: 0.92,
      startVelocity: 24,
      scalar: 0.85,
      disableForReducedMotion: true,
    };
    confetti({
      ...common,
      particleCount: 45,
      spread: 70,
      origin: { y: 0.68 },
    });
    window.setTimeout(() => {
      confetti({
        ...common,
        particleCount: 22,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.75 },
      });
      confetti({
        ...common,
        particleCount: 22,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.75 },
      });
    }, 220);
  } catch {
    /* confetti is optional */
  }
}

/** Copies text and calls onDone after the given time (for icon morphs). */
export async function copyWithFeedback(
  text: string,
  copy: (t: string) => Promise<boolean>,
  onDone: () => void
) {
  const ok = await copy(text);
  if (ok) {
    onDone();
    return true;
  }
  return false;
}
