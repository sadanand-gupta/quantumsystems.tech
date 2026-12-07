import { NextResponse } from "next/server";
import { business } from "@/data/business";

/**
 * Enquiry delivery. Configure ONE of these in Vercel env vars:
 *  - WEB3FORMS_ACCESS_KEY: emails the enquiry to the address registered with Web3Forms
 *  - ENQUIRY_WEBHOOK_URL: POSTs JSON to any webhook (Apps Script, Zapier, Make, n8n…)
 * With neither set, the form reports failure honestly and offers WhatsApp instead.
 */

const MOBILE = /^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "");

// Very small in-memory rate limit (per server instance).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success to bots, deliver nothing.
  if (clean(body.company_website, 200)) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many enquiries. Please try again later." }, { status: 429 });

  const enquiry = {
    name: clean(body.name, 80),
    phone: clean(body.phone, 20),
    service: clean(body.service, 120),
    branch: clean(body.branch, 60),
    device: clean(body.device, 120),
    problem: clean(body.problem, 1500),
  };
  if (enquiry.name.length < 2 || !MOBILE.test(enquiry.phone) || !enquiry.service || !enquiry.branch || enquiry.problem.length < 5) {
    return NextResponse.json({ ok: false, error: "Please fill in your name, a valid 10-digit mobile number, the service, branch and problem." }, { status: 422 });
  }

  const subject = `Website enquiry: ${enquiry.service} (${enquiry.branch})`;
  try {
    if (process.env.WEB3FORMS_ACCESS_KEY) {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: process.env.WEB3FORMS_ACCESS_KEY, subject, from_name: `${business.name} website`, ...enquiry }),
      });
      const j = (await r.json().catch(() => ({}))) as { success?: boolean };
      if (!r.ok || !j.success) throw new Error("web3forms rejected");
      return NextResponse.json({ ok: true });
    }
    if (process.env.ENQUIRY_WEBHOOK_URL) {
      const r = await fetch(process.env.ENQUIRY_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, receivedAt: new Date().toISOString(), ...enquiry }),
      });
      if (!r.ok) throw new Error(`webhook ${r.status}`);
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ ok: false, error: "Online enquiries aren't switched on yet." }, { status: 503 });
  } catch (err) {
    console.error("enquiry delivery failed", err);
    return NextResponse.json({ ok: false, error: "We couldn't deliver your enquiry right now." }, { status: 502 });
  }
}
