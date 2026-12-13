// Batch-2 documentary grammar (owner, 2026-12-12; our own code): EvidenceBoard, Hud (footage overlay), StrikeFact.
// Scans come from public-domain / CC pages: rows R01, R02... in the episode's sources.md, downloaded with the footage;
// notebook B copies footage/raw/R*.jpg to public/<ep>/ (src "ep009/R01.jpg"). http URLs work too, but Wikimedia
// rate-limits (429) image requests at render time, so prefer the R rows. Never AI plates, never fake newspaper mastheads.
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Finish, Source, clamp, ease } from "./look";
import { theme } from "../theme";

const T: React.CSSProperties = { fontFamily: theme.font, color: theme.white };
const fade = (f: number, from: number, len = 18) => interpolate(f, [from, from + len], [0, 1], { ...clamp, easing: ease });
const url = (s: string) => (s.startsWith("http") ? s : staticFile(s));

// ---------- EvidenceBoard ----------
// Scans pinned on a surface. The camera pushes toward `focus` (an item index). On the focus item: a highlighter sweep
// over a box (fractions of the item: x, y, w, h), an optional magnifier lift of another box, and a year stamp.
export type BoardItem = { src: string; x: number; y: number; w: number; ar?: number; rot?: number; caption?: string; from?: number }; // ar = height / width (default 1.3, a page)
export type Box = { x: number; y: number; w: number; h: number };
export type EvidenceBoardProps = {
  surface?: "cork" | "slate" | "paper" | "desk";
  items: BoardItem[];
  focus?: number;
  highlight?: Box & { from?: number; color?: string };
  magnify?: Box & { from?: number; scale?: number };
  stamp?: { text: string; from?: number };
  title?: string;
  source: string;
};

const SURFACE: Record<string, string> = {
  cork: "radial-gradient(circle at 30% 30%, #7a5a3a, #4d3622 75%)",
  slate: "radial-gradient(circle at 40% 30%, #2f3b44, #141b21 80%)",
  paper: "radial-gradient(circle at 50% 40%, #d8ccb2, #9c8f74 85%)",
  desk: "linear-gradient(160deg, #3a2a1e, #1c140e)",
};

export const EvidenceBoard: React.FC<EvidenceBoardProps> = ({ surface = "cork", items, focus = 0, highlight, magnify, stamp, title, source }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const it = items[focus];
  // camera: start wide, push toward the focus item
  const k = interpolate(f, [10, Math.min(durationInFrames, 150)], [0, 1], { ...clamp, easing: ease });
  const zoom = 1 + 0.55 * k;
  const fx = it.x + it.w / 2, fy = it.y + it.w * (it.ar ?? 1.3) / 2;
  const tx = (960 - fx) * k * 0.9, ty = (540 - fy) * k * 0.9;
  const hl = highlight ? interpolate(f, [highlight.from ?? 60, (highlight.from ?? 60) + 20], [0, 1], { ...clamp, easing: ease }) : 0;
  const mg = magnify ? spring({ frame: f - (magnify.from ?? 100), fps, config: { damping: 14 } }) : 0;
  const st = stamp ? spring({ frame: f - (stamp.from ?? 40), fps, config: { damping: 9, mass: 0.6 } }) : 0;
  return (
    <AbsoluteFill style={{ background: SURFACE[surface], ...T, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${tx}px, ${ty}px) scale(${zoom})`, transformOrigin: `${fx}px ${fy}px` }}>
        {items.map((p, i) => {
          const a = fade(f, p.from ?? i * 8, 14);
          return (
            <div key={i} style={{ position: "absolute", left: p.x, top: p.y, width: p.w, height: p.w * (p.ar ?? 1.3), opacity: a,
              transform: `rotate(${p.rot ?? 0}deg) translateY(${(1 - a) * -20}px)`, boxShadow: "0 18px 40px rgba(0,0,0,0.55)", background: "#efe9dc" }}>
              <Img src={url(p.src)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "sepia(0.25) contrast(1.05)" }} />
              <div style={{ position: "absolute", left: "50%", top: -10, width: 22, height: 22, borderRadius: 11, marginLeft: -11,
                background: "radial-gradient(circle at 35% 35%, #e05a47, #8e2418)", boxShadow: "0 3px 6px rgba(0,0,0,0.5)" }} />
              {i === focus && highlight ? (
                <div style={{ position: "absolute", left: `${highlight.x * 100}%`, top: `${highlight.y * 100}%`, width: `${highlight.w * 100 * hl}%`,
                  height: `${highlight.h * 100}%`, background: highlight.color ?? "rgba(255, 221, 64, 0.45)", mixBlendMode: "multiply" }} />
              ) : null}
              {p.caption ? <div style={{ position: "absolute", left: 0, top: "100%", marginTop: 14, width: "130%", fontSize: 22, color: surface === "paper" ? "#2a2218" : theme.dim }}>{p.caption}</div> : null}
            </div>
          );
        })}
      </AbsoluteFill>
      {magnify && mg > 0.01 ? (
        <div style={{ position: "absolute", left: 960 - 520, top: 540 - 150, width: 1040, height: 300, overflow: "hidden", borderRadius: 14,
          border: "3px solid rgba(255,255,255,0.85)", boxShadow: "0 30px 70px rgba(0,0,0,0.6)", opacity: mg, transform: `scale(${0.8 + 0.2 * mg})`, background: "#efe9dc" }}>
          <Img src={url(it.src)} style={{ position: "absolute", width: 1040 / magnify.w, height: (1040 / magnify.w) * (it.ar ?? 1.3),
            left: -magnify.x * (1040 / magnify.w), top: -magnify.y * (1040 / magnify.w) * (it.ar ?? 1.3) + (300 - magnify.h * (1040 / magnify.w) * (it.ar ?? 1.3)) / 2, objectFit: "cover", filter: "sepia(0.2) contrast(1.1)" }} />
        </div>
      ) : null}
      {stamp ? (
        <div style={{ position: "absolute", right: 110, top: 150, padding: "10px 26px", border: `5px solid ${theme.sepia}`, color: theme.sepia,
          fontSize: stamp.text.length > 16 ? 42 : 64, fontWeight: 800, letterSpacing: 4, transform: `rotate(-6deg) scale(${2 - st})`, opacity: Math.min(1, st), background: "rgba(10,14,19,0.35)" }}>{stamp.text}</div>
      ) : null}
      {title ? <div style={{ position: "absolute", left: 80, top: 60, fontSize: 40, fontWeight: 700, textShadow: "0 2px 10px rgba(0,0,0,0.7)", opacity: fade(f, 4) }}>{title}</div> : null}
      <Finish />
      <Source text={source} />
    </AbsoluteFill>
  );
};

// ---------- Hud: transparent overlay for a footage beat (register as "<ep>-bN-ovl"; plan.json "ovl") ----------
// Corner brackets, a kicker + label block, optional gauge (value / max) and a year bar with a marker.
export type HudProps = {
  kicker?: string; label: string; sub?: string;
  gauge?: { label: string; value: number; max: number; unit: string };
  years?: { from: number; to: number; mark: number; text?: string };
  source?: string;
};
export const Hud: React.FC<HudProps> = ({ kicker, label, sub, gauge, years, source }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const out = interpolate(f, [durationInFrames - 15, durationInFrames - 3], [1, 0], clamp);
  const a = fade(f, 6, 16) * out;
  const br = (style: React.CSSProperties) => <div style={{ position: "absolute", width: 70, height: 70, borderColor: theme.teal, borderStyle: "solid", borderWidth: 0, opacity: 0.85, ...style }} />;
  const g = gauge ? interpolate(f, [20, 70], [0, gauge.value / gauge.max], { ...clamp, easing: ease }) : 0;
  const shown = gauge ? Math.round(g * gauge.max * 10) / 10 : 0;
  return (
    <AbsoluteFill style={{ ...T, opacity: a, textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>
      {br({ left: 60, top: 60, borderTopWidth: 3, borderLeftWidth: 3 })}
      {br({ right: 60, top: 60, borderTopWidth: 3, borderRightWidth: 3 })}
      {br({ left: 60, bottom: 60, borderBottomWidth: 3, borderLeftWidth: 3 })}
      {br({ right: 60, bottom: 60, borderBottomWidth: 3, borderRightWidth: 3 })}
      <div style={{ position: "absolute", left: 100, top: 96 }}>
        {kicker ? <div style={{ fontSize: 24, letterSpacing: 5, color: theme.teal }}>{kicker}</div> : null}
        <div style={{ fontSize: 46, fontWeight: 700, marginTop: 6 }}>{label}</div>
        {sub ? <div style={{ fontSize: 28, color: theme.dim, marginTop: 4 }}>{sub}</div> : null}
        {source ? <div style={{ fontSize: 20, color: theme.dim, marginTop: 10 }}>{source}</div> : null}
      </div>
      {gauge ? (
        <div style={{ position: "absolute", right: 110, top: 100, width: 420, textAlign: "right" }}>
          <div style={{ fontSize: 24, letterSpacing: 3, color: theme.dim }}>{gauge.label}</div>
          <div style={{ fontSize: 76, fontWeight: 800, color: theme.teal }}>{shown.toLocaleString("en-US")}<span style={{ fontSize: 34, marginLeft: 8 }}>{gauge.unit}</span></div>
          <div style={{ height: 8, background: "rgba(255,255,255,0.2)", marginTop: 6 }}><div style={{ height: 8, width: `${g * 100}%`, background: theme.teal }} /></div>
        </div>
      ) : null}
      {years ? (() => {
        const p = (years.mark - years.from) / (years.to - years.from);
        const m = fade(f, 25, 30);
        return (
          <div style={{ position: "absolute", left: 160, right: 160, bottom: 120 }}>
            <div style={{ height: 3, background: "rgba(255,255,255,0.45)" }} />
            <div style={{ position: "absolute", left: 0, top: 12, fontSize: 24, color: theme.dim }}>{years.from}</div>
            <div style={{ position: "absolute", right: 0, top: 12, fontSize: 24, color: theme.dim }}>{years.to}</div>
            <div style={{ position: "absolute", left: `${p * 100 * m}%`, top: -12, width: 4, height: 27, background: theme.sepia }} />
            <div style={{ position: "absolute", left: `${p * 100 * m}%`, top: -62, transform: "translateX(-50%)", fontSize: 34, fontWeight: 700, color: theme.sepia, whiteSpace: "nowrap" }}>
              {years.mark}{years.text ? ` · ${years.text}` : ""}</div>
          </div>
        );
      })() : null}
    </AbsoluteFill>
  );
};

// ---------- StrikeFact: the old assumption appears, is struck through, then the fact lands ----------
export const StrikeFact: React.FC<{ kicker?: string; old: string; fact: string; source: string }> = ({ kicker, old, fact, source }) => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [40, 58], [0, 1], { ...clamp, easing: ease });
  const dim = interpolate(f, [58, 75], [1, 0.4], clamp);
  return (
    <AbsoluteFill style={{ background: theme.bg, ...T }}>
      {kicker ? <div style={{ position: "absolute", left: 170, top: 230, fontSize: 30, letterSpacing: 6, color: theme.sepia, opacity: fade(f, 4) }}>{kicker}</div> : null}
      <div style={{ position: "absolute", left: 170, top: 300, width: 1580, fontSize: 60, fontWeight: 700, lineHeight: 1.25, opacity: fade(f, 8) * dim }}>
        <span style={{ position: "relative" }}>{old}
          <span style={{ position: "absolute", left: 0, top: "52%", height: 7, width: `${strike * 100}%`, background: "#c0452b" }} /></span>
      </div>
      <div style={{ position: "absolute", left: 170, top: 600, width: 1580, fontSize: 62, fontWeight: 800, lineHeight: 1.25, color: theme.teal,
        opacity: fade(f, 70, 20), transform: `translateY(${(1 - fade(f, 70, 20)) * 18}px)` }}>{fact}</div>
      <Finish />
      <Source text={source} />
    </AbsoluteFill>
  );
};
