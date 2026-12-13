import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Callout, SourceLine, Vignette } from "../parts";
import { theme } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Bedrock texture + haze shared by both diagrams.
const Rock: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <filter id={id} x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves={4} seed={7} />
      <feColorMatrix values="0 0 0 0 0.09  0 0 0 0 0.11  0 0 0 0 0.13  0 0 0 0.9 0" />
      <feComposite in2="SourceGraphic" operator="in" />
    </filter>
  </defs>
);

// Slow push-in so no frame is a still (series look).
const usePush = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return interpolate(frame, [0, durationInFrames], [1, 1.06]);
};

// B21 — Stage 1 cross-section. Facts: Mayor's Office pr389-98 (bedrock 250–800 ft; 24 ft stepping down to 20 ft).
// Left: depth gauge (schematic). Right: the tunnel bore enlarged, with two bus silhouettes for scale
// (script B21: "wide enough for two city buses side by side"; bus ~8.5 ft wide, drawn at the bore's scale).
export const Ep001Section: React.FC = () => {
  const frame = useCurrentFrame();
  const push = usePush();
  const gx = 260, top = 170, bottom = 960;               // gauge: 0 ft at top, 900 ft at bottom
  const ftY = (ft: number) => top + (ft / 900) * (bottom - top);
  const gauge = interpolate(frame, [15, 60], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const band = interpolate(frame, [55, 85], [0, 1], clamp);
  const zoom = interpolate(frame, [80, 120], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const buses = interpolate(frame, [130, 160], [0, 1], clamp);

  const cx = 1080, cy = 560, R = 300;                    // 24 ft bore -> 25 px per ft
  const PX = R / 12;
  const floorY = cy + 180;
  const busW = 8.5 * PX, busH = 10 * PX;
  return (
    <AbsoluteFill style={{ background: theme.bg }}>
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <svg width={1920} height={1080}>
          <Rock id="rockA" />
          {/* ground surface + bedrock column behind the gauge */}
          <rect x={0} y={ftY(0)} width={1920} height={bottom - ftY(0) + 200} fill="#10161d" />
          <rect x={0} y={ftY(0)} width={1920} height={bottom - ftY(0) + 200} filter="url(#rockA)" opacity={0.9} />
          <line x1={0} x2={1920} y1={ftY(0)} y2={ftY(0)} stroke={theme.grey} strokeWidth={3} />
          {/* gauge */}
          <line x1={gx} x2={gx} y1={ftY(0)} y2={ftY(0) + (bottom - ftY(0)) * gauge} stroke={theme.white} strokeWidth={3} />
          {[0, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((d) => (
            <line key={d} x1={gx - 14} x2={gx} y1={ftY(d)} y2={ftY(d)} stroke={theme.white} strokeWidth={2}
              opacity={interpolate(gauge, [d / 900 - 0.05, d / 900], [0, 1], clamp)} />
          ))}
          {/* the bedrock band Stage 1 sits in */}
          <rect x={gx + 8} y={ftY(250)} width={26} height={(ftY(800) - ftY(250)) * band} fill={theme.teal} opacity={0.85} />
          {/* zoom wedge from the band to the bore */}
          <path d={`M ${gx + 34} ${ftY(250)} L ${cx - R - 40} ${cy - R - 40} L ${cx - R - 40} ${cy + R + 40} L ${gx + 34} ${ftY(800)} Z`}
            fill={theme.teal} opacity={0.06 * zoom} />
          <g opacity={zoom} transform={`translate(${cx} ${cy}) scale(${0.85 + 0.15 * zoom}) translate(${-cx} ${-cy})`}>
            {/* haze around the bore */}
            <circle cx={cx} cy={cy} r={R + 160} fill="url(#hazeA)" />
            <defs>
              <radialGradient id="hazeA">
                <stop offset="0.55" stopColor={theme.teal} stopOpacity={0.12} />
                <stop offset="1" stopColor={theme.teal} stopOpacity={0} />
              </radialGradient>
            </defs>
            {/* concrete lining + open bore */}
            <circle cx={cx} cy={cy} r={R + 26} fill="#55595c" />
            <circle cx={cx} cy={cy} r={R} fill="#0d1218" stroke={theme.white} strokeOpacity={0.5} strokeWidth={2} />
            {/* floor */}
            <line x1={cx - Math.sqrt(R * R - 180 * 180)} x2={cx + Math.sqrt(R * R - 180 * 180)} y1={floorY} y2={floorY}
              stroke={theme.grey} strokeWidth={3} />
            {/* two bus silhouettes, side by side */}
            {[-1, 1].map((side) => {
              const x = cx + (side < 0 ? -busW - 10 : 10);
              return (
                <g key={side} opacity={buses}>
                  <rect x={x} y={floorY - busH} width={busW} height={busH - 18} rx={14} fill="none" stroke={theme.sepia} strokeWidth={4} />
                  <circle cx={x + 40} cy={floorY - 12} r={12} fill={theme.sepia} />
                  <circle cx={x + busW - 40} cy={floorY - 12} r={12} fill={theme.sepia} />
                </g>
              );
            })}
            {/* diameter rule */}
            <line x1={cx - R} x2={cx + R} y1={cy - R - 70} y2={cy - R - 70} stroke={theme.white} strokeWidth={2} />
            <line x1={cx - R} x2={cx - R} y1={cy - R - 82} y2={cy - R - 58} stroke={theme.white} strokeWidth={2} />
            <line x1={cx + R} x2={cx + R} y1={cy - R - 82} y2={cy - R - 58} stroke={theme.white} strokeWidth={2} />
          </g>
        </svg>
        <Callout label="Surface" x={gx + 30} y={ftY(0) - 70} from={15} color={theme.grey} />
        <Callout label="250 ft" x={gx - 40} y={ftY(250) - 30} align="right" from={60} />
        <Callout label="800 ft" x={gx - 40} y={ftY(800) - 30} align="right" from={75} />
        <Callout label="24 ft diameter" sub="steps down to 20 ft" x={cx + R + 70} y={cy - R - 20} from={110} />
        <Callout label="Two city buses" sub="side by side" x={cx + R + 70} y={floorY - 140} from={165} color={theme.sepia} />
      </AbsoluteFill>
      <Vignette />
      <SourceLine text="Schematic, not to scale. Source: NYC Mayor's Office, Aug 13, 1998" />
    </AbsoluteFill>
  );
};

// B58 — three tunnels side by side; Tunnel 3 flows teal; Tunnel 2 drains for its first shutdown in 85 years
// (Gothamist, Apr 22, 2021). In-service years 1917 and 1936 as in script B2 / B14.
export const Ep001Tunnel2Drains: React.FC = () => {
  const frame = useCurrentFrame();
  const push = usePush();
  const cy = 540, R = 170;
  const tunnels = [
    { x: 420, name: "City Tunnel No. 1", sub: "1917", color: theme.sepia, drain: false },
    { x: 960, name: "City Tunnel No. 2", sub: "1936", color: theme.sepia, drain: true },
    { x: 1500, name: "City Tunnel No. 3", sub: "", color: theme.teal, drain: false },
  ];
  const level = interpolate(frame, [70, 250], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const flowShift = (frame * 6) % 80;
  return (
    <AbsoluteFill style={{ background: theme.bg }}>
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <svg width={1920} height={1080}>
          <Rock id="rockB" />
          <rect x={0} y={0} width={1920} height={1080} fill="#10161d" />
          <rect x={0} y={0} width={1920} height={1080} filter="url(#rockB)" opacity={0.9} />
          <defs>
            {tunnels.map((t, i) => (
              <clipPath key={i} id={`bore${i}`}>
                <circle cx={t.x} cy={cy} r={R} />
              </clipPath>
            ))}
            <pattern id="flowB" width={80} height={40} patternUnits="userSpaceOnUse" patternTransform={`translate(${flowShift} 0)`}>
              <rect width={80} height={40} fill={theme.teal} opacity={0.45} />
              <rect width={30} height={40} fill={theme.teal} opacity={0.65} />
            </pattern>
            <linearGradient id="waterB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={theme.sepia} stopOpacity={0.85} />
              <stop offset="1" stopColor={theme.sepia} stopOpacity={0.35} />
            </linearGradient>
          </defs>
          {tunnels.map((t, i) => {
            // water surface: full bore -> empty for Tunnel 2
            const surface = t.drain ? cy - R + 2 * R * level : cy - R;
            return (
              <g key={i}>
                <circle cx={t.x} cy={cy} r={R + 34} fill={t.color} opacity={0.08} />
                <circle cx={t.x} cy={cy} r={R + 16} fill="#4b5054" />
                <circle cx={t.x} cy={cy} r={R} fill="#0b1015" />
                <g clipPath={`url(#bore${i})`}>
                  {i === 2 ? (
                    <rect x={t.x - R} y={cy - R} width={2 * R} height={2 * R} fill="url(#flowB)" />
                  ) : (
                    <rect x={t.x - R} y={surface} width={2 * R} height={cy + R - surface} fill="url(#waterB)" />
                  )}
                </g>
                {/* revealed inner wall of the drained tunnel */}
                {t.drain ? (
                  <circle cx={t.x} cy={cy} r={R - 1} fill="none" stroke={theme.sepia} strokeWidth={3} opacity={level} />
                ) : null}
              </g>
            );
          })}
        </svg>
        {tunnels.map((t, i) => (
          <div key={i} style={{ position: "absolute", left: t.x - 200, top: cy + R + 50, width: 400, textAlign: "center",
            fontFamily: theme.font, color: theme.white, opacity: interpolate(frame, [10 + i * 12, 30 + i * 12], [0, 1], clamp) }}>
            <div style={{ fontSize: 38, fontWeight: 700 }}>{t.name}</div>
            {t.sub ? <div style={{ fontSize: 30, color: theme.dim }}>{t.sub}</div> : null}
          </div>
        ))}
        <Callout label="First shutdown in 85 years" sub="once the last shafts are finished" x={700} y={120} from={190} color={theme.sepia} />
      </AbsoluteFill>
      <Vignette />
      <SourceLine text="Schematic, not to scale. Source: Gothamist, Nathan Kensinger, Apr 22, 2021" />
    </AbsoluteFill>
  );
};
