import { NextResponse } from "next/server";
import { business } from "@/data/business";

/**
 * Website enquiry → email.
 *
 * Providers, first one configured wins (set in Vercel → Settings → Environment Variables):
 *  1. RESEND_API_KEY (recommended). Sends from your own domain via resend.com.
 *       ENQUIRY_TO    recipient(s), comma-separated   (default: business.email)
 *       ENQUIRY_FROM  sender on a Resend-verified domain (default: "Quantum Systems Website <website@quantumsystems.store>")
 *  2. WEB3FORMS_ACCESS_KEY. Emails the address registered with Web3Forms.
 *  3. ENQUIRY_WEBHOOK_URL. POSTs JSON to any webhook.
 * With none set, the form says so honestly and offers WhatsApp.
 *
 * GET /api/enquiry reports which provider is active (no secrets), for a quick check.
 */

const MOBILE = /^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

function provider() {
  if (process.env.RESEND_API_KEY) return "resend";
  if (process.env.WEB3FORMS_ACCESS_KEY) return "web3forms";
  if (process.env.ENQUIRY_WEBHOOK_URL) return "webhook";
  return null;
}

type Enquiry = { name: string; phone: string; service: string; branch: string; device: string; problem: string };

function emailHtml(e: Enquiry) {
  const digits = e.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  const wa = `https://wa.me/91${digits}?text=${encodeURIComponent(`Hello ${e.name}, this is Quantum Systems regarding your ${e.service} enquiry.`)}`;
  const row = (k: string, v: string) =>
    `<tr><td style="padding:10px 14px;border-bottom:1px solid #e3e8f0;color:#5b6577;width:150px;vertical-align:top">${k}</td><td style="padding:10px 14px;border-bottom:1px solid #e3e8f0;color:#0b1220;font-weight:600">${esc(v || "-").replace(/\n/g, "<br>")}</td></tr>`;
  return `<!doctype html><html><body style="margin:0;background:#f5f7fb;font-family:Segoe UI,Arial,sans-serif">
  <div style="max-width:560px;margin:24px auto;background:#fff;border:1px solid #e3e8f0;border-radius:14px;overflow:hidden">
    <div style="background:#0b1220;color:#fff;padding:18px 22px"><div style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#8ac73e">New website enquiry</div>
    <div style="font-size:20px;font-weight:700;margin-top:4px">${esc(e.service)} · ${esc(e.branch)}</div></div>
    <table style="width:100%;border-collapse:collapse;font-size:15px">
      ${row("Name", e.name)}${row("Mobile", e.phone)}${row("Service", e.service)}${row("Branch", e.branch)}${row("Device", e.device)}${row("Problem", e.problem)}
    </table>
    <div style="padding:18px 22px">
      <a href="tel:+91${digits}" style="display:inline-block;background:#00739c;color:#fff;text-decoration:none;padding:10px 18px;border-radius:999px;font-weight:600;margin-right:8px">Call customer</a>
      <a href="${wa}" style="display:inline-block;background:#128c4a;color:#fff;text-decoration:none;padding:10px 18px;border-radius:999px;font-weight:600">WhatsApp customer</a>
    </div>
    <div style="padding:0 22px 18px;color:#5b6577;font-size:12px">Sent from the ${esc(business.name)} website contact form.</div>
  </div></body></html>`;
}

function emailText(e: Enquiry) {
  return `New website enquiry\n\nName: ${e.name}\nMobile: ${e.phone}\nService: ${e.service}\nBranch: ${e.branch}\nDevice: ${e.device || "-"}\nProblem: ${e.problem}\n`;
}

export async function GET() {
  const p = provider();
  return NextResponse.json({
    ok: Boolean(p),
    provider: p ?? "none",
    to: p === "resend" ? (process.env.ENQUIRY_TO || business.email) : undefined,
    message: p ? "Enquiry delivery is configured. Submit the contact form to test." : "No email provider configured. Set RESEND_API_KEY in Vercel.",
  });
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (clean(body.company_website, 200)) return NextResponse.json({ ok: true }); // honeypot

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many enquiries. Please try again later." }, { status: 429 });

  const e: Enquiry = {
    name: clean(body.name, 80),
    phone: clean(body.phone, 20),
    service: clean(body.service, 120),
    branch: clean(body.branch, 60),
    device: clean(body.device, 120),
    problem: clean(body.problem, 1500),
  };
  if (e.name.length < 2 || !MOBILE.test(e.phone) || !e.service || !e.branch || e.problem.length < 5) {
    return NextResponse.json({ ok: false, error: "Please fill in your name, a valid 10-digit mobile number, the service, branch and problem." }, { status: 422 });
  }

  const subject = `Website enquiry: ${e.service} (${e.branch}) – ${e.name}`;
  try {
    switch (provider()) {
      case "resend": {
        const to = (process.env.ENQUIRY_TO || business.email).split(",").map((s) => s.trim()).filter(Boolean);
        const r = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: process.env.ENQUIRY_FROM || `${business.name} Website <website@quantumsystems.store>`,
            to,
            subject,
            html: emailHtml(e),
            text: emailText(e),
          }),
        });
        if (!r.ok) throw new Error(`resend ${r.status}: ${await r.text()}`);
        return NextResponse.json({ ok: true });
      }
      case "web3forms": {
        const r = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: process.env.WEB3FORMS_ACCESS_KEY, subject, from_name: `${business.name} website`, ...e }),
        });
        const j = (await r.json().catch(() => ({}))) as { success?: boolean; message?: string };
        if (!r.ok || !j.success) throw new Error(`web3forms ${r.status}: ${j.message}`);
        return NextResponse.json({ ok: true });
      }
      case "webhook": {
        const r = await fetch(process.env.ENQUIRY_WEBHOOK_URL!, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ subject, receivedAt: new Date().toISOString(), ...e }),
        });
        if (!r.ok) throw new Error(`webhook ${r.status}`);
        return NextResponse.json({ ok: true });
      }
      default:
        return NextResponse.json({ ok: false, error: "Online enquiries aren't switched on yet." }, { status: 503 });
    }
  } catch (err) {
    console.error("enquiry delivery failed", err);
    return NextResponse.json({ ok: false, error: "We couldn't deliver your enquiry right now." }, { status: 502 });
  }
}
