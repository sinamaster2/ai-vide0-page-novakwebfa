import React from "react";
import { Box, BottomMeta, Burst, Card, Chip, Ico, IcoBadge, Stage, T, Title, TopMeta, SAFE, SAFE_W, BLUE, BLUE_DARK, YELLOW, NAVY, DEEP, SAND, CREAM, shade, NovaMark, FONT, DISPLAY_FONT } from "./kit";
import { Person } from "./Voxel2";

type HP = { headline?: string[]; highlight?: string[] };

/* ---------- shared wrapper: royal-blue monochrome illustration post (ref: Tahaleb) ---------- */
const BG_ILLUS = "linear-gradient(180deg,#2347F2 0%,#1636D4 60%,#0F2AB0 100%)";
const IL = { ink: "#0A1A78", mid: "#2F55FF", lite: "#6F8DFF", pale: "#C9D6FF", y: YELLOW };
const Illus: React.FC<{ headline: string[]; highlight?: string[]; caption?: string; children: React.ReactNode; titleY?: number }> = ({ headline, highlight, caption, children, titleY = 150 }) => (
  <Stage bg={BG_ILLUS}>
    {children}
    <Box x={SAFE.x} y={titleY} w={SAFE_W}>
      <Title lines={headline} max={104} color="#fff" highlight={highlight} variant="outline" shadow="0 5px 0 rgba(0,10,100,.45)" align="start" />
    </Box>
    <Box x={SAFE.x} y={SAFE.top - 20} w={SAFE_W}>
      <div dir="ltr" style={{ display: "flex", alignItems: "center", gap: 12 }}><NovaMark size={46} /><T ltr s={26} w={700} c="#fff">novakweb.fa</T></div>
    </Box>
    {caption && (
      <Box x={SAFE.x} b={72} w={SAFE_W}>
        <div style={{ display: "flex", justifyContent: "center" }}><Chip bg="#fff" c={NAVY} s={32}>{caption}</Chip></div>
      </Box>
    )}
  </Stage>
);

/* n09 — late-night laptop scene */
export const N09NightLaptop: React.FC<HP> = ({ headline = ["گفتم یه پرامپت بنویسم،", "ساعت شد ۳ نصفه‌شب!"], highlight = ["۳ نصفه‌شب"] }) => (
  <Illus headline={headline} highlight={highlight} caption="پرامپت‌نویسی اعتیادآوره">
    <svg width={1080} height={1350} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs><linearGradient id="n9cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFD400" stopOpacity=".55" /><stop offset="1" stopColor="#FFD400" stopOpacity="0" /></linearGradient></defs>
      {/* wall clock */}
      <circle cx={170} cy={520} r={78} fill="#fff" stroke={IL.ink} strokeWidth={8} />
      <path d="M170 520V470M170 520L205 540" stroke={IL.ink} strokeWidth={8} strokeLinecap="round" />
      {/* lamp */}
      <polygon points="820,640 1010,1000 640,1000" fill="url(#n9cone)" />
      <path d="M940 1040V820L880 640" stroke={IL.ink} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M840 640 L930 600 L945 660 L860 690Z" fill={YELLOW} stroke={IL.ink} strokeWidth={8} strokeLinejoin="round" />
      <rect x={900} y={1030} width={90} height={22} rx={10} fill={IL.ink} />
      {/* desk */}
      <rect x={0} y={1040} width={1080} height={310} fill={IL.ink} />
      <rect x={0} y={1040} width={1080} height={26} fill="#2A44D6" />
      {/* laptop */}
      <rect x={250} y={690} width={560} height={350} rx={26} fill="#0C1E8C" stroke={IL.ink} strokeWidth={10} />
      <rect x={278} y={718} width={504} height={294} rx={12} fill="#fff" />
      <rect x={300} y={744} width={300} height={54} rx={20} fill={BLUE} />
      <rect x={440} y={824} width={320} height={80} rx={20} fill={IL.pale} />
      <rect x={462} y={846} width={230} height={14} rx={7} fill={BLUE} /><rect x={462} y={872} width={160} height={14} rx={7} fill={BLUE} />
      <rect x={300} y={926} width={420} height={52} rx={26} fill="#EEF2FF" stroke={IL.lite} strokeWidth={4} />
      <rect x={322} y={946} width={140} height={12} rx={6} fill={BLUE} />
      <polygon points="190,1040 870,1040 920,1090 140,1090" fill={IL.mid} stroke={IL.ink} strokeWidth={8} strokeLinejoin="round" />
      {/* mug */}
      <rect x={90} y={960} width={100} height={110} rx={16} fill="#fff" stroke={IL.ink} strokeWidth={8} />
      <path d="M190 985a34 34 0 0 1 0 64" stroke={IL.ink} strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M120 940q-18-24 0-44M156 940q-18-24 0-44" stroke={IL.pale} strokeWidth={8} fill="none" strokeLinecap="round" />
      {/* books + sticky note */}
      <rect x={60} y={1120} width={300} height={44} rx={8} fill={YELLOW} stroke={IL.ink} strokeWidth={6} />
      <rect x={90} y={1164} width={270} height={44} rx={8} fill={IL.pale} stroke={IL.ink} strokeWidth={6} />
      <g transform="rotate(-6 760 1130)"><rect x={640} y={1065} width={240} height={130} rx={8} fill={YELLOW} /></g>
    </svg>
    <Box x={640} y={1065} w={240} h={130} style={{ transform: "rotate(-6deg)", display: "grid", placeItems: "center" }}><T s={32} w={800} c={NAVY} a="center" lh={1.5}>پرامپت<br />نهایی…؟</T></Box>
  </Illus>
);

/* n10 — arch door: next level */
export const N10ArchDoor: React.FC<HP> = ({ headline = ["یه مرحله‌ی متفاوت", "تو مسیر هوش مصنوعی"], highlight = ["متفاوت"] }) => (
  <Illus headline={headline} highlight={highlight} caption="بزن بریم مرحله‌ی بعد">
    <svg width={1080} height={1350} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs><radialGradient id="n10g" cx="0.5" cy="0.7" r="0.8"><stop offset="0" stopColor="#FFF3A0" /><stop offset="1" stopColor="#FFD400" /></radialGradient></defs>
      {/* cliff */}
      <path d="M0 1000H360L330 1350H0Z" fill={IL.ink} /><path d="M0 1000H360" stroke="#2A44D6" strokeWidth={26} />
      <path d="M720 1000H1080V1350H690Z" fill={IL.ink} /><path d="M720 1000H1080" stroke="#2A44D6" strokeWidth={26} />
      {/* arch */}
      <path d="M690 1000V640a165 165 0 0 0-330 0V1000" fill="url(#n10g)" stroke={IL.ink} strokeWidth={10} transform="translate(0 0)" />
      <path d="M335 1000V640a190 190 0 0 1 380 0V1000H640V640a115 115 0 0 0-230 0V1000Z" fill={IL.mid} stroke={IL.ink} strokeWidth={10} />
      {[740, 820, 900].map((y) => <path key={y} d={`M335 ${y}H410M640 ${y}H715`} stroke={IL.ink} strokeWidth={6} />)}
      <rect x={470} y={440} width={170} height={86} rx={18} fill="#fff" stroke={IL.ink} strokeWidth={8} transform="translate(-85 0)" />
      <text x={470} y={497} fontFamily={DISPLAY_FONT} fontSize={40} fill={NAVY} textAnchor="middle" fontWeight={700}>لِول ۲</text>
      {/* sign + blob */}
      <rect x={70} y={860} width={190} height={92} rx={14} fill="#fff" stroke={IL.ink} strokeWidth={8} />
      <path d="M165 952V1000" stroke={IL.ink} strokeWidth={12} />
      <text x={165} y={916} fontFamily={FONT} fontSize={32} fontWeight={800} fill={NAVY} textAnchor="middle">تو اینجایی</text>
      <g transform="translate(270 770)">
        <path d="M0 230c-10-120 30-190 100-190s110 70 100 190z" fill={YELLOW} stroke={IL.ink} strokeWidth={8} />
        <circle cx={78} cy={110} r={14} fill="#fff" stroke={IL.ink} strokeWidth={5} /><circle cx={130} cy={110} r={14} fill="#fff" stroke={IL.ink} strokeWidth={5} />
        <circle cx={82} cy={112} r={6} fill={IL.ink} /><circle cx={134} cy={112} r={6} fill={IL.ink} />
        <path d="M80 160q26 22 52 0" stroke={IL.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
      <path d="M470 1000q40-30 80 0" stroke={YELLOW} strokeWidth={10} fill="none" strokeDasharray="4 22" strokeLinecap="round" />
    </svg>
  </Illus>
);

/* n11 — robot clones on a conveyor, one stands out */
const Bot: React.FC<{ x: number; y: number; c: string; hero?: boolean }> = ({ x, y, c, hero }) => (
  <g transform={`translate(${x} ${y}) ${hero ? "scale(1.25)" : ""}`}>
    <rect x={-6} y={-150} width={12} height={34} fill={IL.ink} /><circle cy={-156} r={14} fill={hero ? "#fff" : IL.lite} stroke={IL.ink} strokeWidth={6} />
    <rect x={-64} y={-120} width={128} height={96} rx={26} fill={c} stroke={IL.ink} strokeWidth={8} />
    <rect x={-44} y={-100} width={88} height={48} rx={18} fill={IL.ink} />
    <circle cx={-18} cy={-76} r={9} fill={hero ? YELLOW : "#8CF3FF"} /><circle cx={18} cy={-76} r={9} fill={hero ? YELLOW : "#8CF3FF"} />
    <rect x={-48} y={-22} width={96} height={58} rx={16} fill={c} stroke={IL.ink} strokeWidth={8} />
  </g>
);
export const N11CloneBelt: React.FC<HP> = ({ headline = ["پرامپت‌هات شبیه", "بقیه نباشه!"], highlight = ["شبیه"] }) => (
  <Illus headline={headline} highlight={highlight} caption="کپی‌پیست نکن، شخصی‌سازی کن">
    <svg width={1080} height={1350} style={{ position: "absolute", left: 0, top: 0 }}>
      <rect x={0} y={520} width={1080} height={330} fill="#1B38C8" />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={60 + i * 190} y={560} width={110} height={26} rx={6} fill="#2A4BE6" />)}
      <path d="M0 870H1080" stroke={IL.ink} strokeWidth={10} />
      <rect x={0} y={880} width={1080} height={70} fill={IL.mid} stroke={IL.ink} strokeWidth={8} />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={40 + i * 80} cy={915} r={24} fill="#2A44D6" stroke={IL.ink} strokeWidth={6} />)}
      {[110, 330, 550, 770].map((x) => <Bot key={x} x={x} y={870} c={IL.lite} />)}
      <ellipse cx={930} cy={880} rx={140} ry={26} fill="rgba(255,212,0,.35)" />
      <Bot x={930} y={870} c={YELLOW} hero />
    </svg>
    <Box x={72} y={1010}>
      <div style={{ width: 230, height: 230, borderRadius: "50%", border: `8px solid ${YELLOW}`, display: "grid", placeItems: "center", transform: "rotate(-12deg)", boxSizing: "border-box" }}>
        <div style={{ textAlign: "center" }}><T d s={50} c={YELLOW} a="center" lh={1.2}>کپی<br />نکن</T></div>
      </div>
    </Box>
  </Illus>
);

/* n12 — rocket on launch pad */
export const N12RocketPad: React.FC<HP> = ({ headline = ["۳، ۲، ۱ …", "اولین پروژه‌ت رو لانچ کن"], highlight = ["لانچ"] }) => (
  <Illus headline={headline} highlight={highlight} caption="با یه ایده‌ی ساده شروع کن">
    <svg width={1080} height={1350} style={{ position: "absolute", left: 0, top: 0 }}>
      <rect x={0} y={1040} width={1080} height={310} fill={IL.ink} /><rect x={0} y={1040} width={1080} height={22} fill="#2A44D6" />
      <path d="M130 1040V560M130 560H330M130 700H330M130 840H330M130 980H330M330 560V700" stroke={IL.lite} strokeWidth={14} fill="none" opacity={0.65} />
      <path d="M470 1000q70 120 140 0z" fill={YELLOW} />
      <path d="M500 1000q40 60 80 0z" fill="#fff" />
      <g transform="translate(540 440)">
        <path d="M0 0C90 70 110 240 80 430H-80C-110 240 -90 70 0 0Z" fill="#fff" stroke={IL.ink} strokeWidth={10} />
        <path d="M-80 430C-110 240 -90 70 0 0V430Z" fill="#DCE5FF" />
        <circle cy={190} r={52} fill={BLUE} stroke={IL.ink} strokeWidth={10} /><circle cx={-14} cy={176} r={14} fill="#9DB8FF" />
        <path d="M-80 330L-160 450 -80 430Z M80 330L160 450 80 430Z" fill={YELLOW} stroke={IL.ink} strokeWidth={10} strokeLinejoin="round" />
        <rect x={-62} y={430} width={124} height={26} rx={8} fill={IL.ink} />
      </g>
      {[[860, 640, "٣"], [900, 790, "٢"], [860, 940, "١"]].map(([x, y, t]) => <text key={t as string} x={x as number} y={y as number} fontFamily={DISPLAY_FONT} fontSize={84} fill={YELLOW} fontWeight={700} opacity={0.95}>{t}</text>)}
      {[[860, 620], [940, 760], [200, 800], [900, 960]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill="#fff" opacity={0.8} />)}
    </svg>
  </Illus>
);

/* n13 — four-up poster: 4 mini cards, alternating white/blue (ref: Munjiz) */
export const N13FourUp: React.FC = () => {
  const cells: [string, string, string, boolean][] = [["تست نوشتن", "کدوم مدل متن روون‌تری می‌نویسه؟", "doc", true], ["تست کدنویسی", "کی باگ رو زودتر پیدا می‌کنه؟", "code", false], ["تست تصویر", "کدوم عکس طبیعی‌تر درمیاد؟", "image", false], ["تست خبر", "کی خلاصه‌ی دقیق‌تری می‌ده؟", "search", true]];
  return (
    <Stage bg="#fff">
      {cells.map(([t, s, k, white], i) => {
        const c = i % 2, r = Math.floor(i / 2);
        return (
          <div key={i} style={{ position: "absolute", left: c * 540, top: r * 675, width: 540, height: 675, background: white ? "#fff" : "linear-gradient(160deg,#1B63FF,#0038D0)", borderRight: c === 0 ? "2px solid rgba(0,30,120,.08)" : undefined, borderBottom: r === 0 ? "2px solid rgba(0,30,120,.08)" : undefined, boxSizing: "border-box", padding: `${r === 1 ? 180 : 70}px 44px 0` }}>
            <T d s={64} c={white ? NAVY : "#fff"} a="right" lh={1.3}><span style={{ color: white ? BLUE : YELLOW }}>{t.split(" ")[0]}</span> {t.split(" ")[1]}</T>
            <T s={28} c={white ? "#5B6B99" : "rgba(255,255,255,.82)"} style={{ marginTop: 10 }}>{s}</T>
            <div style={{ position: "absolute", left: 270 - 100, bottom: r === 0 ? 120 : 70, width: 200, height: 200, borderRadius: 56, background: white ? "linear-gradient(145deg,#2B6BFF,#0044E0)" : "linear-gradient(145deg,#FFE766,#FFC400)", display: "grid", placeItems: "center", boxShadow: `0 16px 0 ${white ? "#0A2E9E" : "#C79B00"}, 0 36px 40px rgba(0,20,100,.25)`, transform: `rotate(${i % 2 ? 6 : -6}deg)` }}>
              <Ico k={k} s={110} c={white ? YELLOW : NAVY} sw={2} />
            </div>
          </div>
        );
      })}
      <Box x={540 - 125} y={675 - 125}>
        <Burst s={250} n={16} inner={0.84} fill={YELLOW} stroke={NAVY}>
          <div style={{ textAlign: "center" }}><T d s={78} c={NAVY} a="center" lh={1}>۴ تست</T><T s={26} w={800} c={NAVY} a="center" lh={1.3}>تو یه روز</T></div>
        </Burst>
      </Box>
    </Stage>
  );
};

/* n14 — tile wall + frosted title card */
export const N14TileWall: React.FC<HP> = ({ headline = ["۲۰ تا پرامپت آماده", "برای کارهای روزمره"], highlight = ["۲۰ تا"] }) => {
  const icons = ["doc", "code", "image", "mic", "chart", "mail", "film", "search", "bulb", "chat", "globe", "bolt", "cpu", "star", "link", "clock", "lock", "heart", "camera", "gear"];
  return (
    <Stage bg="#1636D4">
      {icons.map((k, i) => {
        const c = i % 4, r = Math.floor(i / 4);
        const y = i === 6;
        return (
          <div key={i} style={{ position: "absolute", left: c * 270, top: r * 270, width: 270, height: 270, boxSizing: "border-box", border: "3px solid rgba(255,255,255,.12)", background: y ? YELLOW : (c + r) % 2 ? "#1F44E6" : "#1A3DDA", display: "grid", placeItems: "center" }}>
            <Ico k={k} s={110} c={y ? NAVY : "rgba(255,255,255,.35)"} sw={1.6} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 72, top: 360, width: 936, height: 560, borderRadius: 56, background: "rgba(255,255,255,.92)", boxShadow: "0 40px 70px rgba(0,10,90,.4)", padding: "64px 56px", boxSizing: "border-box" }}>
        <Title lines={headline} width={820} max={96} color={NAVY} highlight={highlight} />
        <T s={34} c="#4A5C8E" a="center" style={{ marginTop: 28 }}>نوشتن، ایمیل، خلاصه‌سازی، ترجمه و ...</T>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 38 }}><Chip bg={BLUE} c={YELLOW} s={36}>همه‌ش تو اسلایدهای بعدی ←</Chip></div>
      </div>
      <TopMeta c="#fff" />
      <BottomMeta c="#fff" bg="rgba(0,20,110,.6)" index={1} total={7} />
    </Stage>
  );
};

/* n15 — voxel player-card poster (ref: cube football club) */
export const N15VoxelPoster: React.FC = () => (
  <Stage bg="linear-gradient(180deg,#F3E7D5 0%,#E8D6BC 100%)">
    <Box x={SAFE.x} y={96}><div dir="ltr" style={{ display: "flex", alignItems: "center", gap: 14 }}><div style={{ width: 28, height: 28, borderRadius: 28, background: BLUE }} /><T ltr s={28} w={700} c="#3A3025">2025 - 2026</T></div></Box>
    <Box r={SAFE.x} y={90}><T ltr s={26} w={800} c="#3A3025" a="right" lh={1.45}>NOVAK · AI TEST LAB<br /><span style={{ fontWeight: 500, opacity: 0.7 }}>PERSIAN PROMPT LEAGUE</span></T></Box>
    <Box x={250} y={230}><Person u={24} kind="man" pose="down" plate="#FFD43B" edge={BLUE_DARK} /></Box>
    <Box x={SAFE.x} b={150} w={SAFE_W}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div dir="ltr"><T ltr s={38} w={800} c="#3A3025" lh={1.2}>CUBE AI CLUB</T><div style={{ width: 150, height: 8, background: BLUE, margin: "12px 0" }} /><T ltr s={38} w={800} c="#3A3025" lh={1.2}>BEST MODEL</T></div>
        <div><T d s={76} c={BLUE} lh={1.2}>مدل برتر ماه</T><T s={28} c="#6B5B48" w={500}>لیگ تست‌های هوش مصنوعی</T></div>
      </div>
    </Box>
    <Box x={0} b={66} w={1080}><T ltr s={22} w={700} c="rgba(58,48,37,.45)" a="center" style={{ letterSpacing: 8 }}>NOVAKWEB.FA</T></Box>
  </Stage>
);

/* n16 — voxel VS */
export const N16VoxelVS: React.FC = () => (
  <Stage bg="radial-gradient(900px 700px at 50% 55%, #FFFFFF 0%, #DCE9FF 100%)">
    <TopMeta c={NAVY} />
    <Box x={SAFE.x} y={170} w={SAFE_W}><Title lines={["دوئل بزرگ تست:", "کدوم مدل برنده‌ست؟"]} max={104} color={NAVY} highlight={["برنده‌ست"]} /></Box>
    <Box x={30} y={520}><Person u={15} kind="man" pose="point" plate="#FFFFFF" edge={BLUE_DARK} /></Box>
    <Box x={600} y={520}><Person u={15} kind="woman" pose="wave" shirt="#FFD400" trim={BLUE} scarf={BLUE} plate="#FFFFFF" edge="#C79B00" /></Box>
    <Box x={540 - 100} y={640}><Burst s={200} n={12} fill={YELLOW} stroke={NAVY}><T d s={84} c={NAVY} a="center" lh={1}>VS</T></Burst></Box>
    <Box x={72} y={1010}><Card pad={18} r={28} bg={BLUE} shadow={`0 10px 0 ${BLUE_DARK}`} style={{ width: 420 }}><T ltr s={36} w={800} c="#fff" a="center">Model A</T><T s={24} c={YELLOW} a="center">نویسنده‌ی خوش‌قلم</T></Card></Box>
    <Box x={588} y={1010}><Card pad={18} r={28} bg={YELLOW} shadow="0 10px 0 #C79B00" style={{ width: 420 }}><T ltr s={36} w={800} c={NAVY} a="center">Model B</T><T s={24} c={NAVY} a="center">کدنویس دقیق</T></Card></Box>
    <BottomMeta c={NAVY} swipe="نتیجه‌ی تست" />
  </Stage>
);
