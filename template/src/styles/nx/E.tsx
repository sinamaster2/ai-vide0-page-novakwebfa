import React from "react";
import { Box, BottomMeta, Burst, Card, Chip, Ico, IcoBadge, Stage, T, Title, TopMeta, SAFE, SAFE_W, BLUE, BLUE_DARK, YELLOW, NAVY, CREAM, SKY, shade, NovaMark, DISPLAY_FONT, FONT, FitText, Check, Cross } from "./kit";

type HP = { headline?: string[]; highlight?: string[] };

/* n33 — Notes-app style prompt paper */
export const N33NotesPrompt: React.FC<HP> = ({ headline = ["پرامپتش رو", "کپی کن و تست کن"], highlight = ["کپی کن"] }) => (
  <Stage bg="linear-gradient(180deg,#E9EEF8,#D5DEF0)">
    <TopMeta c={NAVY} />
    <Box x={SAFE.x} y={160} w={SAFE_W}><Title lines={headline} max={96} color={NAVY} highlight={highlight} shadow="none" align="start" /></Box>
    <Box x={SAFE.x} y={500} w={SAFE_W} h={620} style={{ background: "#FFF3B8", borderRadius: 44, boxShadow: "0 40px 60px rgba(10,30,100,.22)", overflow: "hidden", transform: "rotate(-1.5deg)" }}>
      <div style={{ height: 92, background: "#FFE066", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px", direction: "ltr" }}>
        <div style={{ display: "flex", gap: 12 }}>{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 22, height: 22, borderRadius: 22, background: c }} />)}</div>
        <T s={30} w={800} c="#7A6200">پرامپت نهایی</T>
        <Ico k="copy" s={34} c="#7A6200" />
      </div>
      {Array.from({ length: 11 }, (_, i) => <div key={i} style={{ position: "absolute", left: 30, right: 30, top: 190 + i * 50, height: 2, background: "rgba(150,110,0,.22)" }} />)}
      <div style={{ position: "absolute", right: 56, left: 40, top: 124 }}>
        <FitText lines={["تو یه ویراستار حرفه‌ای هستی.", "متن زیر رو بخون و:", "۱) غلط‌های نگارشی رو درست کن", "۲) لحنش رو دوستانه‌تر کن", "۳) آخرش یه خلاصه‌ی دو خطی بده", "خروجی رو به فارسی محاوره بنویس."]} width={800} max={38} weight={600} color="#2D2A12" lineHeight={1.7} />
      </div>
    </Box>
    <Box x={SAFE.x} y={1170} w={SAFE_W}>
      <div style={{ display: "flex", justifyContent: "center" }}><Chip bg={BLUE} c="#fff" s={36} style={{ boxShadow: `0 8px 0 ${BLUE_DARK}` }}><Ico k="copy" s={40} c={YELLOW} />اسکرین‌شات بگیر و ذخیره کن</Chip></div>
    </Box>
  </Stage>
);

/* n34 — weak prompt → strong prompt */
export const N34BeforeAfter: React.FC<HP> = ({ headline = ["پرامپت ضعیف", "در برابر قوی"], highlight = ["قوی"] }) => (
  <Stage bg={SKY}>
    <TopMeta c={NAVY} />
    <Box x={SAFE.x} y={150} w={SAFE_W}><Title lines={headline} max={104} color={NAVY} highlight={highlight} shadow="none" /></Box>
    <Box x={SAFE.x} y={440} w={SAFE_W}>
      <Card pad={34} r={40} bg="#fff" border="3px dashed #9AA8CC" shadow="none">
        <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "flex-start" }}><Cross size={52} /><T s={32} w={800} c="#E5423A">ضعیف</T><div style={{ flex: 1 }} /><Chip bg="#EEF1F8" c="#5B6B99" s={26}>۳ از ۱۰</Chip></div>
        <T s={38} w={600} c="#4A5470" style={{ marginTop: 18 }}>«یه عکس خوشگل بساز»</T>
      </Card>
    </Box>
    <Box x={440} y={690}><div style={{ width: 200, height: 82, borderRadius: 41, background: YELLOW, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, boxShadow: "0 8px 0 #C79B00" }}><Ico k="arrow" s={44} c={NAVY} sw={3} style={{ transform: "rotate(90deg)" }} /><T s={26} w={800} c={NAVY}>این ۳ تغییر</T></div></Box>
    <Box x={SAFE.x} y={820} w={SAFE_W}>
      <Card pad={34} r={40} bg={BLUE} shadow={`0 14px 0 ${BLUE_DARK}`}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}><Check size={52} bg={YELLOW} color={NAVY} /><T s={32} w={800} c={YELLOW}>قوی</T><div style={{ flex: 1 }} /><Chip bg="#fff" c={BLUE} s={26}>۹ از ۱۰</Chip></div>
        <FitText lines={["«یه پوستر مینیمال از یه کافه‌ی قدیمی", "تهران، نور گرم عصرگاهی، رنگ‌های", "آبی و زرد، نسبت ۴ به ۵»"]} width={820} max={34} weight={600} color="#fff" lineHeight={1.8} style={{ marginTop: 18 }} />
      </Card>
    </Box>
    <BottomMeta c={NAVY} index={4} total={6} />
  </Stage>
);

/* n35 — automation flow chart */
export const N35Flow: React.FC<HP> = ({ headline = ["اتوماسیون ساده", "تو ۴ قدم"], highlight = ["۴ قدم"] }) => {
  const nodes: [string, string, string, string][] = [["mail", "ایمیل جدید میاد", "شروع", BLUE], ["cpu", "AI خلاصه‌ش می‌کنه", "پردازش", "#6C3DFF"], ["search", "مهم‌ها جدا می‌شن", "فیلتر", "#0097B2"], ["chat", "پیام می‌ره تلگرام", "ارسال", NAVY]];
  return (
    <Stage bg="#F6F9FF" style={{ backgroundImage: "radial-gradient(rgba(0,87,255,.18) 2.5px, transparent 3px)", backgroundSize: "36px 36px" }}>
      <TopMeta c={NAVY} />
      <Box x={SAFE.x} y={160} w={SAFE_W}><Title lines={headline} max={104} color={NAVY} highlight={highlight} shadow="none" align="start" /></Box>
      {nodes.map(([k, t, tag, c], i) => (
        <React.Fragment key={t}>
          <div style={{ position: "absolute", left: i % 2 ? 150 : 72, top: 520 + i * 165, width: 700, height: 128, borderRadius: 36, background: "#fff", boxShadow: "0 10px 0 rgba(0,30,120,.1), 0 24px 30px rgba(0,30,120,.12)", display: "flex", alignItems: "center", gap: 22, padding: "0 26px", direction: "rtl", boxSizing: "border-box", border: i === 1 ? `4px solid ${YELLOW}` : "none" }}>
            <IcoBadge k={k} s={80} bg={c} /><div style={{ flex: 1 }}><T s={34} w={800} c={NAVY} lh={1.4}>{t}</T></div><Chip bg="#EAF1FF" c={BLUE} s={24}>{tag}</Chip>
          </div>
          {i < 3 && <svg width={160} height={60} style={{ position: "absolute", left: 420, top: 648 + i * 165, overflow: "visible" }}><path d={i % 2 ? "M30 0 C30 40 0 20 0 60" : "M0 0 C0 40 60 20 60 60"} stroke={BLUE} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" fill="none" transform={i % 2 ? "translate(0 0)" : "translate(40 0)"} /></svg>}
        </React.Fragment>
      ))}
      <BottomMeta c={NAVY} swipe="آموزش کامل" />
    </Stage>
  );
};

/* n36 — chat bubbles on yellow */
export const N36Bubbles: React.FC<HP> = ({ headline = ["سؤال ساده،", "جواب غیرمنتظره"], highlight = ["غیرمنتظره"] }) => (
  <Stage bg={YELLOW}>
    <svg width={1080} height={1350} style={{ position: "absolute", left: 0, top: 0, opacity: 0.12 }}>{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={80 + i * 120} cy={1250 - (i % 3) * 70} r={46} fill={NAVY} />)}</svg>
    <TopMeta c={NAVY} />
    <Box x={SAFE.x} y={160} w={SAFE_W}><Title lines={headline} max={104} color={NAVY} highlight={highlight} shadow="none" /></Box>
    <Box x={SAFE.x} y={540} w={SAFE_W}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 18, direction: "rtl" }}>
        <div style={{ width: 84, height: 84, borderRadius: 84, background: NAVY, display: "grid", placeItems: "center", flexShrink: 0 }}><Ico k="user" s={46} c="#fff" /></div>
        <div style={{ background: BLUE, borderRadius: "40px 40px 40px 10px", padding: "28px 36px", boxShadow: `0 10px 0 ${BLUE_DARK}` }}><T s={40} w={700} c="#fff" lh={1.6}>اگه یه روز بی‌برق بشیم<br />AI هم خاموش می‌شه؟</T></div>
      </div>
    </Box>
    <Box x={SAFE.x} y={830} w={SAFE_W}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 18, direction: "ltr" }}>
        <div style={{ width: 84, height: 84, borderRadius: 84, background: "#fff", display: "grid", placeItems: "center", flexShrink: 0 }}><NovaMark size={64} /></div>
        <div style={{ background: "#fff", borderRadius: "40px 40px 10px 40px", padding: "28px 36px", boxShadow: "0 10px 0 rgba(7,27,92,.35)" }}><T s={38} w={600} c={NAVY} lh={1.7}>آره، ولی مدل‌های لوکال روی<br />لپ‌تاپ خودت کار می‌کنن؛<br />پس نه کاملاً! 😄</T></div>
      </div>
    </Box>
    <Box x={SAFE.x + 110} y={1160}><div style={{ display: "flex", gap: 12, background: NAVY, borderRadius: 40, padding: "20px 30px" }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 18, height: 18, borderRadius: 18, background: "#fff", opacity: 0.4 + i * 0.3 }} />)}</div></Box>
    <BottomMeta c={NAVY} swipe="ادامه" />
  </Stage>
);

/* n37 — social-post screenshot card */
export const N37PostCard: React.FC<HP> = ({ headline = ["خبر داغ امروز", "از تایم‌لاین"], highlight = ["داغ"] }) => (
  <Stage bg="linear-gradient(170deg,#1260FF,#0A2FA8)">
    <TopMeta c="#fff" />
    <Box x={SAFE.x} y={160} w={SAFE_W}><Title lines={headline} max={100} color="#fff" highlight={highlight} variant="outline" shadow="0 5px 0 rgba(0,10,90,.4)" /></Box>
    <Box x={SAFE.x} y={520} w={SAFE_W} style={{ transform: "rotate(-2deg)" }}>
      <Card pad={34} r={44} shadow="0 18px 0 rgba(0,20,110,.35), 0 40px 60px rgba(0,10,90,.35)">
        <div style={{ display: "flex", alignItems: "center", gap: 18, direction: "ltr" }}>
          <div style={{ width: 90, height: 90, borderRadius: 90, background: NAVY, display: "grid", placeItems: "center" }}><NovaMark size={66} /></div>
          <div><div style={{ display: "flex", alignItems: "center", gap: 8 }}><T ltr s={34} w={800} c={NAVY} lh={1.2}>AI Lab</T><svg width={30} height={30} viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill={BLUE} /><path d="M7 12.5l3.5 3.5L17 9" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg></div><T ltr s={26} c="#7A88AE" lh={1.3}>@ailab · ۲ ساعت پیش</T></div>
        </div>
        <FitText lines={["مدل جدید رسماً معرفی شد؛ سرعتش", "دو برابر و قیمتش نصفه!"]} width={830} max={40} weight={600} color={NAVY} lineHeight={1.7} style={{ marginTop: 20 }} /><T s={30} w={700} c={BLUE}>#هوش_مصنوعی</T>
        <div style={{ marginTop: 18, height: 200, borderRadius: 30, background: "linear-gradient(135deg,#2B6BFF,#0A2FA8)", display: "grid", placeItems: "center", position: "relative", overflow: "hidden" }}>
          <Burst s={190} n={10} fill={YELLOW} inner={0.7}><T d s={74} c={NAVY} a="center" lh={1}>۲×</T></Burst>
        </div>
        <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", marginTop: 24, color: "#7A88AE" }}>
          {[["chat", "۴۲۰"], ["share", "۱٫۲هزار"], ["heart", "۹٫۸هزار"], ["chart", "۲۱۰هزار"]].map(([k, n]) => <div key={k} style={{ display: "flex", gap: 10, alignItems: "center" }}><Ico k={k} s={34} c="#7A88AE" /><T s={26} w={600} c="#7A88AE">{n}</T></div>)}
        </div>
      </Card>
    </Box>
    <BottomMeta c="#fff" swipe="ماجرا چیه؟" />
  </Stage>
);

/* n38 — "ask me" question sticker on a dark scene */
export const N38AskSticker: React.FC<HP> = ({ headline = ["نظر تو چیه؟", "بنویس برام"], highlight = ["بنویس"] }) => (
  <Stage bg={`radial-gradient(600px 500px at 20% 20%, #0E49E0 0%, transparent 70%), radial-gradient(700px 600px at 85% 85%, #FFD40055 0%, transparent 65%), ${NAVY}`}>
    <TopMeta c="#fff" />
    <Box x={SAFE.x} y={170} w={SAFE_W}><Title lines={headline} max={110} color="#fff" highlight={highlight} variant="outline" shadow="0 6px 0 rgba(0,0,40,.45)" /></Box>
    <Box x={110} y={570} w={860}>
      <div style={{ background: "#fff", borderRadius: 56, overflow: "hidden", boxShadow: "0 40px 70px rgba(0,0,30,.55)", transform: "rotate(-2.5deg)" }}>
        <div style={{ background: `linear-gradient(90deg,${BLUE},#4F8BFF)`, padding: "44px 40px", textAlign: "center" }}><T d s={74} c="#fff" a="center" lh={1.3}>سؤال بپرس!</T></div>
        <div style={{ padding: "40px 44px 50px" }}>
          <div style={{ height: 150, borderRadius: 28, background: "#EEF3FF", display: "flex", alignItems: "center", padding: "0 34px", direction: "rtl" }}><T s={36} c="#8A97BD" w={600}>کدوم ابزار رو تست کنم؟</T></div>
          <div style={{ marginTop: 26, height: 86, borderRadius: 43, background: YELLOW, display: "grid", placeItems: "center", boxShadow: "0 8px 0 #C79B00" }}><T s={34} w={800} c={NAVY} a="center">ارسال</T></div>
        </div>
      </div>
    </Box>
    <Box x={SAFE.x} y={1150} w={SAFE_W}>
      <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
        {["Claude", "Gemini", "Cursor"].map((t) => <Chip key={t} bg="rgba(255,255,255,.14)" c="#fff" s={30} border="2px solid rgba(255,255,255,.35)"><span dir="ltr">{t}</span></Chip>)}
      </div>
    </Box>
    <BottomMeta c="#fff" label="Reply in comments" />
  </Stage>
);

/* n39 — bookshelf: resource list */
export const N39Bookshelf: React.FC<HP> = ({ headline = ["۶ منبع برای", "شروع هوش مصنوعی"], highlight = ["۶ منبع"] }) => {
  const books: [string, string, number, string, string][] = [["یادگیری ماشین", BLUE, 560, "#fff", "۱"], ["پرامپت‌نویسی", YELLOW, 470, NAVY, "۲"], ["پایتون سریع", "#fff", 520, NAVY, "۳"], ["مهندسی داده", "#0A2FA8", 590, "#fff", "۴"], ["اخلاق AI", "#7FA3FF", 450, NAVY, "۵"], ["ریاضی برای AI", NAVY, 540, YELLOW, "۶"]];
  return (
    <Stage bg={`linear-gradient(180deg,${SKY},#F2F7FF)`}>
      <TopMeta c={NAVY} />
      <Box x={SAFE.x} y={160} w={SAFE_W}><Title lines={headline} max={104} color={NAVY} highlight={highlight} shadow="none" align="start" /></Box>
      <Box x={SAFE.x} y={400} w={SAFE_W} h={640}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 14, direction: "ltr" }}>
          {books.map(([t, c, h, fg, n], i) => (
            <div key={t} style={{ width: 128, height: h, borderRadius: "14px 14px 6px 6px", background: c, boxShadow: "inset -10px 0 0 rgba(0,0,60,.14), 0 12px 20px rgba(0,30,120,.2)", position: "relative", overflow: "hidden", transform: i === 3 ? "rotate(-4deg) translateX(10px)" : undefined, transformOrigin: "bottom center" }}>
              <div style={{ position: "absolute", top: 26, left: 0, right: 0, textAlign: "center" }}><T d s={44} c={fg} a="center" lh={1}>{n}</T></div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 120, height: 3, background: fg, opacity: 0.4 }} />
              <div style={{ position: "absolute", left: "50%", top: (h + 140) / 2, transform: "translate(-50%,-50%) rotate(-90deg)" }}><T s={34} w={800} c={fg}>{t}</T></div>
            </div>
          ))}
        </div>
      </Box>
      <Box x={40} y={1034} w={1000} h={40} style={{ borderRadius: 14, background: "linear-gradient(180deg,#B98D5B,#8B6232)", boxShadow: "0 24px 30px rgba(60,30,0,.3)" }} />
      <Box x={SAFE.x} y={1130} w={SAFE_W}><T s={32} c="#4A5C8E" a="center">همه‌ی لینک‌ها تو کپشن</T></Box>
      <BottomMeta c={NAVY} index={5} total={6} />
    </Stage>
  );
};

/* n40 — trophy / winner */
export const N40Trophy: React.FC<HP> = ({ headline = ["برنده‌ی تست", "این هفته"], highlight = ["برنده‌ی"] }) => {
  const conf = Array.from({ length: 34 }, (_, i) => ({ x: (i * 197) % 1000 + 30, y: (i * 131) % 900 + 380, r: (i * 53) % 180, c: [YELLOW, "#fff", "#7FA3FF"][i % 3], w: 14 + (i % 4) * 5 }));
  return (
    <Stage bg={`repeating-conic-gradient(from 0deg at 50% 62%, #0F5CFF 0 7.5deg, #0A49DB 7.5deg 15deg)`}>
      <TopMeta c="#fff" />
      <Box x={SAFE.x} y={160} w={SAFE_W}><Title lines={headline} max={116} color="#fff" highlight={highlight} variant="outline" shadow="0 6px 0 rgba(0,10,90,.45)" /></Box>
      {conf.map((c, i) => <div key={i} style={{ position: "absolute", left: c.x, top: c.y, width: c.w, height: c.w * 0.5, background: c.c, transform: `rotate(${c.r}deg)`, borderRadius: 3, opacity: 0.9 }} />)}
      <svg width={560} height={640} viewBox="0 0 280 320" style={{ position: "absolute", left: 260, top: 450, filter: "drop-shadow(0 30px 30px rgba(0,10,80,.45))" }}>
        <defs><linearGradient id="n40g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF3A0" /><stop offset="0.5" stopColor="#FFD400" /><stop offset="1" stopColor="#D49B00" /></linearGradient></defs>
        <path d="M60 30H220V110C220 160 185 190 140 190C95 190 60 160 60 110Z" fill="url(#n40g)" />
        <path d="M60 50H22C22 100 40 130 72 140M220 50H258C258 100 240 130 208 140" stroke="url(#n40g)" strokeWidth={16} fill="none" strokeLinecap="round" />
        <rect x={124} y={188} width={32} height={50} fill="url(#n40g)" />
        <rect x={86} y={236} width={108} height={22} rx={8} fill="url(#n40g)" />
        <rect x={66} y={256} width={148} height={46} rx={10} fill={NAVY} />
        <path d="M140 62l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3z" fill="#FFF8CC" />
        <path d="M80 40V110C80 150 100 168 118 174" stroke="rgba(255,255,255,.55)" strokeWidth={10} fill="none" strokeLinecap="round" />
      </svg>
      <Box x={SAFE.x} y={1120} w={SAFE_W}><div style={{ display: "flex", justifyContent: "center" }}><Chip bg="#fff" c={NAVY} s={46} style={{ boxShadow: "0 10px 0 rgba(0,20,110,.35)" }}><span dir="ltr">Model D</span> · امتیاز ۹٫۴</Chip></div></Box>
      <BottomMeta c="#fff" swipe="چرا برنده شد؟" />
    </Stage>
  );
};
