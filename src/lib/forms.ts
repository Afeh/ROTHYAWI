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
