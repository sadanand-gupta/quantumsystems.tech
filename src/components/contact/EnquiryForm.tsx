"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2, Send } from "lucide-react";
import { publishedBranches } from "@/data/locations";
import { services } from "@/data/services";
import { whatsappLink } from "@/lib/whatsapp";
import { track } from "@/lib/track";
import { btn, cx } from "@/components/ui/styles";
import { WhatsAppIcon } from "@/components/ui/icons";

type State = { status: "idle" | "sending" | "sent" | "error"; message?: string };

const SERVICE_OPTIONS = [...services.map((s) => s.name), "Buying a refurbished / new laptop", "Rentals", "Other"];

const field = "h-12 w-full rounded-xl border border-line bg-white px-4 text-ink placeholder:text-muted/70 focus:border-brand";

export function EnquiryForm({ defaultService = "" }: { defaultService?: string }) {
  const [state, setState] = useState<State>({ status: "idle" });
  const [values, setValues] = useState<Record<string, string>>({});

  function waFallback() {
    const v = values;
    const fields: [string, string | undefined][] = [
      ["Name", v.name],
      ["Mobile", v.phone],
      ["Service", v.service],
      ["Device", v.device],
      ["Preferred branch", v.branch],
      ["Problem", v.problem],
    ];
    const lines = fields.filter(([, val]) => val && val.trim()).map(([k, val]) => `*${k}:* ${val!.trim()}`);
    if (lines.length === 0) return whatsappLink();
    return whatsappLink(["Hello Quantum Systems, I would like to make an enquiry.", "", ...lines].join("\n"));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && json.ok) {
        track("generate_lead", { service: data.service, branch: data.branch });
        setState({ status: "sent" });
        form.reset();
        setValues({});
      } else {
        setState({ status: "error", message: json.error || "We couldn't send your enquiry right now." });
      }
    } catch {
      setState({ status: "error", message: "Network problem: your enquiry wasn't sent." });
    }
  }

  if (state.status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-leaf/40 bg-leaf-50 p-8">
        <h3 className="text-xl">Thank you, your enquiry has been sent.</h3>
        <p className="mt-2 text-slate-ink/90">We'll contact you on the mobile number you gave us. For anything urgent, please call or WhatsApp us.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      onChange={(e) => {
        const f = e.currentTarget;
        setValues(Object.fromEntries(new FormData(f).entries()) as Record<string, string>);
      }}
      className="grid gap-5"
    >
      {/* Honeypot: real users never see or fill this */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Company website<input type="text" name="company_website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold">
          Full name <span className="sr-only">(required)</span>
          <input name="name" required minLength={2} maxLength={80} autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Mobile number <span className="sr-only">(required)</span>
          <input name="phone" required type="tel" inputMode="tel" pattern="^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$" title="10-digit Indian mobile number" autoComplete="tel" className={field} placeholder="98xxx xxxxx" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold">
          Service needed
          <select name="service" required defaultValue={SERVICE_OPTIONS.includes(defaultService) ? defaultService : ""} className={field}>
            <option value="" disabled>Select a service</option>
            {SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Preferred branch
          <select name="branch" required defaultValue="" className={field}>
            <option value="" disabled>Select a branch</option>
            {publishedBranches.map((b) => <option key={b.slug}>{b.shortName}</option>)}
            <option>Either / not sure</option>
          </select>
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-semibold">
        Laptop / device brand &amp; model <span className="font-normal text-muted">(optional)</span>
        <input name="device" maxLength={120} className={field} placeholder="e.g. Dell Inspiron 15 3511" />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        Describe the problem
        <textarea name="problem" required minLength={5} maxLength={1500} rows={4} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-muted/70 focus:border-brand" placeholder="What's happening, when did it start, any damage or liquid spill?" />
      </label>

      {state.status === "error" && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {state.message} Please send the same details on WhatsApp instead:{" "}
          <a href={waFallback()} target="_blank" rel="noopener noreferrer" className="font-semibold underline">open WhatsApp with your message</a>.
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={state.status === "sending"} className={cx(btn.base, btn.primary, "min-w-40 disabled:opacity-70")}>
          {state.status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
          {state.status === "sending" ? "Sending…" : "Submit enquiry"}
        </button>
        <a href={waFallback()} target="_blank" rel="noopener noreferrer" onClick={() => track("click_whatsapp", { location: "contact form" })} className={cx(btn.base, btn.outline)}>
          <WhatsAppIcon className="h-4.5 w-4.5 text-whatsapp-700" /> {["name", "phone", "service", "device", "branch", "problem"].some((k) => values[k]?.trim()) ? "Send these details on WhatsApp" : "Or WhatsApp us"}
        </a>
      </div>
      <p className="text-xs text-muted">We use these details only to respond to your enquiry. See our <a href="/privacy-policy" className="underline">privacy policy</a>.</p>
    </form>
  );
}

/**
 * Pre-selects the service from `?service=` in the browser, so /contact itself can stay a static,
 * cached page (reading searchParams on the server made it render on every request).
 * Wrap it in <Suspense fallback={<EnquiryForm />}> so the plain form is in the static HTML.
 */
export function EnquiryFormFromQuery() {
  const service = useSearchParams().get("service") ?? "";
  return <EnquiryForm key={service} defaultService={service} />;
}
