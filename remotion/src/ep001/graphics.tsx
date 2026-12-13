import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Callout, SourceLine, Vignette } from "../parts";
import { theme } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// B8 — gravity: mountains down to the city, teal flow drawing downhill. Schematic profile, no heights.
export const Ep001Gravity: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [15, 150], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const ground = "M 0 380 C 300 330 420 360 640 560 S 1100 800 1920 860 L 1920 1080 L 0 1080 Z";
  const flow = "M 120 400 C 420 380 520 450 680 600 S 1150 800 1700 840";
  return (
    <AbsoluteFill style={{ background: theme.bg }}>
      <svg width={1920} height={1080}>
        <path d={ground} fill="#141b23" stroke={theme.grey} strokeWidth={2} />
        <path d={flow} fill="none" stroke={theme.teal} strokeWidth={10} strokeLinecap="round" pathLength={1}
          strokeDasharray={1} strokeDashoffset={1 - draw} />
      </svg>
      <Callout label="Mountain reservoirs" sub="upstate New York" x={120} y={240} from={5} color={theme.sepia} />
      <Callout label="New York City" x={1800} y={690} align="right" from={140} />
      <Callout label="97% by gravity" sub="only 3% must be pumped" x={820} y={160} from={170} />
      <Vignette />
      <SourceLine text="Schematic profile. Source: NYC DEP, History of New York City's Drinking Water" />
    </AbsoluteFill>
  );
};

// B35a — daily use, Gothamist 2021.
export const Ep001Demand: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bars = [
    { label: "1979", value: 1.5, text: "1.5 billion gallons a day", from: 10 },
    { label: "Later", value: 0.981, text: "981 million gallons a day", from: 150 },
  ];
  const maxH = 560;
  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily: theme.font, color: theme.white }}>
      <div style={{ position: "absolute", left: 80, top: 80, fontSize: 60, fontWeight: 700 }}>New York's daily water use</div>
      {bars.map((b, i) => {
        const p = spring({ frame: frame - b.from, fps, config: { damping: 200 } });
        const h = (b.value / 1.5) * maxH * p;
        const x = 520 + i * 520;
        return (
          <div key={b.label}>
            <div style={{ position: "absolute", left: x, top: 900 - h, width: 260, height: h, background: i === 0 ? theme.sepia : theme.teal }} />
            <div style={{ position: "absolute", left: x, top: 920, width: 260, textAlign: "center", fontSize: 40, fontWeight: 700 }}>{b.label}</div>
            <div style={{ position: "absolute", left: x - 70, top: 900 - h - 70, width: 400, textAlign: "center", fontSize: 34, opacity: p }}>{b.text}</div>
          </div>
        );
      })}
      <Vignette />
      <SourceLine text="Source: Gothamist, Nathan Kensinger, Apr 22, 2021" />
    </AbsoluteFill>
  );
};

// B54 — the moving deadline.
const EVENTS = [
  { year: "1954", text: "need recognized", promise: false },
  { year: "1970", text: "construction starts", promise: false },
  { year: "1998", text: "Stage 1 in service", promise: false },
  { year: "2008", text: "promised", promise: true },
  { year: "2013", text: "Manhattan in service", promise: false },
  { year: "2020", text: "promised", promise: true },
  { year: "2026", text: "expected (2021)", promise: true },
  { year: "2032", text: "current target", promise: false },
];

export const Ep001Timeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const step = 70;   // 8 dates across the ~22 s VO of B54
  const lineP = interpolate(frame, [0, step * EVENTS.length], [0, 1], clamp);
  const x0 = 250, x1 = 1670, y = 560;
  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily: theme.font, color: theme.white }}>
      <div style={{ position: "absolute", left: x0, top: y - 1, width: (x1 - x0) * lineP, height: 3, background: theme.grey }} />
      {EVENTS.map((e, i) => {
        const x = x0 + ((x1 - x0) * i) / (EVENTS.length - 1);
        const s = spring({ frame: frame - i * step, fps, config: { damping: 14 } });
        const strike = e.promise ? interpolate(frame, [i * step + 25, i * step + 40], [0, 1], clamp) : 0;
        const col = e.promise ? theme.sepia : i === EVENTS.length - 1 ? theme.teal : theme.white;
        const up = i % 2 === 0;
        return (
          <div key={e.year} style={{ position: "absolute", left: x, top: y, opacity: Math.min(1, s) }}>
            <div style={{ position: "absolute", left: -10, top: -10, width: 20, height: 20, borderRadius: 10, background: col, transform: `scale(${s})` }} />
            <div style={{ position: "absolute", left: -150, width: 300, textAlign: "center", top: up ? -150 : 40 }}>
              <div style={{ fontSize: 52, fontWeight: 700, color: col, position: "relative", display: "inline-block" }}>
                {e.year}
                <div style={{ position: "absolute", left: 0, top: "52%", height: 4, width: `${strike * 100}%`, background: theme.sepia }} />
              </div>
              <div style={{ fontSize: 28, color: theme.dim }}>{e.text}</div>
            </div>
          </div>
        );
      })}
      <Vignette />
      <SourceLine text="Sources: NYC Mayor's Office 1998; NYC DEP 2001, 2010, 2013; Gothamist 2021; DEP testimony, March 2024" />
    </AbsoluteFill>
  );
};
