export const btn = {
  base: "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-[0.95rem] font-semibold transition-colors duration-150 focus-visible:outline-offset-2",
  primary: "bg-brand-700 text-white hover:bg-brand-800",
  dark: "bg-ink text-white hover:bg-slate-ink",
  outline: "border border-line bg-white text-ink hover:border-brand hover:text-brand-700",
  whatsapp: "bg-whatsapp-700 text-white hover:bg-[#0f7a40]",
  ghostLight: "border border-white/25 text-white hover:bg-white/10",
};
export const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");
