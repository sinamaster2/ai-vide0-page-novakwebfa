import React from "react";
import { Box, BottomMeta, Burst, Card, Chip, Ico, IcoBadge, Stage, T, Title, TopMeta, SAFE, SAFE_W, BLUE, BLUE_DARK, YELLOW, NAVY, CREAM, SKY, SAND, shade, NovaMark, DISPLAY_FONT, FONT, PhoneFrame, ChatScreen, BrowserWin, glass } from "./kit";

type HP = { headline?: string[]; highlight?: string[] };

/* n25 — soft sky + two phones + frosted top chips (ref: Orbix) */
export const N25SkyPhones: React.FC<HP> = ({ headline = ["همه‌ی مدل‌ها", "تو یه اپ"], highlight = ["یه اپ"] }) => (
  <Stage bg="linear-gradient(180deg,#8FC0FF 0%,#CFE4FF 45%,#F4F8FF 100%)">
    <svg width={1080} height={1350} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs><linearGradient id="n25r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F5F7FB" /><stop offset="1" stopColor="#C9D2E2" /></linearGradient></defs>
      <path d="M0 1130C140 1060 260 1000 420 1040S720 1120 860 1040 1020 1000 1080 1030V1350H0Z" fill="url(#n25r)" />
      <path d="M0 1230C200 1170 380 1200 540 1230S900 1230 1080 1180V1350H0Z" fill="#E4EAF4" />
    </svg>
    <Box x={SAFE.x} y={60} w={SAFE_W}>
      <div dir="ltr" style={{ display: "flex", gap: 14 }}>
        {[["Mobile App", 210], ["novakweb.fa / lab", 0], ["2026", 120]].map(([t, w]) => <div key={t as string} style={{ ...glass, borderRadius: 22, padding: "12px 20px", flex: w ? undefined : 1, width: w || undefined, textAlign: "center", fontFamily: FONT, fontSize: 24, fontWeight: 600, color: NAVY, boxSizing: "border-box" }}>{t}</div>)}
      </div>
    </Box>
    <Box x={SAFE.x} y={150} w={SAFE_W}><Title lines={headline} max={96} color={NAVY} highlight={highlight} shadow="none" align="start" /></Box>
    <Box x={60} y={380}>
      <PhoneFrame w={430} h={860} bezel="linear-gradient(150deg,#E8ECF5,#B9C3D8)" style={{ transform: "rotate(-3deg)" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#DCE9FF,#fff 55%)", display: "flex", flexDirection: "column", alignItems: "center", padding: "130px 30px 40px", boxSizing: "border-box" }}>
          <div style={{ width: 180, height: 180, borderRadius: 54, background: BLUE, display: "grid", placeItems: "center", boxShadow: "0 18px 0 #0A2E9E" }}><NovaMark size={110} bg="transparent" /></div>
          <T d s={52} c={NAVY} a="center" style={{ marginTop: 56 }} lh={1.3}>سلام! من نوام</T>
          <T s={26} c="#6B7690" a="center" style={{ marginTop: 14 }}>هر مدلی بخوای، همین‌جا امتحانش کن</T>
          <div style={{ marginTop: "auto", width: "100%", height: 84, borderRadius: 42, background: "#0B101B", display: "grid", placeItems: "center" }}><T s={30} w={700} c="#fff" a="center">ادامه</T></div>
        </div>
      </PhoneFrame>
    </Box>
    <Box x={540} y={470}>
      <PhoneFrame w={440} h={820} bezel="linear-gradient(150deg,#E8ECF5,#B9C3D8)" style={{ transform: "rotate(3deg)" }}>
        <ChatScreen w={440 - 24} h={820 - 24} model="NOVA" question={["کدوم مدل برای", "نوشتن بهتره؟"]} answer={["برای متن فارسی روون،", "مدل A رو پیشنهاد می‌کنم", "چون لحنش طبیعی‌تره."]} score="۹٫۲" scoreLabel="امتیاز" scoreInline />
      </PhoneFrame>
    </Box>
  </Stage>
);

/* n26 — prompt card coming out of a slot (ref: ATM + banknote) */
export const N26SlotCard: React.FC<HP> = ({ headline = ["پرامپت آماده،", "مثل نقد تحویل بگیر"], highlight = ["پرامپت آماده"] }) => {
  const feats: [string, string, string][] = [["bolt", "تو ۵ ثانیه", "کپی و اجرا"], ["check", "تست‌شده", "روی ۴ مدل"], ["lock", "بدون ثبت‌نام", "کاملاً رایگان"], ["globe", "فارسی", "با لحن طبیعی"]];
  return (
    <Stage bg="linear-gradient(180deg,#0B58FF,#0030B0)">
      <TopMeta c="#fff" />
      <Box x={SAFE.x} y={160} w={SAFE_W}><Title lines={headline} max={100} color="#fff" highlight={highlight} variant="outline" shadow="0 5px 0 rgba(0,10,90,.4)" /></Box>
      <div style={{ position: "absolute", left: 140, top: 720, width: 800, height: 800, borderRadius: "50%", background: "radial-gradient(circle at 50% 30%,#2F7BFF,#1647D8)" }} />
      {feats.map(([k, a, b], i) => (
        <div key={i} style={{ position: "absolute", left: i % 2 ? 560 : 72, top: 490 + Math.floor(i / 2) * 115, width: 450, display: "flex", alignItems: "center", gap: 18, direction: "rtl" }}>
          <IcoBadge k={k} s={76} bg="rgba(255,255,255,.16)" c={YELLOW} r={0.5} style={{ boxShadow: "none", border: "2px solid rgba(255,255,255,.4)" }} />
          <div><T s={34} w={800} c="#fff" lh={1.3}>{a}</T><T s={26} c="rgba(255,255,255,.75)" lh={1.3}>{b}</T></div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 360, top: 880, width: 360, height: 360, transform: "rotate(-2deg)", borderRadius: "22px 22px 28px 28px", background: "linear-gradient(180deg,#fff,#EAF1FF)", boxShadow: "0 30px 50px rgba(0,10,90,.4)", padding: "60px 28px 0", boxSizing: "border-box" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 20, background: `repeating-linear-gradient(90deg,${BLUE} 0 12px,transparent 12px 24px)`, opacity: 0.3 }} />
        <IcoBadge k="doc" s={92} bg={BLUE} />
        <T d s={58} c={NAVY} style={{ marginTop: 24 }} a="center" lh={1.3}>پرامپت آماده</T>
        {[220, 170, 200].map((w, i) => <div key={i} style={{ height: 12, width: w, borderRadius: 6, background: "#C9D6F7", margin: "18px auto 0" }} />)}
        <Chip bg={YELLOW} c={NAVY} s={26} style={{ position: "absolute", left: 28, bottom: 36 }}>کپی کن</Chip>
      </div>
      <div style={{ position: "absolute", left: 270, top: 830, width: 540, height: 130, borderRadius: 30, background: "linear-gradient(180deg,#E9EEF8,#A9B4CC)", boxShadow: "0 24px 30px rgba(0,10,90,.35)" }}>
        <div style={{ position: "absolute", left: 40, right: 40, top: 40, height: 56, borderRadius: 14, background: "#06124A", boxShadow: "inset 0 8px 14px rgba(0,0,0,.6)" }} />
      </div>
      <BottomMeta c="#fff" swipe="ببینش" />
    </Stage>
  );
};

/* n27 — big perspective browser */
export const N27TiltBrowser: React.FC<HP> = ({ headline = ["سایتش رو", "امتحان کردم"], highlight = ["امتحان"] }) => (
  <Stage bg={`radial-gradient(900px 700px at 70% 70%, #0F3FC8 0%, ${NAVY} 70%)`}>
    <TopMeta c="#fff" />
    <Box x={SAFE.x} y={170} w={SAFE_W}><Title lines={headline} max={120} color="#fff" highlight={highlight} variant="outline" shadow="0 6px 0 rgba(0,10,90,.4)" align="start" /></Box>
    <Box x={-120} y={520} w={1000} h={640} style={{ transform: "perspective(2000px) rotateX(16deg) rotateY(-24deg) rotateZ(3deg)", transformOrigin: "50% 50%" }}>
      <BrowserWin url="novakweb.fa/lab" dark style={{ width: 1000, height: 640, boxShadow: "0 50px 80px rgba(0,0,40,.6)" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,#0F2A8A,#0A1A5C)", padding: 50, boxSizing: "border-box" }}>
          <T d s={74} c="#fff" lh={1.3}>آزمایشگاه هوش مصنوعی</T>
          <T s={30} c="#9FB0E0">هر روز یه تست تازه با نتیجه‌ی واقعی</T>
          <div style={{ display: "flex", gap: 22, marginTop: 40, justifyContent: "flex-end", direction: "ltr" }}>
            <div style={{ padding: "18px 40px", borderRadius: 18, background: YELLOW }}><T s={30} w={800} c={NAVY}>شروع کن</T></div>
          </div>
          <div style={{ display: "flex", gap: 24, marginTop: 56, direction: "rtl" }}>
            {["doc", "code", "image"].map((k, i) => <div key={k} style={{ flex: 1, height: 190, borderRadius: 26, background: "rgba(255,255,255,.1)", border: "2px solid rgba(255,255,255,.2)", display: "grid", placeItems: "center" }}><Ico k={k} s={76} c={i === 1 ? YELLOW : "#fff"} sw={1.8} /></div>)}
          </div>
        </div>
      </BrowserWin>
    </Box>
    {[["رایگان", 740, 1090], ["سریع", 130, 1130]].map(([t, x, y]) => <Box key={t as string} x={x as number} y={y as number}><Chip bg={YELLOW} c={NAVY} s={36} style={{ boxShadow: "0 8px 0 #C79B00" }}>{t}</Chip></Box>)}
    <BottomMeta c="#fff" swipe="ادامه" />
  </Stage>
);

/* n28 — flat-lay desk with sticky tips */
export const N28FlatLay: React.FC<HP> = ({ headline = ["۳ تا نکته‌ی طلایی", "برای پرامپت‌نویسی"], highlight = ["طلایی"] }) => {
  const tips = [["نقش بده", "بگو «تو یه ویراستاری»"], ["مثال بده", "یه نمونه‌ی خوب نشونش بده"], ["قالب بخواه", "خروجی رو جدول بخواه"]];
  return (
    <Stage bg="linear-gradient(135deg,#EFE2CC,#E4D3B8)">
      <TopMeta c="#3A3025" />
      <Box x={SAFE.x} y={170} w={SAFE_W}><Title lines={headline} max={100} color="#2D2A26" highlight={highlight} shadow="none" align="start" /></Box>
      {/* notebook */}
      <Box x={80} y={470} w={540} h={700} style={{ transform: "rotate(-5deg)", borderRadius: 26, background: "#fff", boxShadow: "0 30px 50px rgba(60,40,10,.25)", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 56, background: BLUE }} />
        {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ position: "absolute", left: 90, right: 30, top: 210 + i * 40, height: 2, background: "#CFE0FF" }} />)}
        <Box x={90} y={50} w={400}><T d s={56} c={NAVY} lh={1.3}>یادداشت‌های تست</T></Box>
        <Box x={90} y={140}><div style={{ width: 150, height: 10, background: YELLOW, borderRadius: 5 }} /></Box>
        {tips.map(([a], i) => <Box key={i} x={100} y={235 + i * 120} w={400}><T s={32} w={700} c={NAVY}>{["۱.", "۲.", "۳."][i]} {a}</T></Box>)}
      </Box>
      {/* phone */}
      <Box x={650} y={450}>
        <PhoneFrame w={330} h={620} style={{ transform: "rotate(8deg)" }}>
          <ChatScreen w={330 - 18} h={620 - 18} model="NOVA" question={["یه ایمیل رسمی", "برام بنویس"]} answer={["حتماً! سلام و وقت بخیر،", "با احترام ..."]} />
        </PhoneFrame>
      </Box>
      {/* coffee + pencil */}
      <Box x={850} y={1040}><div style={{ width: 150, height: 150, borderRadius: "50%", background: "radial-gradient(circle,#4A2A14 0 55%,#fff 56% 78%,#E7E1D6 79%)", boxShadow: "0 18px 30px rgba(60,40,10,.3)" }} /></Box>
      <Box x={90} y={1180} w={430} h={30} style={{ transform: "rotate(-8deg)", background: YELLOW, borderRadius: 6, boxShadow: "0 8px 12px rgba(60,40,10,.25)" }}><div style={{ position: "absolute", right: -40, top: 0, width: 0, height: 0, borderTop: "15px solid transparent", borderBottom: "15px solid transparent", borderLeft: `40px solid #F2D4A8` }} /></Box>
      {tips.map(([a, b], i) => (
        <Box key={i} x={560 + i * 20} y={1060 + i * 8} w={0}>{null}</Box>
      ))}
      <Box x={560} y={1085} w={250} h={150} style={{ transform: "rotate(-6deg)", background: YELLOW, boxShadow: "0 14px 22px rgba(60,40,10,.25)", padding: 18, boxSizing: "border-box" }}><T s={25} w={800} c={NAVY} lh={1.5}>نکته‌ی ۱:<br />{tips[0][1]}</T></Box>
      <BottomMeta c="#3A3025" index={3} total={7} />
    </Stage>
  );
};

/* n29 — dark leaderboard */
export const N29Leaderboard: React.FC<HP> = ({ headline = ["جدول رتبه‌بندی", "تست این هفته"], highlight = ["رتبه‌بندی"] }) => {
  const rows: [string, number, string][] = [["Model A", 94, "۹۴"], ["Model B", 88, "۸۸"], ["Model C", 81, "۸۱"], ["Model D", 73, "۷۳"], ["Model E", 64, "۶۴"]];
  return (
    <Stage bg={`radial-gradient(800px 700px at 20% 0%, #123C9E 0%, ${NAVY} 60%)`}>
      <TopMeta c="#fff" />
      <Box x={SAFE.x} y={170} w={SAFE_W}><Title lines={headline} max={104} color="#fff" highlight={highlight} variant="outline" shadow="0 5px 0 rgba(0,0,40,.4)" align="start" /></Box>
      {rows.map(([n, v, fa], i) => (
        <div key={n} style={{ position: "absolute", left: SAFE.x, top: 470 + i * 150, width: SAFE_W, height: 126, borderRadius: 63, background: i === 0 ? YELLOW : "rgba(255,255,255,.08)", border: i === 0 ? "none" : "2px solid rgba(255,255,255,.18)", display: "flex", alignItems: "center", padding: "0 22px", boxSizing: "border-box", gap: 22, direction: "rtl", boxShadow: i === 0 ? "0 0 60px rgba(255,212,0,.35)" : undefined }}>
          <div style={{ width: 82, height: 82, borderRadius: "50%", background: i === 0 ? NAVY : BLUE, display: "grid", placeItems: "center", flexShrink: 0 }}>{i === 0 ? <Ico k="star" s={44} c={YELLOW} fill={YELLOW} /> : <T d s={46} c="#fff" a="center" lh={1}>{"۱۲۳۴۵"[i]}</T>}</div>
          <T ltr s={34} w={800} c={i === 0 ? NAVY : "#fff"} style={{ width: 200 }} a="left">{n}</T>
          <div style={{ flex: 1, height: 22, borderRadius: 11, background: i === 0 ? "rgba(7,27,92,.2)" : "rgba(255,255,255,.12)", position: "relative", direction: "ltr" }}><div style={{ position: "absolute", inset: 0, width: `${v}%`, borderRadius: 11, background: i === 0 ? NAVY : `linear-gradient(90deg,${BLUE},#7EA8FF)` }} /></div>
          <T d s={52} c={i === 0 ? NAVY : YELLOW} lh={1} style={{ width: 90 }} a="center">{fa}</T>
        </div>
      ))}
      <BottomMeta c="#fff" index={5} total={6} />
    </Stage>
  );
};

/* n30 — donut chart + legend cards */
export const N30Donut: React.FC<HP> = ({ headline = ["سهم هر مدل از", "جواب‌های درست"], highlight = ["جواب‌های درست"] }) => {
  const parts: [string, number, string][] = [["Model A", 38, BLUE], ["Model B", 27, "#6C9BFF"], ["Model C", 20, YELLOW], ["بقیه", 15, "#C9D6FF"]];
  const R = 220, C = 2 * Math.PI * R;
  let acc = 0;
  return (
    <Stage bg="linear-gradient(180deg,#FFFFFF,#EAF2FF)">
      <TopMeta c={NAVY} />
      <Box x={SAFE.x} y={170} w={SAFE_W}><Title lines={headline} max={100} color={NAVY} highlight={highlight} shadow="none" /></Box>
      <svg width={640} height={640} viewBox="-320 -320 640 640" style={{ position: "absolute", left: 220, top: 450, overflow: "visible" }}>
        <circle r={R} fill="none" stroke="#E4ECFB" strokeWidth={110} />
        {parts.map(([n, p, c]) => {
          const len = (p / 100) * C;
          const el = <circle key={n} r={R} fill="none" stroke={c} strokeWidth={110} strokeDasharray={`${len - 6} ${C - len + 6}`} strokeDashoffset={-acc} transform="rotate(-90)" />;
          acc += len;
          return el;
        })}
        <text textAnchor="middle" y={24} fontFamily={DISPLAY_FONT} fontSize={150} fill={NAVY} fontWeight={700}>۳۸٪</text>
        <text textAnchor="middle" y={92} fontFamily={FONT} fontSize={32} fill="#5B6B99" fontWeight={600}>برنده‌ی تست</text>
      </svg>
      <Box x={SAFE.x} y={1120} w={SAFE_W}>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "nowrap" }}>
          {parts.map(([n, p, c]) => <div key={n} style={{ display: "flex", alignItems: "center", gap: 10, background: "#fff", borderRadius: 999, padding: "12px 22px", boxShadow: "0 6px 0 rgba(0,30,120,.1)" }}><div style={{ width: 22, height: 22, borderRadius: 22, background: c }} /><T ltr={n.startsWith("M")} s={26} w={700} c={NAVY}>{n}</T></div>)}
        </div>
      </Box>
      <BottomMeta c={NAVY} index={3} total={6} />
    </Stage>
  );
};

/* n31 — zig-zag timeline */
export const N31ZigZag: React.FC<HP> = ({ headline = ["مسیر ۵ ساله‌ی", "مدل‌های زبانی"], highlight = ["۵ ساله‌ی"] }) => {
  const items: [string, string, string][] = [["۱۴۰۱", "اولین چت‌بات همه‌گیر شد", "chat"], ["۱۴۰۲", "مدل‌های تصویری ترکوندن", "image"], ["۱۴۰۳", "کدنویسی با AI رایج شد", "code"], ["۱۴۰۴", "ایجنت‌ها وارد کار شدن", "cpu"], ["۱۴۰۵", "همه‌چی لوکال و شخصی", "rocket"]];
  return (
    <Stage bg="linear-gradient(180deg,#0B58FF,#0830A8)">
      <TopMeta c="#fff" />
      <Box x={SAFE.x} y={160} w={SAFE_W}><Title lines={headline} max={100} color="#fff" highlight={highlight} variant="outline" shadow="0 5px 0 rgba(0,10,90,.4)" /></Box>
      <div style={{ position: "absolute", left: 537, top: 470, width: 0, height: 700, borderLeft: `6px dashed ${YELLOW}` }} />
      {items.map(([y, t, k], i) => {
        const left = i % 2 === 0;
        const top = 450 + i * 150;
        return (
          <React.Fragment key={y}>
            <div style={{ position: "absolute", left: 540 - 36, top: top + 22, width: 72, height: 72, borderRadius: 72, background: i === 4 ? YELLOW : "#fff", display: "grid", placeItems: "center", boxShadow: "0 0 0 8px rgba(255,255,255,.18)" }}><Ico k={k} s={38} c={i === 4 ? NAVY : BLUE} /></div>
            <div style={{ position: "absolute", left: left ? SAFE.x : 600, top, width: 408, height: 116, borderRadius: 30, background: "#fff", boxShadow: "0 8px 0 rgba(0,20,110,.25)", padding: "14px 24px", boxSizing: "border-box" }}>
              <T d s={38} c={BLUE} lh={1.2}>{y}</T><T s={26} w={700} c={NAVY} lh={1.4}>{t}</T>
            </div>
          </React.Fragment>
        );
      })}
      <BottomMeta c="#fff" index={2} total={5} />
    </Stage>
  );
};

/* n32 — radar chart + star rating */
export const N32Radar: React.FC<HP> = ({ headline = ["کارنامه‌ی نهایی", "این ابزار"], highlight = ["کارنامه‌ی نهایی"] }) => {
  const labels = ["سرعت", "دقت", "قیمت", "فارسی", "راحتی"];
  const vals = [0.9, 0.75, 0.6, 0.85, 0.95];
  const pt = (i: number, r: number): [number, number] => [Math.sin((i / 5) * Math.PI * 2) * r, -Math.cos((i / 5) * Math.PI * 2) * r];
  const poly = (f: (i: number) => number) => labels.map((_, i) => pt(i, f(i)).join(",")).join(" ");
  return (
    <Stage bg={CREAM}>
      <TopMeta c={NAVY} />
      <Box x={SAFE.x} y={170} w={SAFE_W}><Title lines={headline} max={110} color={NAVY} highlight={highlight} shadow="none" align="start" /></Box>
      <svg width={760} height={620} viewBox="-380 -300 760 620" style={{ position: "absolute", left: 160, top: 480, overflow: "visible" }}>
        {[1, 0.75, 0.5, 0.25].map((k) => <polygon key={k} points={poly(() => 250 * k)} fill={k === 1 ? "#fff" : "none"} stroke="#D9C98F" strokeWidth={2.5} />)}
        {labels.map((_, i) => <line key={i} x1={0} y1={0} x2={pt(i, 250)[0]} y2={pt(i, 250)[1]} stroke="#D9C98F" strokeWidth={2} />)}
        <polygon points={poly((i) => 250 * vals[i])} fill="rgba(0,87,255,.35)" stroke={BLUE} strokeWidth={7} strokeLinejoin="round" />
        {labels.map((_, i) => <circle key={i} cx={pt(i, 250 * vals[i])[0]} cy={pt(i, 250 * vals[i])[1]} r={14} fill={YELLOW} stroke={NAVY} strokeWidth={5} />)}
        {labels.map((l, i) => <text key={l} x={pt(i, 305)[0]} y={pt(i, 305)[1] + 10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={NAVY}>{l}</text>)}
      </svg>
      <Box x={SAFE.x} y={1140} w={SAFE_W}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
          {[0, 1, 2, 3, 4].map((i) => <Ico key={i} k="star" s={70} c={NAVY} sw={2} fill={i < 4 ? YELLOW : "none"} />)}
          <T d s={62} c={NAVY} style={{ marginInlineStart: 20 }}>۴٫۵ از ۵</T>
        </div>
      </Box>
      <BottomMeta c={NAVY} swipe="جمع‌بندی" />
    </Stage>
  );
};
