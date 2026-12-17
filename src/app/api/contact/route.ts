import { NextResponse } from "next/server";
import { submissionSchema, type Submission } from "@/lib/validation";
import { site } from "@/content/site";

export const runtime = "nodejs";

// ── Simple in-memory rate limiter (per IP, 5 submissions / 10 min) ──────────
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, { count: number; reset: number }>();

function rateLimited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  if (hits.size > 5000) {
    // Prevent unbounded growth on long-running servers.
    for (const [key, value] of hits) {
      if (value.reset < now) hits.delete(key);
    }
  }
  return entry.count > MAX_PER_WINDOW;
}

function getIp(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

function buildEmail(data: Submission) {
  if (data.type === "contact") {
    return {
      subject: `[Website] ${data.subject}`,
      lines: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Subject: ${data.subject}`,
        "",
        data.message,
      ],
    };
  }
  if (data.type === "volunteer") {
    return {
      subject: `[Website] Volunteer enquiry — ${data.interest}`,
      lines: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        `Area of interest: ${data.interest}`,
        "",
        data.message,
      ],
    };
  }
  return {
    subject: `[Website] Partnership enquiry — ${data.organisation}`,
    lines: [
      `Organisation: ${data.organisation}`,
      `Contact person: ${data.contactPerson}`,
      `Email: ${data.email}`,
      "",
      data.message,
    ],
  };
}

export async function POST(req: Request) {
  try {
    const ip = getIp(req);
    if (rateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages sent. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const parsed = submissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check the form fields and try again." },
        { status: 400 }
      );
    }
    const data = parsed.data;

    // Honeypot filled → almost certainly a bot. Pretend success, send nothing.
    if (data.company && data.company.length > 0) {
      return NextResponse.json({ ok: true });
    }

    const { subject, lines } = buildEmail(data);
    const text = lines.join("\n");
    const to = process.env.CONTACT_TO_EMAIL || site.contact.email;

    const hasResend = !!process.env.RESEND_API_KEY;
    const hasFormspree = !!process.env.FORMSPREE_FORM_ID;
    const provider =
      (process.env.CONTACT_PROVIDER || "").toLowerCase() ||
      (hasResend ? "resend" : hasFormspree ? "formspree" : "");

    // Optional development-only stub: log instead of sending.
    if (!provider && process.env.CONTACT_DEMO_LOG === "1" && process.env.NODE_ENV !== "production") {
      console.info("[contact:demo]", { subject, text });
      return NextResponse.json({ ok: true });
    }

    if (provider === "resend" && hasResend) {
      const from = process.env.CONTACT_FROM_EMAIL;
      if (!from) {
        console.error("[contact] CONTACT_FROM_EMAIL is not set.");
        return NextResponse.json(
          { error: "The contact form is not fully configured. Please email us directly at " + site.contact.email + "." },
          { status: 503 }
        );
      }
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: data.email,
          subject,
          text,
        }),
      });
      if (!res.ok) {
        const detail = await res.text().catch(() => "");
        console.error("[contact] Resend error", res.status, detail.slice(0, 300));
        return NextResponse.json(
          { error: "We could not send your message right now. Please try again, or email us directly at " + site.contact.email + "." },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true });
    }

    if (provider === "formspree" && hasFormspree) {
      const res = await fetch(`https://formspree.io/f/${process.env.FORMSPREE_FORM_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _replyto: data.email, _subject: subject, message: text }),
      });
      if (!res.ok) {
        console.error("[contact] Formspree error", res.status);
        return NextResponse.json(
          { error: "We could not send your message right now. Please try again, or email us directly at " + site.contact.email + "." },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true });
    }

    // No provider configured yet — tell the visitor clearly instead of pretending.
    return NextResponse.json(
      {
        error:
          "The contact form is not connected yet. Please email us directly at " + site.contact.email + ".",
      },
      { status: 503 }
    );
  } catch (err) {
    console.error("[contact] Unexpected error", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again, or email us directly at " + site.contact.email + "." },
      { status: 500 }
    );
  }
}
