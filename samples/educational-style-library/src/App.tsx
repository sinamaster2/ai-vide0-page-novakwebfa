import { useEffect, useMemo, useState } from "react";
import data from "./gallery.json";

type Item = { id: string; n: number; group: string; name: string; best: string; ref: string; kind: string; img: string };
const TABS = [
  { key: "nx", label: "۴۰ طرح جدید (NX)", hint: "هویت برند + الگو از همه‌ی سمپل‌ها" },
  { key: "styles", label: "۶ سبک اصلی", hint: "بازطراحی‌شده: وکسل ایرانیِ تمیز، بدون گرید" },
  { key: "extras", label: "۲۴ طرح سناریومحور", hint: "نسل قبلی" },
] as const;

const fa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export default function App() {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("nx");
  const [group, setGroup] = useState("همه");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<number | null>(null);

  const all = (data as Record<string, Item[]>)[tab];
  const groups = useMemo(() => ["همه", ...Array.from(new Set(all.map((i) => i.group)))], [all]);
  const list = useMemo(
    () => all.filter((i) => (group === "همه" || i.group === group) && (!q || (i.name + i.best + i.id).includes(q))),
    [all, group, q],
  );

  useEffect(() => { setGroup("همه"); setQ(""); setOpen(null); }, [tab]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (open === null) return;
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : Math.min(list.length - 1, o + 1)));
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : Math.max(0, o - 1)));
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, list.length]);

  const cur = open !== null ? list[open] : null;

  return (
    <div dir="rtl" className="min-h-screen bg-[#F3F7FF] text-[#0B101B]" style={{ fontFamily: "Vazirmatn, Tahoma, 'Segoe UI', system-ui, sans-serif" }}>
      <header className="bg-gradient-to-br from-[#0057FF] to-[#0A2FA8] text-white">
        <div className="mx-auto max-w-7xl px-5 py-10 md:py-14">
          <div className="flex items-center gap-3 text-sm font-bold opacity-90" dir="ltr">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white"><span className="h-3.5 w-3.5 rotate-45 rounded-[3px] bg-[#FFD400]" /></span>
            @novakweb.fa
          </div>
          <h1 className="mt-5 text-3xl font-black leading-snug md:text-5xl">
            کتابخانه‌ی طرح‌های <span className="rounded-xl bg-white px-3 text-[#0057FF]">پست اسلایدی</span> <span className="text-[#FFD400]">۱۰۸۰×۱۳۵۰</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
            همه‌ی نمونه‌ها با Remotion رندر شدن و تو گیت‌هاب‌ان: <span dir="ltr" className="font-bold text-[#FFD400]">output/style-samples/</span>. روی هر طرح بزن تا بزرگ ببینی؛ با کلیدهای ← و → بین طرح‌ها جابه‌جا شو.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {TABS.map((t) => (
              <button key={t.key} onClick={() => setTab(t.key)} className={`rounded-full px-5 py-2.5 text-sm font-bold transition md:text-base ${tab === t.key ? "bg-[#FFD400] text-[#0A1A5C] shadow-[0_5px_0_#C79B00]" : "bg-white/15 text-white hover:bg-white/25"}`}>
                {t.label}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-white/70">{TABS.find((t) => t.key === tab)!.hint}</p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {groups.map((g) => (
              <button key={g} onClick={() => setGroup(g)} className={`rounded-full border px-4 py-1.5 text-sm font-bold transition ${group === g ? "border-[#0057FF] bg-[#0057FF] text-white" : "border-[#C9D6FF] bg-white text-[#0A2FA8] hover:border-[#0057FF]"}`}>
                {g}
              </button>
            ))}
          </div>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجو بر اساس سناریو…" className="w-full rounded-full border border-[#C9D6FF] bg-white px-5 py-2.5 text-sm outline-none focus:border-[#0057FF] md:w-72" />
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {list.map((it, i) => (
            <button key={it.id} onClick={() => setOpen(i)} className="group overflow-hidden rounded-3xl bg-white text-right shadow-[0_6px_0_rgba(0,40,140,.08),0_18px_30px_rgba(0,40,140,.08)] transition hover:-translate-y-1">
              <div className="relative">
                <img src={it.img} alt={it.name} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                <span className="absolute right-3 top-3 grid h-9 min-w-9 place-items-center rounded-full bg-[#FFD400] px-2 text-sm font-black text-[#0A1A5C]">{fa(it.n)}</span>
                {it.kind && <span className="absolute left-3 top-3 rounded-full bg-[#0A1A5C]/85 px-3 py-1 text-xs font-bold text-white">{it.kind === "cover" ? "کاور" : "اسلاید داخلی"}</span>}
              </div>
              <div className="p-4">
                <div className="text-xs font-bold text-[#0057FF]">{it.group}</div>
                <div className="mt-1 text-base font-black leading-7">{it.name}</div>
                <div className="mt-1 line-clamp-2 text-xs leading-6 text-[#5B6B99]">{it.best}</div>
              </div>
            </button>
          ))}
        </div>
        {!list.length && <p className="py-20 text-center text-[#5B6B99]">چیزی پیدا نشد 🙈</p>}
      </main>

      <footer className="border-t border-[#DCE6FF] py-8 text-center text-sm text-[#5B6B99]">
        novakweb.fa · فونت تیتر «ادامه»، متن «ایران‌سنس» · آبی <b className="text-[#0057FF]">#0057FF</b> و زرد <b className="text-[#C79B00]">#FFD400</b>
      </footer>

      {cur && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#050B24]/90 p-4 backdrop-blur-sm" onClick={() => setOpen(null)}>
          <div className="flex max-h-full w-full max-w-5xl flex-col gap-4 md:flex-row" onClick={(e) => e.stopPropagation()}>
            <img src={cur.img} alt={cur.name} className="mx-auto max-h-[82vh] rounded-2xl object-contain shadow-2xl" />
            <div className="flex-1 rounded-2xl bg-white p-6 md:max-w-sm">
              <div className="text-xs font-bold text-[#0057FF]">{cur.group} · شماره {fa(cur.n)}</div>
              <h2 className="mt-2 text-2xl font-black leading-9">{cur.name}</h2>
              <p className="mt-3 text-sm font-bold text-[#0A2FA8]">مناسب برای:</p>
              <p className="text-sm leading-7 text-[#3A4668]">{cur.best}</p>
              {cur.ref && (<><p className="mt-3 text-sm font-bold text-[#0A2FA8]">الهام از:</p><p className="text-sm leading-7 text-[#3A4668]" dir="auto">{cur.ref}</p></>)}
              <p className="mt-3 break-all text-xs text-[#7A88AE]" dir="ltr">{cur.id}</p>
              <div className="mt-6 flex gap-3">
                <button onClick={() => setOpen(Math.max(0, open! - 1))} className="flex-1 rounded-full bg-[#EAF1FF] py-2.5 text-sm font-bold text-[#0A2FA8]">→ قبلی</button>
                <button onClick={() => setOpen(Math.min(list.length - 1, open! + 1))} className="flex-1 rounded-full bg-[#0057FF] py-2.5 text-sm font-bold text-white">بعدی ←</button>
              </div>
              <button onClick={() => setOpen(null)} className="mt-3 w-full rounded-full border border-[#C9D6FF] py-2.5 text-sm font-bold text-[#5B6B99]">بستن</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
