// SubscribeBanner: transparent overlay (from batch 2). A white pill with channel name, like, SUBSCRIBE -> SUBSCRIBED
// and the bell, clicked in turn by a cursor, with a mouse-click sound on each click.
// Idea from the Mixkit template "YouTube channel banner with buttons" (mixkit.co item 302, free Mixkit licence);
// drawn here in our own code, Inter instead of SF Pro (not licensed for this use). Icons: Material Icons (Apache 2.0).
// Sound: Mouse_Click.aif from that Mixkit item, as public/sfx/mouse_click.wav (not in git; on Drive
// TheLastShift/library/sfx/, copied in by notebook B). Composition ids end in "-ovl": render_folder.mjs renders
// them as ProRes 4444 .mov with alpha and sound; rough_cut.py lays them over a beat ("ovl" in plan.json).
// Rule (CLAUDE.md): never before the payoff. Use once per episode, after the payoff, on calm footage.
import React from "react";
import { AbsoluteFill, Audio, Composition, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FPS, H, W } from "../theme";
import { clamp, ease } from "./look";

export type SubscribeBannerProps = { channel: string; sub?: string; sfx?: boolean };

export const BANNER_FRAMES = 180;            // 6 s at 30 fps
const CLICK = { like: 42, sub: 66, bell: 90 }; // frames of the three clicks
const L = 140, TOP = 820, PW = 800, PH = 120;  // pill: left, top, width, height (1920x1080)
const X = { like: L + 455, sub: L + 520, bell: L + 735 }; // icon / button left edges
const CY = TOP + PH / 2;
const FONT = "'Inter', 'Segoe UI', Arial, sans-serif";

const THUMB = "M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z";
const BELL = "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z";
const BELL_OUT = "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z";
const ARROW = "M3 2 L3 21 L8 16.5 L11.2 23.5 L14.2 22.2 L11 15.3 L17.5 15.3 Z";

const Icon: React.FC<{ d: string; size: number; color: string; style?: React.CSSProperties }> = ({ d, size, color, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={style}><path d={d} fill={color} /></svg>
);

// a small press: 1 -> 0.86 -> 1 around frame f
const press = (frame: number, f: number) => interpolate(frame, [f - 2, f, f + 6], [1, 0.86, 1], clamp);

export const SubscribeBanner: React.FC<SubscribeBannerProps> = ({ channel, sub = "", sfx = true }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const inn = spring({ frame, fps, config: { damping: 15, mass: 0.7 } });
  const out = interpolate(frame, [durationInFrames - 22, durationInFrames - 4], [0, 1], { ...clamp, easing: ease });
  const width = interpolate(inn, [0, 1], [PH, PW]);
  const txt = interpolate(frame, [10, 24], [0, 1], { ...clamp, easing: ease });
  const liked = frame >= CLICK.like, subbed = frame >= CLICK.sub, rung = frame >= CLICK.bell;
  const bellRot = rung ? 18 * Math.sin((frame - CLICK.bell) * 0.9) * Math.exp(-(frame - CLICK.bell) / 9) : 0;

  // cursor path: enters from lower right, visits like -> subscribe -> bell, then leaves
  const keys = [24, CLICK.like - 4, CLICK.like + 6, CLICK.sub - 4, CLICK.sub + 6, CLICK.bell - 4, CLICK.bell + 8, 124];
  const cx = interpolate(frame, keys, [L + 980, X.like + 22, X.like + 22, X.sub + 110, X.sub + 110, X.bell + 22, X.bell + 22, L + 1000], { ...clamp, easing: ease });
  const cy = interpolate(frame, keys, [TOP + 230, CY, CY, CY, CY, CY, CY, TOP + 240], { ...clamp, easing: ease });
  const cOp = interpolate(frame, [22, 30, 112, 124], [0, 1, 1, 0], clamp);
  const cScale = Math.min(press(frame, CLICK.like), press(frame, CLICK.sub), press(frame, CLICK.bell));

  return (
    <AbsoluteFill style={{ fontFamily: FONT, opacity: 1 - out, transform: `translateY(${out * 30}px)` }}>
      <div style={{ position: "absolute", left: L, top: TOP, width, height: PH, borderRadius: PH / 2, background: "#ffffff",
        boxShadow: "0 10px 34px rgba(0,0,0,0.35)", overflow: "hidden", transform: `scale(${0.85 + 0.15 * inn})`, transformOrigin: "left center" }}>
        <div style={{ position: "absolute", left: 50, top: sub ? 24 : 36, opacity: txt, transform: `translateX(${(1 - txt) * -16}px)`, whiteSpace: "nowrap" }}>
          <div style={{ fontSize: 40, fontWeight: 700, color: "#0f0f0f", lineHeight: 1.1 }}>{channel}</div>
          {sub ? <div style={{ fontSize: 22, color: "#606060", marginTop: 4 }}>{sub}</div> : null}
        </div>
      </div>
      <div style={{ position: "absolute", inset: 0, opacity: txt }}>
        <Icon d={THUMB} size={44} color={liked ? "#065fd4" : "#3ea6ff"}
          style={{ position: "absolute", left: X.like, top: CY - 24, transform: `scale(${press(frame, CLICK.like) * (liked ? 1.08 : 1)})` }} />
        <div style={{ position: "absolute", left: X.sub, top: CY - 30, width: 200, height: 60, borderRadius: 30,
          background: subbed ? "#e5e5e5" : "#cc0000", color: subbed ? "#606060" : "#ffffff", fontSize: 22, fontWeight: 700,
          letterSpacing: 0.6, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${press(frame, CLICK.sub)})` }}>
          {subbed ? "SUBSCRIBED" : "SUBSCRIBE"}
        </div>
        <Icon d={rung ? BELL : BELL_OUT} size={44} color="#0f0f0f"
          style={{ position: "absolute", left: X.bell, top: CY - 22, transform: `rotate(${bellRot}deg) scale(${press(frame, CLICK.bell)})`, transformOrigin: "50% 10%" }} />
      </div>
      <svg width={40} height={40} viewBox="0 0 24 24" style={{ position: "absolute", left: cx, top: cy, opacity: cOp * (1 - out),
        transform: `scale(${cScale})`, transformOrigin: "10% 5%", filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.45))" }}>
        <path d={ARROW} fill="#ffffff" stroke="#000000" strokeWidth={1.4} strokeLinejoin="round" />
      </svg>
      {sfx ? Object.values(CLICK).map((f) => (
        <Sequence key={f} from={f - 1} durationInFrames={20}><Audio src={staticFile("sfx/mouse_click.wav")} volume={0.8} /></Sequence>
      )) : null}
    </AbsoluteFill>
  );
};

// One per episode, e.g. <SubscribeOverlay ep="ep001" /> in that episode's scenes.tsx -> "ep001-subscribe-ovl".
// Appears right after the 15-second narration hook (~00:15).
export const SubscribeOverlay: React.FC<{ ep: string; channel?: string; sub?: string }> = ({ ep, channel = "Theory Deep", sub = "@theorydeep" }) => (
  <Composition id={`${ep}-subscribe-ovl`} component={SubscribeBanner} defaultProps={{ channel, sub }}
    durationInFrames={BANNER_FRAMES} fps={FPS} width={W} height={H} />
);
