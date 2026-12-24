import React from "react";
import { Box, BottomMeta, Burst, Card, Chip, Ico, IcoBadge, EchoTitle, Stage, T, Title, TopMeta, SAFE, SAFE_W, BLUE, BLUE_DARK, YELLOW, NAVY, CREAM, SKY, shade, NovaMark, DISPLAY_FONT } from "./kit";
import { Person, VoxelView, buildPerson, makeGrid, Grid } from "./Voxel2";

type HP = { headline?: string[]; highlight?: string[] };

/* n17 — voxel presenter pointing at a steps board */
export const N17VoxelBoard: React.FC<HP> = ({ headline = ["آموزش ۳ مرحله‌ای", "تست یه ابزار جدید"], highlight = ["۳ مرحله‌ای"] }) => {
  const steps = ["پرامپت رو بنویس", "خروجی رو بررسی کن", "نتیجه رو ذخیره کن"];
  return (
    <Stage bg={`linear-gradient(180deg,${CREAM},#FFEBA8)`}>
      <TopMeta c={NAVY} />
      <Box x={SAFE.x} y={170} w={SAFE_W}><Title lines={headline} max={104} color={NAVY} highlight={highlight} align="start" /></Box>
      <Box x={-70} y={540}><Person u={21} kind="man" pose="point" plate="#FFFFFF" edge={BLUE_DARK} /></Box>
      <Box x={500} y={560} w={508}>
        <Card pad={34} r={44} bg="#fff" style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          {steps.map((t, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, flexDirection: "row-reverse", justifyContent: "flex-end" }}>
              <div style={{ width: 70, height: 70, borderRadius: 24, background: i === 2 ? YELLOW : BLUE, color: i === 2 ? NAVY : "#fff", display: "grid", placeItems: "center", fontFamily: DISPLAY_FONT, fontSize: 40, flexShrink: 0, boxShadow: `0 6px 0 ${i === 2 ? "#C79B00" : BLUE_DARK}` }}>{"۱۲۳"[i]}</div>
              <T s={32} w={700} c={NAVY}>{t}</T>
            </div>
          ))}
        </Card>
      </Box>
      <BottomMeta c={NAVY} index={2} total={6} />
    </Stage>
  );
};

/* n18 — voxel waving outro on yellow */
export const N18VoxelOutro: React.FC<HP> = ({ headline = ["فالو کن تا تست بعدی", "رو از دست ندی"], highlight = ["تست بعدی"] }) => (
  <Stage bg={YELLOW}>
    <div style={{ position: "absolute", left: 140, top: 560, width: 800, height: 800, borderRadius: "50%", background: BLUE }} />
    <TopMeta c={NAVY} />
    <Box x={SAFE.x} y={170} w={SAFE_W}><Title lines={headline} max={100} color={NAVY} highlight={highlight} shadow="none" /></Box>
    <Box x={230} y={470}><Person u={22} kind="woman" pose="wave" shirt="#FFFFFF" trim={YELLOW} scarf={NAVY} pants={NAVY} plate="#FFE766" edge="#0A2E9E" /></Box>
    <Box x={SAFE.x} b={150} w={SAFE_W}>
      <div style={{ display: "flex", gap: 18, justifyContent: "center" }}>
        {[["bookmark", "ذخیره"], ["share", "ارسال"], ["user", "فالو"]].map(([k, t]) => <Chip key={t} bg={NAVY} c="#fff" s={32}><Ico k={k} s={34} c={YELLOW} />{t}</Chip>)}
      </div>
    </Box>
    <BottomMeta c={NAVY} label="@novakweb.fa" />
  </Stage>
);

/* n19 — voxel podium with three people: ranking */
const merge = (dst: Grid, src: Grid, ox: number, oz: number) => src.forEach((c) => dst.set(`${c.x + ox},${c.y},${c.z + oz}`, { x: c.x + ox, y: c.y, z: c.z + oz, c: c.c }));
export const N19VoxelPodium: React.FC<HP> = ({ headline = ["سه‌تای برتر تست", "این هفته"], highlight = ["برتر"] }) => {
  const { m, box } = makeGrid();
  box(-2, 37, -2, 7, -2, -1, BLUE_DARK);
  box(0, 11, 0, 5, 0, 5, "#C9D8FF"); box(12, 23, 0, 5, 0, 8, YELLOW); box(24, 35, 0, 5, 0, 2, "#7FA3FF");
  merge(m, buildPerson({ plate: null, shirt: "#7FA3FF", trim: "#fff", pose: "down" }), 0, 6);
  merge(m, buildPerson({ plate: null, kind: "woman", shirt: BLUE, scarf: BLUE, trim: YELLOW, pose: "wave" }), 12, 9);
  merge(m, buildPerson({ plate: null, shirt: "#FFFFFF", trim: BLUE, beard: false, pose: "down" }), 24, 3);
  const u = 16, X0 = 100;
  return (
    <Stage bg="linear-gradient(180deg,#0B58FF,#0A2FA8)">
      <TopMeta c="#fff" />
      <Box x={SAFE.x} y={170} w={SAFE_W}><Title lines={headline} max={110} color="#fff" highlight={highlight} variant="outline" shadow="0 6px 0 rgba(0,10,90,.4)" /></Box>
      <Box x={X0} y={470}><VoxelView grid={m} u={u} /></Box>
      <Box x={X0 + 3 * u + 6} y={1010} w={36 * u}>
        <div style={{ display: "flex", gap: 0 }}>
          {[["مدل B", "۲"], ["مدل A", "۱"], ["مدل C", "۳"]].map(([n, r], i) => (
            <div key={n} style={{ width: 12 * u, textAlign: "center" }}><T d s={i === 1 ? 74 : 56} c={i === 1 ? YELLOW : "#fff"} a="center" lh={1}>{r}</T><T s={26} w={700} c="#fff" a="center">{n}</T></div>
          ))}
        </div>
      </Box>
      <BottomMeta c="#fff" index={3} total={6} />
    </Stage>
  );
};

/* n20 — echo headline + stopwatch (ref: red delivery poster) */
export const N20EchoClock: React.FC<HP> = ({ headline = ["نتیجه رو سریع‌تر", "از همیشه بگیر"] }) => (
  <Stage bg="linear-gradient(170deg,#1260FF,#0033B8)">
    <svg width={1080} height={1350} style={{ position: "absolute", left: 0, top: 0, opacity: 0.18 }}><path d="M-50 350C200 250 400 450 700 330S1000 250 1150 330V0H-50Z" fill="#fff" /><path d="M-50 900C250 800 500 1000 800 880S1000 820 1150 880V1350H-50Z" fill="#fff" /></svg>
    <Box x={72} y={72}><NovaMark size={74} /></Box>
    <Box x={SAFE.x} y={190} w={SAFE_W}><EchoTitle lines={headline} max={120} color="#fff" echo="#fff" dy={84} /></Box>
    <Box x={SAFE.x} y={590} w={SAFE_W}><T s={34} c="rgba(255,255,255,.88)" a="center">تست واقعی با زمان‌سنج؛ بدون سانسور</T></Box>
    <Box x={190} y={660} w={700} h={370} style={{ borderRadius: 56, background: "rgba(255,255,255,.14)", border: "2px solid rgba(255,255,255,.35)" }}>
      <div style={{ position: "absolute", left: 100, right: 100, top: 100, display: "flex", flexDirection: "column", gap: 24 }}>
        {[260, 360, 200].map((w, i) => <div key={i} style={{ height: 10, width: w, background: "rgba(255,255,255,.55)", borderRadius: 8, alignSelf: "flex-start", opacity: 0.7 - i * 0.15 }} />)}
      </div>
      <div style={{ position: "absolute", right: 90, top: 70, width: 300, height: 300, borderRadius: 90, background: YELLOW, display: "grid", placeItems: "center", boxShadow: "0 18px 0 #C79B00, 0 40px 50px rgba(0,10,90,.4)", transform: "rotate(-10deg)" }}><Ico k="rocket" s={190} c={NAVY} sw={1.8} /></div>
    </Box>
    <div style={{ position: "absolute", left: 40, top: 1060, width: 1000, height: 1000, borderRadius: "50%", background: "radial-gradient(circle at 50% 30%,#fff,#E3EAF8)", boxShadow: "inset 0 0 0 26px #C9D3E8, 0 -20px 50px rgba(0,10,90,.4)" }}>
      {Array.from({ length: 60 }, (_, i) => <div key={i} style={{ position: "absolute", left: 497, top: 50, width: i % 5 ? 6 : 12, height: i % 5 ? 24 : 46, borderRadius: 4, background: i % 5 ? "#8A97B8" : NAVY, transformOrigin: `${i % 5 ? 3 : 6}px 450px`, transform: `rotate(${i * 6}deg)` }} />)}
      <div style={{ position: "absolute", left: 494, top: 170, width: 14, height: 340, borderRadius: 7, background: NAVY, transformOrigin: "7px 330px", transform: "rotate(-24deg)" }} />
      <div style={{ position: "absolute", left: 497, top: 130, width: 7, height: 380, borderRadius: 4, background: YELLOW, transformOrigin: "3px 370px", transform: "rotate(38deg)" }} />
      <div style={{ position: "absolute", left: 478, top: 478, width: 44, height: 44, borderRadius: 44, background: BLUE }} />
    </div>
  </Stage>
);

/* n21 — dark hero with a big 3D extruded star (ref: Claude poster) */
export const N21StarDark: React.FC = () => (
  <Stage bg="radial-gradient(900px 800px at 80% 80%, #0B2A7A 0%, #05070D 65%)">
    <svg width={1080} height={1350} style={{ position: "absolute", left: 0, top: 0, opacity: 0.1 }}>{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${i * 90} 0V1350M0 ${i * 90}H1080`} stroke="#fff" strokeWidth={1.5} />)}</svg>
    <Box x={60} y={92}><NovaMark size={60} /></Box>
    <Box x={SAFE.x} y={230} w={600}>
      <T d s={150} c="#fff" lh={1.25}>مدل<br /><span style={{ color: YELLOW }}>جدید</span><br />اومد!</T>
      <T s={34} c="rgba(255,255,255,.75)" style={{ marginTop: 24 }}>یه ساعت باهاش کار کردم، نتیجه‌ش چی شد؟</T>
    </Box>
    <div style={{ position: "absolute", left: 520, top: 760, width: 620, height: 620, transform: "rotate(-14deg)" }}>
      {Array.from({ length: 22 }, (_, i) => {
        const k = 21 - i;
        return <div key={i} style={{ position: "absolute", left: -k * 5, top: k * 7 }}><Burst s={560} n={8} inner={0.34} fill={i === 21 ? "#FFE24A" : shade(YELLOW, 0.5 + (i / 21) * 0.35)} /></div>;
      })}
    </div>
    <Box x={SAFE.x} b={78} w={SAFE_W}>
      <div dir="ltr" style={{ display: "flex", alignItems: "center", gap: 20, background: "#05070D", borderRadius: 40, padding: "10px 12px 10px 24px" }}>
        <div style={{ flex: 1, height: 2, background: "rgba(255,255,255,.5)" }} />
        <T s={26} c="#fff" w={600}>بکش و ادامه‌شو ببین</T>
        <div style={{ width: 58, height: 58, borderRadius: 58, border: "2px solid #fff", display: "grid", placeItems: "center" }}><Ico k="arrow" s={28} c="#fff" /></div>
      </div>
    </Box>
  </Stage>
);

/* n22 — giant extruded number on yellow */
export const N22GiantNumber: React.FC = () => {
  const ext = Array.from({ length: 16 }, (_, i) => `${i * 1.4}px ${i * 1.8}px 0 ${i < 15 ? "#0A2E9E" : "#071B5C"}`).join(",");
  return (
    <Stage bg={`${YELLOW}`} style={{ backgroundImage: "radial-gradient(rgba(0,40,160,.14) 3px, transparent 3.5px)", backgroundSize: "34px 34px" }}>
      <TopMeta c={NAVY} />
      <Box x={SAFE.x} y={190} w={SAFE_W}><T d s={72} c={NAVY} a="center" lh={1.3}>سرعت کارم با هوش مصنوعی</T></Box>
      <Box x={0} y={290} w={1080}><div style={{ fontFamily: DISPLAY_FONT, fontSize: 520, fontWeight: 700, color: BLUE, textAlign: "center", lineHeight: 1.1, transform: "rotate(-5deg)", textShadow: ext }} dir="rtl">۱۰×</div></Box>
      <Box x={SAFE.x} y={1010} w={SAFE_W}>
        <Card pad={30} r={40} bg="#fff" shadow={`0 12px 0 ${NAVY}`} border={`4px solid ${NAVY}`}>
          <T s={38} w={800} c={NAVY} a="center">قبلاً ۲ ساعت طول می‌کشید</T>
          <T s={38} w={800} c={BLUE} a="center">الان فقط ۱۲ دقیقه!</T>
        </Card>
      </Box>
      <BottomMeta c={NAVY} index={2} total={5} />
    </Stage>
  );
};

/* n23 — headline + fan of slide cards over a frosted dock (ref: social-design cards) */
const MiniSlide: React.FC<{ c1: string; c2: string; t: string; k: string; fg?: string }> = ({ c1, c2, t, k, fg = "#fff" }) => (
  <div style={{ width: 330, height: 420, borderRadius: 32, background: `linear-gradient(160deg,${c1},${c2})`, boxShadow: "0 22px 34px rgba(0,20,100,.35)", padding: 28, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between", border: "3px solid rgba(255,255,255,.4)" }}>
    <IcoBadge k={k} s={76} bg={fg === "#fff" ? YELLOW : BLUE} c={fg === "#fff" ? NAVY : YELLOW} />
    <T d s={52} c={fg} lh={1.3}>{t}</T>
  </div>
);
export const N23CardFan: React.FC<HP> = ({ headline = ["قالب آماده برای", "پست‌های اسلایدی", "اینستاگرام"], highlight = ["اسلایدی"] }) => (
  <Stage bg="#fff">
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(700px 500px at 50% 75%, #DCE9FF, rgba(255,255,255,0))" }} />
    <Box x={SAFE.x} y={96} w={SAFE_W}><div dir="ltr" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><div style={{ display: "flex", gap: 12, alignItems: "center" }}><NovaMark size={52} /><div><T ltr s={26} w={800} c={NAVY} lh={1.2}>Nova Web</T><T ltr s={20} c="#7A88AE" lh={1.2}>content designer</T></div></div><T ltr s={24} w={700} c={NAVY}>Graphic Post</T></div></Box>
    <Box x={SAFE.x} y={230} w={SAFE_W}><Title lines={headline} max={104} color={NAVY} highlight={highlight} shadow="none" lineHeight={1.45} /></Box>
    <Box x={95} y={790}><div style={{ transform: "rotate(-12deg)" }}><MiniSlide c1="#6C9BFF" c2="#2B6BFF" t="پرامپت" k="chat" /></div></Box>
    <Box x={655} y={790}><div style={{ transform: "rotate(12deg)" }}><MiniSlide c1="#FFE766" c2="#FFC400" t="نتیجه" k="chart" fg={NAVY} /></div></Box>
    <Box x={375} y={730}><MiniSlide c1="#1B63FF" c2="#0038D0" t="تست ابزار" k="bolt" /></Box>
    <div style={{ position: "absolute", left: 120, right: 120, top: 1010, height: 230, borderRadius: 56, background: "rgba(255,255,255,.55)", backdropFilter: "blur(18px)", border: "2px solid rgba(255,255,255,.9)", boxShadow: "0 30px 60px rgba(10,40,140,.18)" }} />
    <Box x={SAFE.x} b={70} w={SAFE_W}>
      <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: NAVY }}>
        <div><T ltr s={24} w={800} c={NAVY} lh={1.3}>Contact</T><T ltr s={22} c="#7A88AE" lh={1.3}>@novakweb.fa</T></div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }} dir="rtl"><T s={26} w={700} c={NAVY}>بکش</T><div style={{ width: 62, height: 62, borderRadius: 18, background: BLUE, display: "grid", placeItems: "center" }}><Ico k="arrow" s={34} c="#fff" /></div></div>
        <div><T ltr s={24} w={800} c={NAVY} lh={1.3}>Save</T><T ltr s={22} c="#7A88AE" lh={1.3}>the post</T></div>
      </div>
    </Box>
  </Stage>
);

/* n24 — comic episode card on a dark scene (ref: episode / yellow sign) */
const Toon: React.FC<{ x: number; kind: "old" | "kid" }> = ({ x, kind }) => (
  <g transform={`translate(${x} 0)`} stroke="#0B101B" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={0} cy={1010} rx={90} ry={16} fill="rgba(0,0,0,.45)" stroke="none" />
    <rect x={-34} y={900} width={26} height={100} rx={8} fill={kind === "old" ? "#2B2F45" : "#F2E6C9"} /><rect x={10} y={900} width={26} height={100} rx={8} fill={kind === "old" ? "#2B2F45" : "#F2E6C9"} />
    <ellipse cx={-22} cy={1004} rx={30} ry={13} fill="#fff" /><ellipse cx={24} cy={1004} rx={30} ry={13} fill="#fff" />
    <rect x={-62} y={750} width={124} height={170} rx={40} fill={kind === "old" ? "#171B2E" : BLUE} />
    {kind === "old" ? <path d="M-8 755L0 830 8 755Z" fill="#fff" /> : <rect x={-30} y={800} width={60} height={50} rx={14} fill="#2F6BFF" />}
    <circle cx={0} cy={690} r={62} fill="#F3C9A0" />
    {kind === "old" ? <><path d="M-62 680q10-60 62-58t62 58q-20-26-62-26t-62 26z" fill="#E9E9EF" /><circle cx={-24} cy={690} r={18} fill="#fff" /><circle cx={24} cy={690} r={18} fill="#fff" /></> : <><path d="M-60 670q0-52 60-52t60 52q-30-20-60-14t-60 14z" fill="#3A2415" /><circle cx={-24} cy={690} r={20} fill="#FFD400" /><circle cx={24} cy={690} r={20} fill="#FFD400" /><rect x={-30} y={760} width={0} height={0} /></>}
    <circle cx={-24} cy={692} r={6} fill="#0B101B" stroke="none" /><circle cx={24} cy={692} r={6} fill="#0B101B" stroke="none" />
    <ellipse cx={0} cy={728} rx={12} ry={16} fill="#5A2B1D" />
    <path d={kind === "old" ? "M-62 790q-50 40-34 120" : "M62 790q54 40 36 110"} fill="none" stroke={kind === "old" ? "#171B2E" : BLUE} strokeWidth={30} />
  </g>
);
export const N24ComicEpisode: React.FC = () => (
  <Stage bg="linear-gradient(180deg,#1E2338 0%,#10131F 100%)">
    <svg width={1080} height={1350} style={{ position: "absolute", left: 0, top: 0 }}>
      {Array.from({ length: 4 }, (_, i) => <rect key={i} x={40 + i * 270} y={80} width={200} height={300} rx={14} fill="#161B30" stroke="#262D4A" strokeWidth={4} />)}
      <rect x={0} y={880} width={1080} height={470} fill="#0B0E18" />
      <rect x={0} y={880} width={1080} height={38} fill="#FFD400" />
      {Array.from({ length: 22 }, (_, i) => <polygon key={i} points={`${i * 56},880 ${i * 56 + 28},880 ${i * 56 + 10},918 ${i * 56 - 18},918`} fill="#10131F" />)}
      <Toon x={330} kind="old" /><Toon x={720} kind="kid" />
    </svg>
    <Box x={72} y={90}><Chip bg={BLUE} c="#fff" s={32} border="3px solid #fff">قسمت ۶: تست دو مدل!</Chip></Box>
    <Box x={SAFE.x} y={190} w={SAFE_W}>
      <div style={{ background: YELLOW, border: `10px solid ${NAVY}`, borderRadius: 44, padding: "30px 24px", boxShadow: `0 16px 0 ${NAVY}`, transform: "rotate(-2deg)" }}>
        <Title lines={["یکی ۲۰ دلار،", "اون یکی رایگان؟!"]} width={820} max={96} color={NAVY} highlight={["رایگان"]} shadow="none" />
      </div>
    </Box>
    <Box x={SAFE.x} y={1090}><div style={{ background: BLUE, border: "6px solid #fff", borderRadius: 18, padding: "10px 34px", transform: "rotate(-5deg)", boxShadow: "0 10px 0 rgba(0,0,0,.4)" }}><T d s={56} c="#fff">الف یا ب؟</T></div></Box>
    <BottomMeta c="#fff" swipe="جواب تست" />
  </Stage>
);
