import React from "react";
import { ArrowLeft, BookmarkIcon, BUTTER, Check, Col, CREAM, Cross, FitText, Glyph, GlyphKind, HeartIcon, HANDLE, MINT, NovaMark, Paper, Pill, Rule, SendIcon, ShotFrame, SKY, SNOW, Tile, Title, Tone, BrowserWin, YELLOW, BLUE } from "./kit";

/** Editorial-minimal family (grid paper, thin frame, 01/06 counter, Save) — 8 scenarios. */

type Base = { index: number; total: number };
const H1: React.FC<{ lines: string[]; hl: string[]; tone: Tone; max?: number }> = ({ lines, hl, tone, max = 96 }) => (
  <>
    <Title lines={lines} highlight={hl} max={max} color={tone.ink} lineHeight={1.34} />
    <Rule color={tone.accent} />
  </>
);

/* ---------- E1: معرفی ابزار با اسکرین‌شات سایت ---------- */
export type EdToolProps = Base & { headline: string[]; highlight: string[]; body: string[]; url: string; tools: { name: string; tag: string; kind: GlyphKind; c1: string; c2: string }[] };
export const EdTool: React.FC<EdToolProps> = ({ index, total, headline, highlight, body, url, tools }) => (
  <Paper tone={CREAM} index={index} total={total}>
    <Col gap={20}>
      <H1 lines={headline} hl={highlight} tone={CREAM} max={86} />
      <FitText lines={body} width={820} max={32} color={CREAM.ink} align="center" lineHeight={1.7} />
      <ShotFrame tone={CREAM} style={{ flex: 1, marginTop: 6 }}>
        <BrowserWin url={url} style={{ height: "100%", borderRadius: 0, boxShadow: "none" }}>
          <div dir="rtl" style={{ padding: "22px 26px", display: "flex", flexDirection: "column", gap: 18, height: "100%", boxSizing: "border-box" }}>
            <div style={{ height: 56, flexShrink: 0, borderRadius: 28, background: "#F2F5FC", display: "flex", alignItems: "center", padding: "0 26px", fontSize: 25, color: "#7B88A8", fontWeight: 600 }}>دنبال چه ابزاری هستی؟</div>
            <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "repeat(2, 1fr)", gap: 16 }}>
              {tools.map((t) => (
                <div key={t.name} style={{ border: "2px solid #E3E9F5", borderRadius: 24, padding: 14, display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "flex-start", background: "#fff", minHeight: 0 }}>
                  <Tile c1={t.c1} c2={t.c2} size={58} glyph={<Glyph kind={t.kind} size={30} />} />
                  <div>
                    <div dir="ltr" style={{ fontSize: 26, fontWeight: 800, color: "#0B101B", textAlign: "right", lineHeight: 1.35 }}>{t.name}</div>
                    <div style={{ fontSize: 20, fontWeight: 600, color: "#7B88A8", lineHeight: 1.4 }}>{t.tag}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </BrowserWin>
      </ShotFrame>
    </Col>
  </Paper>
);

/* ---------- E2: لیست منابع ---------- */
export type EdListProps = Base & { headline: string[]; highlight: string[]; items: { name: string; desc: string }[] };
export const EdList: React.FC<EdListProps> = ({ index, total, headline, highlight, items }) => (
  <Paper tone={SNOW} index={index} total={total} meta="resources">
    <Col gap={18}>
      <H1 lines={headline} hl={highlight} tone={SNOW} max={92} />
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 14, marginTop: 6 }}>
        {items.map((it, i) => (
          <div key={it.name} dir="rtl" style={{ flex: 1, display: "flex", alignItems: "center", gap: 24, padding: "0 28px", border: `2.5px solid ${SNOW.ink}`, borderRadius: 30, background: "#fff", boxShadow: `0 6px 0 ${i === 0 ? BLUE : "rgba(11,16,27,.12)"}` }}>
            <div style={{ width: 66, height: 66, borderRadius: 66, background: i === 0 ? BLUE : SNOW.ink, color: i === 0 ? YELLOW : "#fff", display: "grid", placeItems: "center", fontSize: 34, fontWeight: 800, flexShrink: 0 }}>{["۱", "۲", "۳", "۴", "۵"][i]}</div>
            <div style={{ flex: 1, lineHeight: 1.45 }}>
              <div style={{ fontSize: 36, fontWeight: 800 }}>{it.name}</div>
              <div style={{ fontSize: 26, fontWeight: 500, color: SNOW.soft }}>{it.desc}</div>
            </div>
            <ArrowLeft size={40} color={SNOW.ink} />
          </div>
        ))}
      </div>
    </Col>
  </Paper>
);

/* ---------- E3: نقل‌قول / جمله‌ی ماندگار ---------- */
export type EdQuoteProps = Base & { lines: string[]; highlight: string[]; who: string; sub: string };
export const EdQuote: React.FC<EdQuoteProps> = ({ index, total, lines, highlight, who, sub }) => (
  <Paper tone={BUTTER} index={index} total={total} meta="quote">
    <Col gap={30} style={{ justifyContent: "center" }}>
      <div dir="ltr" style={{ fontFamily: "Edameh", fontSize: 330, lineHeight: 0.7, color: BUTTER.ink, opacity: 0.9, height: 170, textShadow: "0 8px 0 rgba(52,41,12,.12)" }}>“</div>
      <Title lines={lines} highlight={highlight} max={92} color={BUTTER.ink} lineHeight={1.5} />
      <Rule color={BUTTER.ink} w="40%" />
      <div dir="rtl" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
        <NovaMark size={74} />
        <div style={{ lineHeight: 1.5 }}>
          <div style={{ fontSize: 36, fontWeight: 800 }}>{who}</div>
          <div style={{ fontSize: 26, fontWeight: 500, color: BUTTER.soft }}>{sub}</div>
        </div>
      </div>
    </Col>
  </Paper>
);

/* ---------- E4: آمار و عدد ---------- */
export type EdStatsProps = Base & { headline: string[]; highlight: string[]; stats: { n: string; label: string }[]; note: string };
export const EdStats: React.FC<EdStatsProps> = ({ index, total, headline, highlight, stats, note }) => (
  <Paper tone={SKY} index={index} total={total} meta="numbers">
    <Col gap={22}>
      <H1 lines={headline} hl={highlight} tone={SKY} max={96} />
      <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 20, marginTop: 6 }}>
        {stats.map((s, i) => {
          const hot = i === 0;
          return (
            <div key={s.label} dir="rtl" style={{ borderRadius: 36, border: `2.5px solid ${SKY.ink}`, background: hot ? BLUE : "#fff", color: hot ? "#fff" : SKY.ink, padding: "20px 28px", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: hot ? "0 10px 0 #002A80" : "0 8px 0 rgba(11,27,77,.12)" }}>
              <div style={{ fontFamily: "Edameh", fontWeight: 700, fontSize: 168, lineHeight: 1.1, color: hot ? YELLOW : BLUE, textShadow: hot ? "0 5px 0 rgba(0,0,0,.28)" : "0 5px 0 rgba(0,87,255,.15)" }}>{s.n}</div>
              <div style={{ fontSize: 32, fontWeight: 800 }}>{s.label}</div>
            </div>
          );
        })}
      </div>
      <FitText lines={[note]} width={820} max={30} color={SKY.soft} align="center" />
    </Col>
  </Paper>
);

/* ---------- E5: چک‌لیست ذخیره‌کردنی ---------- */
export type EdCheckProps = Base & { headline: string[]; highlight: string[]; items: string[]; done: number; cta: string };
export const EdCheck: React.FC<EdCheckProps> = ({ index, total, headline, highlight, items, done, cta }) => (
  <Paper tone={MINT} index={index} total={total} meta="checklist">
    <Col gap={18}>
      <H1 lines={headline} hl={highlight} tone={MINT} max={94} />
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "space-between", marginTop: 4 }}>
        {items.map((t, i) => (
          <div key={t} dir="rtl" style={{ display: "flex", alignItems: "center", gap: 22, padding: "0 6px 14px", borderBottom: `2.5px dashed ${MINT.frame}` }}>
            <Check size={58} bg={MINT.accent} on={i < done} />
            <span style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.4 }}>{t}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Pill bg={MINT.ink} color="#fff" size={30}>
          <BookmarkIcon size={30} color={YELLOW} />
          {cta}
        </Pill>
      </div>
    </Col>
  </Paper>
);

/* ---------- E6: جدول مقایسه‌ی ۳ ابزار ---------- */
export type EdCompareProps = Base & { headline: string[]; highlight: string[]; cols: string[]; rows: { label: string; v: (boolean | string)[] }[]; win: number; verdict: string };
export const EdCompare: React.FC<EdCompareProps> = ({ index, total, headline, highlight, cols, rows, win, verdict }) => (
  <Paper tone={CREAM} index={index} total={total} meta="compare">
    <Col gap={20}>
      <H1 lines={headline} hl={highlight} tone={CREAM} max={96} />
      <div dir="rtl" style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "1.15fr 1fr 1fr 1fr", gridTemplateRows: `96px repeat(${rows.length}, 1fr)`, columnGap: 12, rowGap: 0, marginTop: 6 }}>
        <div />
        {cols.map((c, ci) => (
          <div key={c} style={{ display: "grid", placeItems: "center" }}>
            <div dir="ltr" style={{ background: ci === win ? BLUE : CREAM.ink, color: ci === win ? YELLOW : "#fff", borderRadius: 24, padding: "12px 0", width: "100%", textAlign: "center", fontSize: 28, fontWeight: 800 }}>{c}</div>
          </div>
        ))}
        {rows.map((r, ri) => (
          <React.Fragment key={r.label}>
            <div style={{ display: "flex", alignItems: "center", fontSize: 31, fontWeight: 800, borderTop: `2.5px solid ${CREAM.frame}` }}>{r.label}</div>
            {r.v.map((v, vi) => (
              <div key={vi} style={{ display: "grid", placeItems: "center", borderTop: `2.5px solid ${CREAM.frame}`, background: vi === win ? "rgba(0,87,255,.09)" : "transparent", borderBottom: ri === rows.length - 1 ? `2.5px solid ${CREAM.frame}` : undefined, fontSize: 27, fontWeight: 800, color: CREAM.ink }}>
                {v === true ? <Check size={46} bg="#12A36B" /> : v === false ? <Cross size={46} /> : v}
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Pill bg={BLUE} color={YELLOW} size={30}>{verdict}</Pill>
      </div>
    </Col>
  </Paper>
);

/* ---------- E7: نقشه‌ی راه / تایم‌لاین ---------- */
export type EdTimelineProps = Base & { headline: string[]; highlight: string[]; steps: { when: string; title: string; desc: string }[] };
export const EdTimeline: React.FC<EdTimelineProps> = ({ index, total, headline, highlight, steps }) => (
  <Paper tone={BUTTER} index={index} total={total} meta="roadmap">
    <Col gap={18}>
      <H1 lines={headline} hl={highlight} tone={BUTTER} max={92} />
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 16, marginTop: 6 }}>
        {steps.map((s, i) => (
          <div key={s.when} dir="rtl" style={{ flex: 1, display: "flex", gap: 24, alignItems: "stretch" }}>
            <div style={{ width: 70, position: "relative", flexShrink: 0 }}>
              <div style={{ position: "absolute", top: i === 0 ? "50%" : -8, bottom: i === steps.length - 1 ? "50%" : -8, left: 33, width: 4, background: BUTTER.ink }} />
              <div style={{ position: "absolute", top: "50%", left: 0, marginTop: -35, width: 70, height: 70, borderRadius: 70, background: i === 0 ? BLUE : "#fff", border: `4px solid ${BUTTER.ink}`, boxSizing: "border-box", display: "grid", placeItems: "center", fontSize: 30, fontWeight: 800, color: i === 0 ? YELLOW : BUTTER.ink }}>{["۱", "۲", "۳", "۴"][i]}</div>
            </div>
            <div style={{ flex: 1, background: BUTTER.card, border: `2.5px solid ${BUTTER.ink}`, borderRadius: 30, padding: "0 30px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 4, boxShadow: "0 6px 0 rgba(52,41,12,.14)" }}>
              <div style={{ fontSize: 25, fontWeight: 800, color: BLUE }}>{s.when}</div>
              <div style={{ fontSize: 38, fontWeight: 800 }}>{s.title}</div>
              <div style={{ fontSize: 27, fontWeight: 500, color: BUTTER.soft }}>{s.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </Col>
  </Paper>
);

/* ---------- E8: اسلاید آخر (ذخیره / ارسال / فالو) ---------- */
export type EdOutroProps = Base & { headline: string[]; highlight: string[]; actions: { title: string; desc: string; kind: "save" | "send" | "follow" }[] };
export const EdOutro: React.FC<EdOutroProps> = ({ index, total, headline, highlight, actions }) => (
  <Paper tone={SKY} index={index} total={total} meta="thanks">
    <Col gap={22}>
      <H1 lines={headline} hl={highlight} tone={SKY} max={100} />
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 20, marginTop: 8 }}>
        {actions.map((a, i) => (
          <div key={a.title} dir="rtl" style={{ flex: 1, display: "flex", alignItems: "center", gap: 28, padding: "0 34px", borderRadius: 40, border: `2.5px solid ${SKY.ink}`, background: i === 2 ? BLUE : "#fff", color: i === 2 ? "#fff" : SKY.ink, boxShadow: i === 2 ? "0 10px 0 #002A80" : "0 8px 0 rgba(11,27,77,.12)" }}>
            <div style={{ width: 112, height: 112, borderRadius: 34, background: i === 2 ? YELLOW : BLUE, display: "grid", placeItems: "center", flexShrink: 0 }}>
              {a.kind === "save" && <BookmarkIcon size={54} color="#fff" />}
              {a.kind === "send" && <SendIcon size={56} color="#fff" />}
              {a.kind === "follow" && <HeartIcon size={56} color={BLUE} />}
            </div>
            <div style={{ lineHeight: 1.5 }}>
              <div style={{ fontSize: 46, fontWeight: 800 }}>{a.title}</div>
              <div style={{ fontSize: 28, fontWeight: 500, opacity: 0.75 }}>{a.desc}</div>
            </div>
          </div>
        ))}
      </div>
      <div dir="ltr" style={{ textAlign: "center", fontSize: 34, fontWeight: 800 }}>@{HANDLE}</div>
    </Col>
  </Paper>
);
