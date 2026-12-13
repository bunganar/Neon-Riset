// EP001 2D replacements for the former Blender shots (B2, B29, B32, B33, B39, B41, B49, B50, B66).
// Every number on screen is from episodes/ep001/research.md (fact numbers in comments).
import React from "react";
import { AbsoluteFill, Composition, Folder, interpolate, useCurrentFrame } from "remotion";
import { FPS, H, W, theme } from "../theme";
import { CrossSection, depthY } from "../templates/CrossSection";
import { Finish, Leader, Source, clamp, ease, usePush } from "../templates/look";

const base = { fps: FPS, width: W, height: H } as const;
const soilRock = (soil = 60) => [{ fromFt: 0, toFt: soil, kind: "soil" as const }, { fromFt: soil, toFt: 2000, kind: "rock" as const }];

// B2 / B66: the two old tunnels (fact 1, 2). Depths are not to scale, so no gauge.
const OldTunnels: React.FC<{ withT3?: boolean; early?: boolean }> = ({ withT3, early }) => (
  <CrossSection
    maxFt={900} ticks={[]} layers={soilRock()} shafts={[]} city
    tunnels={[
      { kind: "bore", x: 700, ft: 400, r: 50, style: "sepia", from: early ? 5 : 40 },
      { kind: "bore", x: 1250, ft: 600, r: 55, style: "sepia", from: early ? 10 : 60 },
      ...(withT3 ? [{ kind: "bore" as const, x: 1600, ft: 760, r: 60, style: "teal" as const, from: 120 }] : []),
    ]}
    callouts={withT3 ? [
      { ax: 700, aFt: 400, lx: 620, ly: 470, label: "Tunnel 1", sub: "1917", from: 60, side: "left" },
      { ax: 1250, aFt: 600, lx: 1170, ly: 900, label: "Tunnel 2", sub: "1936", from: 80, side: "left" },
      { ax: 1600, aFt: 760, lx: 1560, ly: 470, label: "City Water Tunnel No. 3", sub: "so Tunnels 1 and 2 can be inspected", from: 150, side: "left" },
    ] : [
      { ax: 700, aFt: 400, lx: 620, ly: 470, label: "City Tunnel No. 1", sub: "in service since 1917", from: early ? 150 : 90, side: "left" },
      { ax: 1250, aFt: 600, lx: 1330, ly: 900, label: "City Tunnel No. 2", sub: "in service since 1936", from: early ? 200 : 150 },
    ]}
    source="Schematic, not to scale. Source: NYC DEP press releases 00-54 (2000), 10-45 (2010)"
    sourceFrom={early ? 130 : 0}
  />
);

// B2 opens on the thumbnail frame (THUMB_FRAME, about 0:09.5 in the episode): zoomed on Tunnel 1 with the
// thumbnail text, then pulls back to the full section. The thumbnail is a still of this composition at THUMB_FRAME.
export const THUMB_FRAME = 50;
const ZOOM = { s: 1.5, tx: 0, ty: -100 };        // Tunnel 1 (700, 593) -> about (1050, 790); frame stays covered
const B2: React.FC = () => {
  const frame = useCurrentFrame();
  const back = interpolate(frame, [80, 140], [0, 1], { ...clamp, easing: ease });
  const s = ZOOM.s + (1 - ZOOM.s) * back, tx = ZOOM.tx * (1 - back), ty = ZOOM.ty * (1 - back);
  const text = interpolate(frame, [18, 32, 70, 88], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: theme.bg, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${tx}px, ${ty}px) scale(${s})`, transformOrigin: "0 0" }}>
        <OldTunnels early />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 96, top: 520, opacity: text, fontFamily: theme.font, color: theme.white,
        fontWeight: 800, fontSize: 112, lineHeight: 1.02, letterSpacing: 1, textShadow: "0 4px 24px rgba(0,0,0,0.85)" }}>
        <div>UNINSPECTED</div>
        <div>SINCE <span style={{ borderBottom: `10px solid ${theme.teal}`, paddingBottom: 2 }}>1917</span></div>
      </div>
    </AbsoluteFill>
  );
};
const B66: React.FC = () => <OldTunnels withT3 />;

// B29: Stage 1, 14 supply shafts ("risers") rise to the street (fact 5).
const B29: React.FC = () => (
  <CrossSection
    maxFt={900} ticks={[0, 250, 800]} layers={soilRock()}
    tunnels={[{ kind: "run", x1: 300, x2: 1840, ft: 560, h: 34, style: "teal", from: 10 }]}
    shafts={Array.from({ length: 14 }, (_, i) => ({ x: 360 + i * 108, toFt: 560, from: 50 + i * 12, w: 16, up: true }))}
    callouts={[
      { ax: 900, aFt: 120, lx: 980, ly: 150, label: "14 supply shafts", sub: "called risers", from: 150 },
      { ax: 1120, aFt: 560, lx: 1200, ly: 890, label: "Stage 1", sub: "13 miles, Yonkers to Queens", from: 260 },
    ]}
    source="Schematic, not to scale. Source: NYC Mayor's Office press release 389-98 (1998)"
  />
);

// B32: Van Cortlandt valve chamber, 250 ft down, 620 x 42.5 x 41 ft (fact 8).
const Trees: React.FC = () => (
  <g>
    {Array.from({ length: 26 }, (_, i) => {
      const x = 120 + i * 68 + (i % 3) * 9, h = 40 + ((i * 37) % 50);
      return <ellipse key={i} cx={x} cy={300 - h / 2} rx={28} ry={h / 2} fill="#0f1a16" stroke="#1d2a24" />;
    })}
  </g>
);
const B32: React.FC = () => (
  <CrossSection
    maxFt={400} ticks={[0, 250]} layers={soilRock(40)} shafts={[]}
    tunnels={[{ kind: "chamber", x1: 560, x2: 1460, ft: 250, h: 110, style: "teal", from: 40 }]}
    callouts={[
      { ax: 700, aFt: 230, lx: 780, ly: 170, label: "Van Cortlandt valve chamber", sub: "250 ft below the park", from: 70 },
      { ax: 1400, aFt: 270, lx: 1320, ly: 900, label: "620 ft long", sub: "42.5 ft wide · 41 ft high", from: 200, side: "left" },
    ]}
    source="Schematic, not to scale. Sources: NYC Mayor's Office 389-98 (1998); PBS Building Big"
  >
    <Trees />
  </CrossSection>
);

// B33: inside the chamber: rows of 96-inch conduits with valves and flowmeters (fact 8).
const B33: React.FC = () => {
  const frame = useCurrentFrame();
  const push = usePush(1.06);
  const rows = [360, 600, 840];
  const reveal = (i: number) => interpolate(frame, [10 + i * 18, 40 + i * 18], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: "#080b0f" }}>
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 50%" }}>
        <svg width={1920} height={1080}>
          <defs>
            <linearGradient id="cdBand" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor={theme.teal} stopOpacity={0.25} />
              <stop offset="0.5" stopColor={theme.teal} stopOpacity={0.8} />
              <stop offset="1" stopColor={theme.teal} stopOpacity={0.25} />
            </linearGradient>
            <pattern id="cdFlow" width={160} height={60} patternUnits="userSpaceOnUse" patternTransform={`translate(${(frame * 5) % 160} 0)`}>
              <rect width={160} height={60} fill="url(#cdBand)" />
            </pattern>
            <linearGradient id="cdWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#151c23" /><stop offset="1" stopColor="#0a0e12" />
            </linearGradient>
          </defs>
          <rect x={0} y={150} width={1920} height={780} fill="url(#cdWall)" />
          <rect x={0} y={900} width={1920} height={180} fill="#11171d" />
          {rows.map((y, i) => (
            <g key={i} opacity={reveal(i)}>
              <rect x={60} y={y - 46} width={1800 * reveal(i)} height={92} rx={46} fill="#3e454c" />
              <rect x={60} y={y - 34} width={1800 * reveal(i)} height={68} rx={34} fill="url(#cdFlow)" />
              {[520, 1180].map((vx, k) => {
                const a = (frame * (2 + i) + k * 40) % 360;
                return (
                  <g key={k}>
                    <rect x={vx - 50} y={y - 70} width={100} height={140} rx={10} fill="#4b5359" stroke="#5f686f" />
                    <line x1={vx} y1={y - 70} x2={vx} y2={y - 112} stroke="#6b7075" strokeWidth={8} />
                    <g transform={`translate(${vx} ${y - 120}) rotate(${a})`}>
                      <circle r={30} fill="none" stroke={theme.sepia} strokeWidth={6} />
                      {[0, 60, 120].map((d) => <line key={d} x1={-30} y1={0} x2={30} y2={0} stroke={theme.sepia} strokeWidth={4} transform={`rotate(${d})`} />)}
                    </g>
                  </g>
                );
              })}
              <g transform={`translate(1600 ${y - 82})`}>
                <circle r={30} fill="#0d1216" stroke={theme.white} strokeOpacity={0.6} strokeWidth={3} />
                <line x1={0} y1={0} x2={0} y2={-22} stroke={theme.teal} strokeWidth={4}
                  transform={`rotate(${-50 + 100 * reveal(i) + 6 * Math.sin(frame / 9 + i)})`} />
                <line x1={0} y1={30} x2={0} y2={46} stroke="#6b7075" strokeWidth={6} />
              </g>
            </g>
          ))}
        </svg>
        <Leader ax={300} ay={360} lx={380} ly={160} label="96-inch conduits" from={70} />
        <Leader ax={1180} ay={650} lx={1300} ly={975} label="Valves and flowmeters" sub="Catskill and Delaware flow" from={140} />
      </AbsoluteFill>
      <Finish />
      <Source text="Schematic. Source: NYC Mayor's Office press release 389-98 (1998)" />
    </AbsoluteFill>
  );
};

// B39: a TBM lowered down a shaft in pieces and assembled at the bottom; up to 85 ft long (fact 7).
const TBM_FT = 700, PIECES = 4, PW = 120, PH = 74, SHAFT_X = 470;
const TbmPieces: React.FC = () => {
  const frame = useCurrentFrame();
  const floor = depthY(TBM_FT, 900);
  const drive = interpolate(frame, [300, 536], [0, 140], clamp);
  return (
    <g>
      {Array.from({ length: PIECES }, (_, k) => {
        const t0 = 60 + k * 50;
        const down = interpolate(frame, [t0, t0 + 28], [0, 1], { ...clamp, easing: ease });
        const slide = interpolate(frame, [t0 + 28, t0 + 48], [0, 1], { ...clamp, easing: ease });
        const xEnd = 1180 - k * (PW + 6);
        const x = SHAFT_X + (xEnd - SHAFT_X) * slide + drive;
        const y = 220 + (floor - 220) * down;
        if (frame < t0) return null;
        return (
          <g key={k} transform={`translate(${x} ${y})`}>
            <rect x={-PW / 2} y={-PH / 2} width={PW} height={PH} rx={8} fill="#6b7075" stroke="#8a9198" strokeWidth={2} />
            <rect x={-PW / 2 + 10} y={-6} width={PW - 20} height={12} fill={theme.sepia} opacity={0.5} />
            {k === 0 ? (
              <g transform={`translate(${PW / 2 + 8} 0)`}>
                <ellipse rx={14} ry={PH / 2 + 10} fill="#9aa1a7" />
                {[0, 1, 2].map((s) => (
                  <line key={s} x1={0} y1={-(PH / 2 + 8)} x2={0} y2={PH / 2 + 8} stroke="#2e3439" strokeWidth={3}
                    transform={`scale(0.35 1) rotate(${frame * 6 + s * 60})`} />
                ))}
              </g>
            ) : null}
          </g>
        );
      })}
      {frame < 60 + PIECES * 50 ? (
        <line x1={SHAFT_X} y1={0} x2={SHAFT_X} y2={220 + (floor - 220) * interpolate(frame % 50, [0, 28], [0, 1], clamp)} stroke={theme.white} strokeOpacity={0.35} strokeWidth={2} />
      ) : null}
    </g>
  );
};
const B39: React.FC = () => (
  <CrossSection
    maxFt={900} ticks={[]} layers={soilRock()} city
    shafts={[{ x: SHAFT_X, toFt: TBM_FT + 30, from: 0, w: 150, style: "concrete" }]}
    tunnels={[{ kind: "run", x1: SHAFT_X, x2: 1840, ft: TBM_FT, h: 96, style: "grey", from: 20 }]}
    callouts={[{ ax: 1000, aFt: TBM_FT - 6, lx: 1080, ly: 520, label: "Tunnel boring machine", sub: "up to 85 ft long", from: 250 }]}
    source="Schematic, not to scale. Source: NYC DEP press release 01-66 (2001)"
  >
    <TbmPieces />
  </CrossSection>
);

// B41: Manhattan section, 8.5 miles, 10 shafts, average depth 540 ft (fact 11).
const B41: React.FC = () => (
  <CrossSection
    maxFt={900} ticks={[0, 250, 540]} layers={soilRock()} city
    shafts={Array.from({ length: 10 }, (_, i) => ({ x: 400 + i * 150, toFt: 540, from: 20 + i * 6, w: 18 }))}
    tunnels={[{ kind: "run", x1: 300, x2: 1840, ft: 540, h: 36, style: "teal", from: 70 }]}
    callouts={[
      { ax: 760, aFt: 540, lx: 680, ly: 880, label: "8.5 miles, 10 shafts", sub: "Manhattan section", from: 110, side: "left" },
      { ax: 1300, aFt: 540, lx: 1380, ly: 880, label: "Average depth 540 ft", sub: "below street level", from: 170 },
    ]}
    source="Schematic, not to scale. Source: NYC DEP press release 10-45 (2010)"
  />
);

// B49: the last two shafts in Queens, more than 600 ft deep (facts 17, 30).
const B49: React.FC = () => (
  <CrossSection
    maxFt={800} ticks={[0, 600]} layers={soilRock(100)} city
    tunnels={[{ kind: "run", x1: 300, x2: 1840, ft: 680, h: 40, style: "grey", from: 0 }]}
    shafts={[{ x: 760, toFt: 670, from: 30, w: 40, style: "concrete" }, { x: 1160, toFt: 670, from: 55, w: 40, style: "concrete" }]}
    callouts={[
      { ax: 1160, aFt: 350, lx: 1240, ly: 520, label: "Shafts 17B and 18B", sub: "more than 600 ft deep", from: 110 },
      { ax: 1500, aFt: 680, lx: 1420, ly: 900, label: "Brooklyn–Queens leg", sub: "waits on these two shafts", from: 250, side: "left" },
    ]}
    source="Schematic, not to scale. Sources: Gothamist (2021); NYC DEP testimony (March 2024)"
  />
);

// B50: frozen soft ground for the top 40–60 ft, explosives below about 100 ft (fact 30).
const Blasts: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <g>
      {[180, 260, 340, 420, 500, 580].map((ft, i) => {
        const t = frame - (320 + i * 26);
        if (t < 0) return null;
        const o = interpolate(t, [0, 4, 22], [0, 1, 0.12], clamp);
        return (
          <g key={i} opacity={o}>
            <circle cx={960} cy={depthY(ft, 700)} r={20 + t * 1.5} fill={theme.sepia} opacity={0.35} />
            <circle cx={960} cy={depthY(ft, 700)} r={8} fill="#ffd9a0" />
          </g>
        );
      })}
    </g>
  );
};
const B50: React.FC = () => (
  <CrossSection
    maxFt={700} ticks={[0, 60, 100, 600]}
    layers={[{ fromFt: 0, toFt: 60, kind: "frozen" }, { fromFt: 60, toFt: 100, kind: "soil" }, { fromFt: 100, toFt: 2000, kind: "rock" }]}
    shafts={[{ x: 960, toFt: 640, from: 20, w: 150, style: "concrete" }]}
    tunnels={[]}
    callouts={[
      { ax: 1040, aFt: 30, lx: 1200, ly: 190, label: "Frozen soft ground", sub: "top 40–60 ft, dug first", from: 90 },
      { ax: 1040, aFt: 260, lx: 1200, ly: 560, label: "Rock below about 100 ft", sub: "dug with explosives", from: 300 },
    ]}
    source="Schematic, not to scale. Source: Gothamist (2021)"
  >
    <Blasts />
  </CrossSection>
);

export const Ep001Sections: React.FC = () => (
  <Folder name="ep001-2d">
    <Composition id="ep001-b2-old-tunnels" component={B2} durationInFrames={449} {...base} />
    <Composition id="ep001-b29-risers" component={B29} durationInFrames={434} {...base} />
    <Composition id="ep001-b32-chamber" component={B32} durationInFrames={459} {...base} />
    <Composition id="ep001-b33-conduits" component={B33} durationInFrames={336} {...base} />
    <Composition id="ep001-b39-tbm" component={B39} durationInFrames={536} {...base} />
    <Composition id="ep001-b41-manhattan" component={B41} durationInFrames={297} {...base} />
    <Composition id="ep001-b49-shafts" component={B49} durationInFrames={383} {...base} />
    <Composition id="ep001-b50-frozen" component={B50} durationInFrames={524} {...base} />
    <Composition id="ep001-b66-three-tunnels" component={B66} durationInFrames={371} {...base} />
  </Folder>
);
