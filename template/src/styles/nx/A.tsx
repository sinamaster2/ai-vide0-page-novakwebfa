import React from "react";
import { Box, BottomMeta, Burst, Card, Chip, Ico, IcoBadge, IsoScene, IB, isoP, NAVY, DEEP, MIDB, SKY, CREAM, Stage, T, Title, TopMeta, SAFE, SAFE_W, BLUE, YELLOW, INK, shade, FitText, DISPLAY_FONT } from "./kit";
import { Clay, Link } from "./Clay";

type HP = { headline?: string[]; highlight?: string[] };

/* n01 — clay figure pulling a chain (white, Palma ref) */
export const N01ClayChain: React.FC<HP> = ({ headline = ["هوش مصنوعی رو", "به ابزارهات وصل کن"], highlight = ["وصل کن"] }) => (
  <Stage bg="radial-gradient(900px 700px at 85% 10%, #E4EEFF 0%, #FFFFFF 60%)">
    <Box x={SAFE.x} y={150} w={SAFE_W}>
      <Title lines={headline} max={112} color={NAVY} highlight={highlight} align="start" />
      <T s={38} c="#5B6B99" style={{ marginTop: 26 }}>با API و چندتا خط کد، تستش کردم؛ نتیجه‌ش جالب بود</T>
      <div style={{ marginTop: 32, display: "flex", justifyContent: "flex-start" }}>
        <Chip bg={BLUE} c={YELLOW} s={36}>ببین چطوری ←</Chip>
      </div>
    </Box>
    <Box x={0} y={0} w={1080} h={1350}>
      <div style={{ position: "absolute", left: 340, top: 790, width: 400, height: 260, background: "radial-gradient(closest-side, rgba(255,212,0,.55), rgba(255,212,0,0))" }} />
      {[0, 1, 2, 3].map((i) => (
        <React.Fragment key={i}>
          <div style={{ position: "absolute", left: 30 + i * 260, top: 885 }}><Link w={200} h={100} /></div>
          <div style={{ position: "absolute", left: 215 + i * 260, top: 900 }}><Link w={90} h={70} rot={0} /></div>
        </React.Fragment>
      ))}
      <Box x={325} y={650}><Clay pose="pull" color={BLUE} width={430} uid="n01" /></Box>
    </Box>
    <Box x={SAFE.x} b={70} w={SAFE_W}>
      <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 14 }}>
          {["globe", "chat", "mail"].map((k) => <IcoBadge key={k} k={k} s={64} bg={NAVY} r={0.5} />)}
        </div>
        <T ltr s={30} w={700} c={NAVY}>novakweb.fa</T>
      </div>
    </Box>
  </Stage>
);

/* n02 — clay figure pushing a giant button (sky) */
export const N02ClayPush: React.FC<HP> = ({ headline = ["یه دکمه بزن،", "بقیه‌ش با AI"], highlight = ["با AI"] }) => (
  <Stage bg="linear-gradient(180deg,#BFD8FF 0%,#EAF3FF 70%,#F7FAFF 100%)">
    <TopMeta c={NAVY} />
    <Box x={SAFE.x} y={190} w={SAFE_W}>
      <Title lines={headline} max={120} color={NAVY} highlight={highlight} align="start" />
      <T s={38} c="#4A5C8E" style={{ marginTop: 22 }}>اتوماسیونی که یه بار می‌سازی و همیشه کار می‌کنه</T>
    </Box>
    <Box x={460} y={1020} w={470} h={90} style={{ borderRadius: 45, background: `linear-gradient(180deg,#0B2A8F,${NAVY})`, boxShadow: "0 30px 40px rgba(0,20,90,.3)" }} />
    <Box x={510} y={810} w={370} h={230} style={{ borderRadius: "185px 185px 36px 36px / 230px 230px 36px 36px", background: `radial-gradient(circle at 35% 25%, #6C9BFF, ${BLUE} 45%, #0036B0)`, boxShadow: "inset 0 -14px 0 rgba(0,0,60,.25), 0 22px 30px rgba(0,30,140,.3)" }}>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", paddingTop: 30 }}>
        <T d s={96} c={YELLOW} style={{ textShadow: "0 5px 0 rgba(0,0,60,.4)" }}>اجرا</T>
      </div>
    </Box>
    {[0, 1, 2].map((i) => <Box key={i} x={440 - i * 4} y={770 + i * 56} w={44 - i * 8} h={8} style={{ background: YELLOW, borderRadius: 8, transform: `rotate(${-24 + i * 24}deg)` }} />)}
    <Box x={30} y={600}><Clay pose="push" color="#FFC400" width={500} uid="n02" /></Box>
    <BottomMeta c={NAVY} swipe="ادامه" />
  </Stage>
);

/* n03 — clay figure lifting a glowing bulb (cream) */
export const N03ClayBulb: React.FC<HP> = ({ headline = ["ایده تو سرته؟", "پرامپتش رو AI می‌سازه"], highlight = ["پرامپتش"] }) => (
  <Stage bg={`radial-gradient(800px 600px at 50% 62%, #FFFBEA 0%, ${CREAM} 100%)`}>
    <Box x={SAFE.x} y={130} w={SAFE_W}>
      <Title lines={headline} max={110} color={NAVY} highlight={highlight} />
    </Box>
    <Box x={0} y={0}>
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * 190 - 5, top: 610 + Math.sin(a) * 190 - 30, width: 10, height: 56, borderRadius: 6, background: YELLOW, transform: `rotate(${(a * 180) / Math.PI + 90}deg)`, opacity: 0.9 }} />;
      })}
      <div style={{ position: "absolute", left: 440, top: 510, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #FFF6B0, #FFD400 55%, #E7A800)", boxShadow: "0 0 90px 30px rgba(255,212,0,.55)" }} />
      <div style={{ position: "absolute", left: 495, top: 698, width: 90, height: 56, borderRadius: "10px 10px 22px 22px", background: "linear-gradient(90deg,#9AA6C2,#E6ECFA,#9AA6C2)" }} />
      <svg style={{ position: "absolute", left: 490, top: 560 }} width={100} height={100} viewBox="0 0 100 100" fill="none" stroke="#C98B00" strokeWidth="5" strokeLinecap="round"><path d="M35 80 V50 Q50 30 65 50 V80" /></svg>
    </Box>
    <Box x={320} y={700}><Clay pose="cheer" color={BLUE} width={440} uid="n03" /></Box>
    <BottomMeta index={3} total={6} />
  </Stage>
);

/* n04 — blue-mono iso scene: desk → crosswalk → goal cube (ref: crosswalk) */
export const N04IsoPath: React.FC<HP> = ({ headline = ["از ایده", "تا اجرا —"] }) => {
  const floor = "#1F62FF";
  const boxes: IB[] = [{ x: 0, y: 0, w: 14, d: 18, h: 0.6, z: -0.6, c: floor, top: "#2B6DFF" }];
  for (let i = 0; i < 7; i++) boxes.push({ x: 5.2, y: 12 - i * 1.7, w: 3.6, d: 0.9, h: 0.12, c: "#FFFFFF", top: "#FFFFFF", cl: "#DCE8FF", cr: "#B8CCF5" });
  // desk
  boxes.push({ x: 1, y: 13, w: 5, d: 2.6, h: 0.35, z: 2.4, c: "#0B3FD1" });
  for (const [lx, ly] of [[1.1, 13.1], [5.5, 13.1], [1.1, 15.3], [5.5, 15.3]]) boxes.push({ x: lx, y: ly, w: 0.35, d: 0.35, h: 2.4, c: "#0A35B0" });
  boxes.push({ x: 1.6, y: 13.9, w: 1.8, d: 0.2, h: 1.5, z: 2.75, c: "#0A2A8A", cl: "#EAF2FF", top: "#9FC0FF" });
  boxes.push({ x: 3.7, y: 13.9, w: 1.8, d: 0.2, h: 1.5, z: 2.75, c: "#0A2A8A", cl: "#CFE0FF", top: "#9FC0FF" });
  boxes.push({ x: 2.5, y: 16.3, w: 1.5, d: 1.5, h: 0.4, z: 1.4, c: "#0A35B0" });
  boxes.push({ x: 3.2, y: 17.6, w: 0.35, d: 0.35, h: 1.4, c: "#0A35B0" });
  // goal
  boxes.push({ x: 5.4, y: 0.2, w: 3.2, d: 3.2, h: 3.4, c: YELLOW, top: "#FFE766" });
  boxes.push({ x: 6.2, y: 3.0, w: 1.6, d: 0.1, h: 1.6, z: 0.9, c: "#fff", cl: "#FFF3B0" });
  return (
    <Stage bg={`linear-gradient(170deg,#0B58FF 0%,#003CCB 100%)`}>
      <TopMeta c="#fff" />
      <Box x={448} y={210} w={560}>
        <Title lines={headline} max={150} color="#fff" shadow="0 6px 0 rgba(0,20,120,.35)" align="start" lineHeight={1.35} />
      </Box>
      <IsoScene boxes={boxes} s={32} ox={470} oy={600} width={1000} height={700} style={{ position: "absolute", left: 0, top: 0 }} />
      <Box x={540} b={150} w={468}>
        <T s={30} c="#fff" style={{ fontWeight: 600, lineHeight: 1.7 }}><span style={{ color: YELLOW }}>**</span> هر روز یه قدم کوچیک بردار</T>
        <T s={30} c="#fff" style={{ fontWeight: 600, lineHeight: 1.7 }}><span style={{ color: YELLOW }}>**</span> کار نصفه‌ت رو بسپار به AI</T>
      </Box>
      <BottomMeta c="#fff" />
    </Stage>
  );
};

/* n05 — field of ID badges: "12 AI tools I hired" (ref: Wesla) */
const STAFF: [string, string, string][] = [
  ["ChatGPT", "نویسنده", "chat"], ["Claude", "برنامه‌نویس", "code"], ["Gemini", "محقق", "search"], ["Midjourney", "طراح", "image"],
  ["Suno", "آهنگساز", "mic"], ["Runway", "تدوینگر", "film"], ["Cursor", "همکار کد", "cpu"], ["Notion AI", "منشی", "doc"],
  ["Perplexity", "پژوهشگر", "globe"], ["ElevenLabs", "گوینده", "mic"], ["Canva AI", "گرافیست", "image"], ["Copilot", "دستیار", "bolt"],
];
export const N05Badges: React.FC<HP> = ({ headline = ["۱۲ تا ابزار AI که", "استخدامشون کردم"], highlight = ["۱۲ تا"] }) => (
  <Stage bg="linear-gradient(180deg,#0A4DFF,#0033B5)">
    <Box x={SAFE.x} y={96} w={SAFE_W}>
      <Title lines={headline} max={104} color="#fff" highlight={highlight} variant="outline" shadow="0 5px 0 rgba(0,20,120,.35)" />
    </Box>
    {STAFF.map(([name, role, ico], i) => {
      const r = Math.floor(i / 4), c = i % 4;
      const x = 20 + c * 262 + (r % 2) * 130 - 30;
      const y = 410 + r * 275;
      const hero = i === 1;
      const bg = hero ? YELLOW : "#2E6FFF";
      return (
        <div key={i} style={{ position: "absolute", left: x, top: y, width: 232, height: 255, borderRadius: 30, background: bg, boxShadow: `0 12px 0 ${hero ? "#C9A200" : "#0A2E9E"}, 0 28px 34px rgba(0,10,90,.35)`, border: `3px solid ${hero ? "#FFF0A0" : "rgba(255,255,255,.28)"}`, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", padding: "16px 14px", gap: 8, opacity: r === 2 ? 0.92 : 1 }}>
          <div style={{ width: 70, height: 14, borderRadius: 8, background: "rgba(0,10,80,.45)" }} />
          <div style={{ width: 84, height: 84, borderRadius: "50%", background: hero ? NAVY : "#fff", display: "grid", placeItems: "center" }}><Ico k={ico} s={44} c={hero ? YELLOW : BLUE} /></div>
          <T ltr s={28} w={800} c={hero ? NAVY : "#fff"} lh={1.2} a="center">{name}</T>
          <Chip bg={hero ? NAVY : "#fff"} c={hero ? YELLOW : BLUE} s={22}>{role}</Chip>
        </div>
      );
    })}
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 120, background: "linear-gradient(180deg,rgba(0,40,170,0),#0033B5 70%)" }} />
    <BottomMeta c="#fff" swipe="کدوم بهتره؟" />
  </Stage>
);

/* n06 — iso server racks, local AI */
export const N06IsoServers: React.FC<HP> = ({ headline = ["هوش مصنوعیِ لوکال،", "بدون اینترنت و اشتراک"], highlight = ["لوکال"] }) => {
  const boxes: IB[] = [{ x: -1, y: -1, w: 16, d: 11, h: 0.5, z: -0.5, c: "#0A2A8A", top: "#123FBF" }];
  const leds: IB[] = [];
  [[1, 5, "#2F6BFF", 6], [5.4, 3.4, "#1B55F0", 8], [9.8, 5, "#2F6BFF", 5]].forEach(([x, y, c, n], ri) => {
    for (let k = 0; k < (n as number); k++) {
      boxes.push({ x: x as number, y: y as number, w: 3.2, d: 3.2, h: 0.95, z: k * 1, c: c as string, top: shade(c as string, 1.35), cl: k % 2 ? "#1B4EE0" : "#2862FF" });
      leds.push({ x: (x as number) + 0.4, y: (y as number) + 3.2, w: 0.35, d: 0.06, h: 0.2, z: k * 1 + 0.4, c: k === 2 && ri === 1 ? YELLOW : "#7EF3FF", cl: k === 2 && ri === 1 ? YELLOW : "#7EF3FF" });
      leds.push({ x: (x as number) + 1.0, y: (y as number) + 3.2, w: 1.8, d: 0.06, h: 0.12, z: k * 1 + 0.45, c: "#0B2A94", cl: "#0B2A94" });
    }
  });
  return (
    <Stage bg={`radial-gradient(900px 700px at 50% 60%, #0E3FD0 0%, ${NAVY} 80%)`}>
      <TopMeta c="#fff" />
      <Box x={SAFE.x} y={170} w={SAFE_W}>
        <Title lines={headline} max={100} color="#fff" highlight={highlight} variant="outline" shadow="0 5px 0 rgba(0,0,40,.4)" />
      </Box>
      <IsoScene boxes={[...boxes, ...leds]} s={44} ox={640} oy={600} width={1000} height={700} style={{ position: "absolute", left: 0, top: 0 }} />
      <Box x={SAFE.x} b={170} w={SAFE_W}>
        <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
          {["رایگان", "خصوصی", "آفلاین"].map((t) => <Chip key={t} bg="rgba(255,255,255,.14)" c="#fff" s={32} border="2px solid rgba(255,255,255,.4)"><Ico k="check" s={30} c={YELLOW} sw={3.2} />{t}</Chip>)}
        </div>
      </Box>
      <BottomMeta c="#fff" index={2} total={6} />
    </Stage>
  );
};

/* n07 — iso 3D bar chart on a light platform */
export const N07IsoBars: React.FC<HP> = ({ headline = ["کدوم مدل", "بیشتر امتیاز گرفت؟"], highlight = ["بیشتر امتیاز"] }) => {
  const data: [string, number, string][] = [["مدل A", 6.4, "#4F86FF"], ["مدل B", 8.6, "#4F86FF"], ["مدل C", 7.2, "#4F86FF"], ["مدل D", 9.4, YELLOW], ["مدل E", 4.8, "#4F86FF"]];
  const s = 44, ox = 400, oy = 760;
  const boxes: IB[] = [{ x: -1, y: 0.8, w: 14.4, d: 5.4, h: 0.6, z: -0.6, c: "#CFE0FF", top: "#E8F0FF" }];
  data.forEach(([, v, c], i) => boxes.push({ x: i * 2.6, y: 2.2, w: 1.8, d: 1.8, h: v * 0.62, c, top: shade(c, 1.28) }));
  return (
    <Stage bg="linear-gradient(180deg,#F4F8FF,#DDE9FF)">
      <TopMeta c={NAVY} />
      <Box x={SAFE.x} y={170} w={SAFE_W}>
        <Title lines={headline} max={110} color={NAVY} highlight={highlight} align="start" />
      </Box>
      <IsoScene boxes={boxes} s={s} ox={ox} oy={oy} width={1000} height={900} style={{ position: "absolute", left: 0, top: 0 }} />
      {data.map(([n, v, c], i) => {
        const [px, py] = isoP(i * 2.6 + 0.9, 3.1, v * 0.62, s);
        const win = c === YELLOW;
        return (
          <div key={n} style={{ position: "absolute", left: ox + px - 52, top: oy + py - 104, width: 104, textAlign: "center" }}>
            <Card pad={6} r={20} bg={win ? NAVY : "#fff"} shadow="0 6px 0 rgba(0,30,120,.14)" style={{ width: 104 }}>
              <T d s={38} c={win ? YELLOW : BLUE} lh={1.1} a="center">{String(v).replace(".", "٫").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d])}</T>
              <T s={18} c={win ? "#fff" : "#5B6B99"} a="center" lh={1.3}>{n}</T>
            </Card>
          </div>
        );
      })}
      <Box x={SAFE.x} b={150} w={SAFE_W}><T s={30} c="#4A5C8E" a="right">امتیاز از ۱۰، با ۵ تا سؤال یکسان</T></Box>
      <BottomMeta c={NAVY} index={4} total={6} />
    </Stage>
  );
};

/* n08 — iso conveyor: one prompt, ten outputs */
export const N08IsoConveyor: React.FC<HP> = ({ headline = ["یه پرامپت،", "۱۰ تا خروجی"], highlight = ["۱۰ تا"] }) => {
  const boxes: IB[] = [];
  boxes.push({ x: 4, y: 0, w: 3.6, d: 14, h: 0.9, c: "#0B2D9A", top: "#16389F" });
  boxes.push({ x: 3.8, y: 0, w: 0.3, d: 14, h: 1.3, c: "#4F86FF" });
  boxes.push({ x: 7.5, y: 0, w: 0.3, d: 14, h: 1.3, c: "#4F86FF" });
  [11.5, 9, 6.5].forEach((y) => boxes.push({ x: 4.9, y, w: 1.8, d: 1.8, h: 1.6, z: 0.9, c: "#FFFFFF", top: "#FFFFFF", cl: "#E6EEFF", cr: "#B6C9F5" }));
  boxes.push({ x: 4.9, y: 3.8, w: 1.8, d: 1.8, h: 1.6, z: 0.9, c: YELLOW, top: "#FFE766" });
  boxes.push({ x: 3.2, y: -4.6, w: 5.2, d: 4.4, h: 5, z: 0, c: "#2B6BFF", top: "#6C9BFF" });
  boxes.push({ x: 4.2, y: -0.2, w: 3.2, d: 0.1, h: 2.4, z: 0.6, c: "#041A66", cl: "#041A66" });
  return (
    <Stage bg="linear-gradient(165deg,#0B55FF,#00279A)">
      <TopMeta c="#fff" />
      <Box x={SAFE.x} y={170} w={SAFE_W}>
        <Title lines={headline} max={140} color="#fff" highlight={highlight} variant="outline" shadow="0 6px 0 rgba(0,10,90,.4)" align="start" lineHeight={1.35} />
      </Box>
      <IsoScene boxes={boxes} s={34} ox={330} oy={860} width={1000} height={700} style={{ position: "absolute", left: 0, top: 0 }} />
      <Box x={560} y={1010} w={448}><Card pad={22} r={28}><T s={30} w={700} c={NAVY}>پرامپت یکی بود، خروجی‌ها متفاوت</T><T s={24} c="#5B6B99">ببین کدوم‌شون به دردت می‌خوره</T></Card></Box>
      <BottomMeta c="#fff" swipe="ادامه" />
    </Stage>
  );
};
