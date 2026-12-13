import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SourceLine, Vignette } from "../parts";
import { theme } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Fallback for the memorial beats: no free-licence photo of the Third Water Tunnel workers memorial exists.
// Names-free, numbers from research.md fact 18 only.

// Faint warm haze that drifts, so the frame is never a dead still.
const Haze: React.FC<{ strength?: number }> = ({ strength = 1 }) => {
  const frame = useCurrentFrame();
  const x = 50 + Math.sin(frame / 90) * 6;
  const y = 58 + Math.cos(frame / 120) * 4;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 55% 45% at ${x}% ${y}%, rgba(201,162,107,${0.10 * strength}) 0%, rgba(201,162,107,0) 70%)`,
      }}
    />
  );
};

// B26, 21 s. "More than twenty workers" / "died building City Tunnel No. 3", then the two records.
export const Ep001Memorial: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const push = interpolate(frame, [0, durationInFrames], [1, 1.07]);
  const head = spring({ frame: frame - 15, fps, config: { damping: 200 }, durationInFrames: 45 });
  const rule = interpolate(frame, [40, 85], [0, 220], clamp);
  const rec = (from: number) => spring({ frame: frame - from, fps, config: { damping: 200 }, durationInFrames: 40 });
  const records = [
    { year: "1998", text: "Mayor's Office honors 24 workers", from: 300 },
    { year: "2000", text: "Department of Environmental Protection commemorates 23", from: 375 },
  ];
  const out = interpolate(frame, [durationInFrames - 20, durationInFrames], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "#050709", fontFamily: theme.font, color: theme.white, opacity: out }}>
      <Haze />
      <AbsoluteFill style={{ transform: `scale(${push})`, alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", opacity: head, transform: `translateY(${(1 - head) * 16}px)`, marginTop: -120 }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: 0.5 }}>More than twenty workers</div>
          <div style={{ height: 3, width: rule, background: theme.sepia, margin: "26px auto" }} />
          <div style={{ fontSize: 44, color: theme.dim }}>died building City Tunnel No. 3</div>
        </div>
        <div style={{ position: "absolute", top: 640, display: "flex", gap: 120 }}>
          {records.map((r) => {
            const p = rec(r.from);
            return (
              <div key={r.year} style={{ opacity: p, transform: `translateY(${(1 - p) * 12}px)`, textAlign: "center", width: 560 }}>
                <div style={{ fontSize: 46, fontWeight: 700, color: theme.sepia }}>{r.year}</div>
                <div style={{ fontSize: 30, color: theme.dim, marginTop: 8 }}>{r.text}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <Vignette />
      <SourceLine text="Sources: NYC Mayor's Office press release 389-98 (1998); NYC DEP press release 00-54 (2000)" />
    </AbsoluteFill>
  );
};

// B27, 8 s. No text: one miner's-lamp glow in the dark, slow push-in, light breathing.
export const Ep001MemorialHold: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(frame, [0, durationInFrames], [1, 1.12]);
  const fadeIn = interpolate(frame, [0, 30], [0, 1], clamp);
  const fadeOut = interpolate(frame, [durationInFrames - 20, durationInFrames], [1, 0], clamp);
  const breathe = 0.85 + 0.15 * Math.sin(frame / 22);
  return (
    <AbsoluteFill style={{ background: "#030405", opacity: fadeIn * fadeOut }}>
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <Haze strength={0.6} />
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 52%, rgba(255,214,160,${0.95 * breathe}) 0px, rgba(255,190,120,${0.45 * breathe}) 10px, rgba(201,162,107,${0.16 * breathe}) 70px, rgba(201,162,107,0) 260px)`,
          }}
        />
      </AbsoluteFill>
      <Vignette />
    </AbsoluteFill>
  );
};
