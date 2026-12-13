// EP009 Tacoma Narrows: 2D scenes, HUD overlays and the subscribe banner, one composition per beat (lengths from
// durations.json, rewritten on Colab from the real VO). Facts: episodes/ep009/research.md (WSDOT Tacoma Narrows
// Bridge history). Board scans: sources.md rows R01-R04 (public/ep009/, copied in by notebook B).
import React from "react";
import { Composition, Folder, interpolate, useCurrentFrame } from "remotion";
import { TitleCard } from "../templates/Graphics";
import { Bars, Chain, ListCard, Shell, Stat } from "../templates/Cards";
import { EvidenceBoard, Hud, StrikeFact, type HudProps } from "../templates/Board";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import { MapScene } from "../MapScene";
import { Leader, clamp, ease } from "../templates/look";
import { theme } from "../theme";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const fade = (f: number, from: number, len = 18) => interpolate(f, [from, from + len], [0, 1], { ...clamp, easing: ease });
const SCHEM = "Schematic, not to scale";
const S = {
  b: "Source: WSDOT, Tacoma Narrows Bridge history: the 1940 bridge",
  t: "Source: WSDOT, Tacoma Narrows Bridge history: timeline",
  f: "Source: WSDOT, Tacoma Narrows Bridge history: the failure",
  a: "Source: WSDOT, Tacoma Narrows Bridge history: aftermath",
  c: "Source: WSDOT, Tacoma Narrows Bridge history: bridges since 1950",
};
const STEEL = "#8f9499", WATER = "#1d5c63";

// Deck cross-section: a road deck on a stiffening structure (truss or plate girder), people for scale.
// k: 0 = Eldridge's 25-ft truss, 1 = Moisseiff's 8-ft girder; rot = twist in degrees; open = 1950 grating slots.
const Section: React.FC<{ k?: number; rot?: number; open?: boolean; wind?: boolean }> = ({ k = 0, rot = 0, open, wind }) => {
  const f = useCurrentFrame();
  const ft = 22;                                 // px per foot
  const depth = (25 - 17 * k) * ft;               // 25 ft -> 8 ft
  const w = 39 * ft;                              // 39 ft between cables
  const cx = 960, top = 360;
  const truss = 1 - k;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      {wind ? [0, 1, 2, 3, 4].map((i) => {
        const x = ((f * 9 + i * 260) % 1300) + 40;
        return <line key={i} x1={x} y1={top + 40 + i * 70} x2={x + 120} y2={top + 40 + i * 70} stroke={theme.teal} strokeWidth={3} opacity={0.45} />;
      }) : null}
      <g transform={`rotate(${rot} ${cx} ${top + depth / 2})`}>
        <rect x={cx - w / 2} y={top - 14} width={w} height={14} fill="#d6d2c8" />
        {open ? [0.25, 0.5, 0.75].map((p) => <rect key={p} x={cx - w / 2 + w * p - 30} y={top - 14} width={60} height={14} fill={theme.teal} />) : null}
        {/* side members: truss (open) or plate girder (solid) */}
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${cx + (s * w) / 2 - 12} ${top})`}>
            <rect x={0} y={0} width={24} height={depth} fill={STEEL} opacity={truss > 0.5 ? 0.25 : 1} />
            {truss > 0.01 ? Array.from({ length: 6 }).map((_, i) => (
              <line key={i} x1={12} y1={(i * depth) / 6} x2={12} y2={((i + 1) * depth) / 6} stroke={STEEL} strokeWidth={10} opacity={truss} />
            )) : null}
          </g>
        ))}
        {truss > 0.01 ? Array.from({ length: 8 }).map((_, i) => {
          const x0 = cx - w / 2 + (i * w) / 8, x1 = cx - w / 2 + ((i + 1) * w) / 8;
          return <line key={i} x1={x0} y1={top + (i % 2 ? depth : 0)} x2={x1} y2={top + (i % 2 ? 0 : depth)} stroke={STEEL} strokeWidth={8} opacity={truss * 0.9} />;
        }) : null}
        <rect x={cx - w / 2} y={top + depth - 10} width={w} height={10} fill={STEEL} opacity={truss} />
        {/* two people for scale, 6 ft */}
        {[-90, -40].map((dx) => <rect key={dx} x={cx + dx} y={top - 14 - 6 * ft} width={16} height={6 * ft} rx={8} fill={theme.sepia} />)}
      </g>
    </svg>
  );
};

const Truss: React.FC = () => (
  <Shell source={`${SCHEM}. ${S.b}`}>
    <Section k={0} />
    <Leader ax={1400} ay={500} lx={1500} ly={300} label="Stiffening truss, 25 ft deep" sub="Clark Eldridge's design, 1937–38" from={30} />
  </Shell>
);
const Girder: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [30, 90], [0, 1], { ...clamp, easing: ease });
  return (
    <Shell source={`${SCHEM}. ${S.b}`}>
      <Section k={k} />
      <Leader ax={1400} ay={420} lx={1330} ly={230} label={k < 0.5 ? "25-ft truss" : "8-ft plate girder"} sub={k < 0.5 ? "open steel frame" : "solid steel, Moisseiff's change"} from={k < 0.5 ? 10 : 95} />
    </Shell>
  );
};
const Twist: React.FC<{ compare?: boolean }> = ({ compare }) => {
  const f = useCurrentFrame();
  const amp = interpolate(f, [20, 120], [2, compare ? 14 : 22], clamp);
  const rot = amp * Math.sin(f / 9);
  return (
    <Shell source={`${SCHEM}. ${compare ? S.f + "; " + S.a : S.t}`}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: compare ? "translate(-470px, 40px) scale(0.55)" : undefined }}><Section k={1} rot={rot} wind /></div>
      {compare ? <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: "translate(470px, 40px) scale(0.55)" }}><Section k={0} rot={rot * 0.08} open wind /></div> : null}
      {compare ? <>
        <div style={{ position: "absolute", left: 260, top: 860, fontSize: 40, fontWeight: 700, opacity: fade(f, 20) }}>Solid, shallow girder: twists</div>
        <div style={{ position: "absolute", left: 1120, top: 860, fontSize: 40, fontWeight: 700, color: theme.teal, opacity: fade(f, 40) }}>Deep, open truss: wind passes</div>
      </> : <Leader ax={1380} ay={400} lx={1480} ly={220} label="Torsion" sub="the deck twists around its centre" from={50} />}
    </Shell>
  );
};
const Band: React.FC = () => {
  const f = useCurrentFrame();
  const slip = interpolate(f, [60, 80], [0, 1], { ...clamp, easing: ease });
  return (
    <Shell source={`${SCHEM}. ${S.f}`}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <path d="M 100 200 Q 960 620 1820 200" stroke={STEEL} strokeWidth={14} fill="none" />
        {Array.from({ length: 15 }).map((_, i) => {
          const x = 220 + i * 105, t = (x - 100) / 1720;
          const yc = 200 * (1 - t) * (1 - t) + 2 * 620 * t * (1 - t) + 200 * t * t;
          const mid = i === 7;
          return <g key={i}><line x1={x + (mid ? 40 * slip : 0)} y1={yc + (mid ? 6 : 0)} x2={x} y2={760} stroke={theme.white} strokeWidth={3} opacity={0.6} />
            {mid ? <rect x={x - 18 + 40 * slip} y={yc - 18} width={36} height={36} fill={theme.sepia} /> : null}</g>;
        })}
        <rect x={100} y={760} width={1720} height={22} fill="#d6d2c8" transform={`rotate(${4 * slip * Math.sin(f / 7)} 960 771)`} />
        <rect x={0} y={900} width={1920} height={180} fill={WATER} opacity={0.6} />
      </svg>
      <Leader ax={960} ay={410} lx={1150} ly={180} label="Cable band slipped" sub="north cable, mid-span, shortly after 10 a.m." from={85} />
    </Shell>
  );
};
const Ratio: React.FC = () => {
  const f = useCurrentFrame();
  const L = 1500, row = (y: number, r: number, label: string, col: string, from: number) => (
    <g opacity={fade(f, from)}>
      <rect x={210} y={y} width={L * fade(f, from, 40)} height={L / r} fill={col} />
      <text x={210} y={y - 24} fill={theme.white} fontSize={40} fontWeight={700} fontFamily={theme.font}>{label}</text>
    </g>
  );
  return (
    <Shell source={`${S.b}. Bars: span drawn equal, deck width to scale`}>
      <div style={{ position: "absolute", left: 210, top: 140, fontSize: 60, fontWeight: 800 }}>Deck width to span</div>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {row(420, 47, "Golden Gate Bridge — 1 to 47", theme.grey, 15)}
        {row(660, 72, "Tacoma Narrows, 1940 — 1 to 72", theme.sepia, 45)}
      </svg>
    </Shell>
  );
};
const NewDeck: React.FC = () => (
  <Shell source={`${SCHEM}. ${S.a}`}>
    <Section k={0} open />
    <Leader ax={960} ay={350} lx={1150} ly={180} label="Open steel grating" sub="slots between the lanes" from={30} />
    <Leader ax={1300} ay={700} lx={1460} ly={860} label="Deep open stiffening truss" sub="Warren type" from={60} />
  </Shell>
);

const board1 = () => (
  <EvidenceBoard surface="cork" focus={0} title="Tacoma Narrows Bridge, 1938–1940" stamp={{ text: "PWA GRANT 45%", from: 50 }} source={`HAER (Library of Congress); opening programme 1940. ${S.b}`}
    items={[{ src: "ep009/R01.jpg", x: 330, y: 230, w: 620, ar: 0.8, rot: -2, caption: "From Clark Eldridge's final report (HAER)" },
      { src: "ep009/R02.jpg", x: 1080, y: 170, w: 470, ar: 1.31, rot: 3, caption: "Opening programme, 30 June 1940", from: 14 }]} />
);
const board2 = () => (
  <EvidenceBoard surface="slate" focus={0} title="Board of Engineers: Ammann · von Kármán · Woodruff" stamp={{ text: "MARCH 1941", from: 60 }} source={`Film frame: Prelinger Archives (PD); weather map: NOAA. ${S.f}`}
    items={[{ src: "ep009/R03.jpg", x: 300, y: 260, w: 700, ar: 0.75, rot: 2, caption: "7 November 1940" },
      { src: "ep009/R04.jpg", x: 1100, y: 230, w: 560, ar: 0.78, rot: -3, caption: "Weather map, 7 November 1940 (NOAA)", from: 16 }]} />
);

const C: [string, React.FC][] = [
  ["b4", () => <TitleCard kicker="The Last Shift" title="BUILT THIN" sub="Tacoma Narrows, 1938 to 1950" />],
  ["b5", () => <MapScene basemap="usgs-imagery" center={[-122.53, 47.275]} zoom={11.3} title="The Tacoma Narrows" source="USGS The National Map. Locations approximate"
    lines={[{ id: "bridge", coords: [[-122.5553, 47.2686], [-122.5432, 47.2684]], color: theme.sepia, from: 30, to: 70 }]}
    pins={[{ coord: [-122.4443, 47.2529], label: "Tacoma", from: 10 }, { coord: [-122.5801, 47.3293], label: "Gig Harbor", from: 20, side: "left" },
      { coord: [-122.549, 47.2685], label: "The bridge site", sub: "Puget Sound, Washington", from: 60 }]} />],
  ["b7", Truss],
  ["b8", board1],
  ["b9", () => <StrikeFact kicker="DEFLECTION THEORY" old="A long suspension bridge needs a deep stiffening truss." fact="Moisseiff: the cables and the deck's own weight can do the work." source={S.b} />],
  ["b10", Girder],
  ["b11", () => <Bars title="Estimated cost (Moisseiff to the PWA)" source={`${S.b}. Moisseiff's own estimate`} bars={[{ label: "Before his changes", value: 11, text: "$11 million", color: theme.grey }, { label: "With his changes", value: 7, text: "$7 million", color: theme.sepia }]} />],
  ["b12", Ratio],
  ["b17", () => <ListCard kicker="WHAT THEY TRIED, 1940" title="Fixing a moving bridge" source={S.t} strike={[0]} items={["Four hydraulic jacks as shock absorbers", "Tie-down cables on the side spans", "A wind-tunnel model: $20,000"]} />],
  ["b19", () => <Stat big="$20,000" label="Wind-tunnel model" sub="University of Washington, September 1940" source={S.t} />],
  ["b20", () => <Twist />],
  ["b21", () => <StrikeFact kicker="FARQUHARSON, NOVEMBER 1940" old="The galloping is the danger." fact="The twisting is the danger. Blame the solid girders; fit wind deflectors." source={S.t} />],
  ["b24", Band],
  ["b31", board2],
  ["b32", () => <ListCard kicker="MARCH 1941" title="The board's findings" source={S.f} items={["Excessive flexibility", "The deck acted like an aerofoil", "Wind forces must be tested in wind tunnels"]} />],
  ["b33", () => <Twist compare />],
  ["b37", NewDeck],
  ["b39", () => <Bars title="Final cost" source={S.c} bars={[{ label: "1940 bridge", value: 6.618, text: "$6,618,138", color: theme.sepia }, { label: "1950 bridge", value: 14.011, text: "$14,011,384" }]} />],
  ["b42", () => <Chain steps={["A federal grant", "A condition", "Deflection theory", "An 8-ft girder", "1 to 72", "Four months of fixes", "42 mph"]} source={`${S.b}; ${S.t}`} />],
];

// HUD overlays over footage (plan.json "ovl", start 0.3 s): length = beat length - 0.3 s
const HUD: [string, HudProps][] = [
  ["b2", { kicker: "TACOMA NARROWS BRIDGE", label: "7 November 1940", gauge: { label: "WIND, 9:30 A.M.", value: 42, max: 60, unit: "mph" }, years: { from: 1938, to: 1950, mark: 1940, text: "four months open" }, source: S.t }],
  ["b16", { kicker: "JULY–SEPTEMBER 1940", label: "Galloping Gertie", sub: "in winds as light as 4 mph", gauge: { label: "WAVE HEIGHT, UP TO", value: 5, max: 10, unit: "ft" }, source: S.t }],
  ["b25", { kicker: "10:07 A.M.", label: "Twisting", sub: "one edge up to 28 ft above the other", gauge: { label: "TILT, UP TO", value: 45, max: 60, unit: "°" }, source: S.t }],
];

export const Ep009Scenes: React.FC = () => (
  <Folder name="ep009">
    {C.map(([id, comp]) => <Composition key={id} id={`ep009-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />)}
    {HUD.map(([id, p]) => <Composition key={id} id={`ep009-${id}-ovl`} component={Hud} defaultProps={p} durationInFrames={Math.max(30, (D[id] ?? 300) - 9)} {...base} />)}
    <SubscribeOverlay ep="ep009" />
  </Folder>
);
