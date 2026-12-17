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
    const colors = ["#E8B923", "#1E5E2E", "#6B2A8C", "#F0FFD6", "#E8679C"];
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.68 },
      colors,
      disableForReducedMotion: true,
    });
    window.setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 60,
        origin: { x: 0.15, y: 0.75 },
        colors,
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 60,
        origin: { x: 0.85, y: 0.75 },
        colors,
        disableForReducedMotion: true,
      });
    }, 180);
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
