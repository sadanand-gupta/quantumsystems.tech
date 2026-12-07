export const btn = {
  base: "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[0.95rem] font-semibold transition-all duration-150 focus-visible:outline-offset-2 active:scale-[0.98]",
  primary: "bg-brand-700 text-white shadow-[var(--shadow-glow)] hover:bg-brand-800",
  dark: "bg-ink text-white hover:bg-slate-ink",
  outline: "border border-line bg-white text-ink shadow-sm hover:border-brand-100 hover:bg-brand-50/60 hover:text-brand-800",
  whatsapp: "bg-whatsapp-700 text-white shadow-[0_10px_30px_-12px_rgb(18_140_74/0.6)] hover:bg-[#0f7a40]",
  ghostLight: "border border-white/25 text-white hover:bg-white/10",
};
export const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");
