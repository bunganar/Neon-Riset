// EP012 I-35W bridge collapse: 2D scenes, HUD overlays and the subscribe banner, one composition per beat.
// Facts: episodes/ep012/research.md (NTSB Highway Accident Report HAR-08/03). Board scans: sources.md R01-R02.
import React from "react";
import { Composition, Folder, interpolate, useCurrentFrame } from "remotion";
import { TitleCard } from "../templates/Graphics";
import { Bars, Chain, ListCard, Quote, Shell, Stat } from "../templates/Cards";
import { EvidenceBoard, Hud, StrikeFact, type HudProps } from "../templates/Board";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import { MapScene } from "../MapScene";
import { Leader, clamp, ease } from "../templates/look";
import { theme } from "../theme";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const fade = (f: number, from: number, len = 18) => interpolate(f, [from, from + len], [0, 1], { ...clamp, easing: ease });
const NTSB = "Source: NTSB, Collapse of I-35W Highway Bridge, Highway Accident Report HAR-08/03 (2008)";
const SCHEM = "Schematic, not to scale";
const STEEL = "#3f8f7a";

// B8: deck truss elevation with nodes, U10 marked, gusset inset
const Truss: React.FC = () => {
  const f = useCurrentFrame();
  const draw = fade(f, 5, 60);
  const x0 = 140, x1 = 1780, yT = 420, yB = 640, n = 14, dx = (x1 - x0) / n;
  const top = Array.from({ length: n + 1 }, (_, i) => [x0 + i * dx, yT]);
  const bot = Array.from({ length: n + 1 }, (_, i) => [x0 + i * dx, yB]);
  const u10 = top[10];
  return (
    <Shell source={`${SCHEM}. ${NTSB}, pp. 6–8`}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={0} y={760} width={1920} height={320} fill="#1d4f5c" opacity={0.6} />
        <rect x={x0 - 20} y={yT - 26} width={(x1 - x0 + 40) * draw} height={22} fill="#8a8a84" />
        <line x1={x0} y1={yT} x2={x0 + (x1 - x0) * draw} y2={yT} stroke={STEEL} strokeWidth={14} />
        <line x1={x0} y1={yB} x2={x0 + (x1 - x0) * draw} y2={yB} stroke={STEEL} strokeWidth={14} />
        {top.map(([x], i) => i < n ? (
          <g key={i} opacity={fade(f, 10 + i * 3)}>
            <line x1={x} y1={yT} x2={x} y2={yB} stroke={STEEL} strokeWidth={8} />
            <line x1={i % 2 ? x : x + dx} y1={yT} x2={i % 2 ? x + dx : x} y2={yB} stroke={STEEL} strokeWidth={8} />
          </g>) : null)}
        {[...top, ...bot].map(([x, y], i) => <rect key={i} x={x - 12} y={y - 12} width={24} height={24} fill="#cfe8df" opacity={fade(f, 60)} />)}
        <circle cx={u10[0]} cy={u10[1]} r={40} fill="none" stroke={theme.sepia} strokeWidth={5} opacity={fade(f, 90)} />
      </svg>
      <Leader ax={u10[0]} ay={u10[1]} lx={1400} ly={300} label="Node U10" sub="where the collapse began" from={95} />
      <Leader ax={top[4][0]} ay={yT} lx={260} ly={230} label="Gusset plates join the members at every node" sub="steel plates, riveted and bolted on both sides" from={60} />
      <div style={{ position: "absolute", left: 960, top: 820, transform: "translateX(-50%)", fontSize: 34, color: theme.white, opacity: fade(f, 40) }}>Steel deck truss over the Mississippi · bridge 1,907 ft long</div>
    </Shell>
  );
};

// B26: the U10 gusset plate, edge length vs limit
const Plate: React.FC = () => {
  const f = useCurrentFrame();
  const S = 16; // px per inch
  const px = 560, py = 260;
  const edge = 30 * S, lim = 24 * S;
  return (
    <Shell source={`${SCHEM}. ${NTSB}, p. 76`}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <polygon points={`${px},${py} ${px + 640},${py} ${px + 640},${py + edge + 120} ${px},${py + edge + 120}`} fill={STEEL} opacity={0.85} />
        {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={px + 60 + (i % 8) * 75} cy={py + 60 + Math.floor(i / 8) * 110} r={7} fill="#1f4d40" />)}
        <line x1={px - 40} y1={py + 60} x2={px - 40} y2={py + 60 + edge * fade(f, 20, 40)} stroke={theme.white} strokeWidth={6} />
        <line x1={px - 90} y1={py + 60} x2={px - 90} y2={py + 60 + lim * fade(f, 80, 30)} stroke={theme.sepia} strokeWidth={6} />
      </svg>
      <div style={{ position: "absolute", left: px - 40 - 360, top: py + 60 + edge / 2 - 30, width: 300, textAlign: "right", fontSize: 40, fontWeight: 800, opacity: fade(f, 40) }}>30 in edge</div>
      <div style={{ position: "absolute", left: px - 90 - 400, top: py + 60 + lim + 10, width: 390, textAlign: "right", fontSize: 32, color: theme.sepia, opacity: fade(f, 100) }}>limit 48 × 0.5 = 24 in</div>
      <div style={{ position: "absolute", left: px + 700, top: py + 40, fontSize: 64, fontWeight: 800, opacity: fade(f, 5) }}>0.5 in thick</div>
      <div style={{ position: "absolute", left: px + 700, top: py + 130, width: 560, fontSize: 34, color: theme.dim, opacity: fade(f, 130) }}>Longer than 24 in needed a stiffener under the 1961 specifications. U10 had none.</div>
    </Shell>
  );
};

const C: [string, React.FC][] = [
  ["b5", () => <TitleCard kicker="The Last Shift" title="HALF AN INCH" sub="I-35W, Minneapolis, 1967 to 2007" />],
  ["b6", () => <MapScene basemap="usgs-imagery" center={[-93.246, 44.9795]} zoom={14.6} title="I-35W over the Mississippi" titleSub="Minneapolis, Minnesota" source={`USGS The National Map. ${NTSB}. Locations approximate`}
    lines={[{ id: "br", coords: [[-93.2448, 44.9758], [-93.2441, 44.9822]], color: theme.sepia, from: 15, to: 60 }]}
    pins={[{ coord: [-93.2444, 44.979], label: "I-35W bridge", sub: "1,907 ft, eight lanes", from: 40 }, { coord: [-93.2475, 44.9782], label: "Lower St. Anthony Falls Lock and Dam", sub: "the camera", from: 80, side: "left" }]} />],
  ["b8", Truss],
  ["b10", () => <StrikeFact kicker="REDUNDANCY" old="One failed joint: a local repair" fact="Non-load-path-redundant: once the U10 plates failed, total collapse was likely" source={`${NTSB}, Finding 2`} />],
  ["b12", () => <Bars title="Weight added to the bridge (dead load)" source={`${NTSB}, p. 23`} bars={[
    { label: "1977 concrete overlay", value: 3, text: "+3 million lb (13.4%)", color: theme.sepia }, { label: "1998 barriers and railings", value: 1.13, text: "+1.13 million lb (6.1%)", color: theme.sepia }]} />],
  ["b14", () => <EvidenceBoard surface="desk" focus={0} title="Node U10, photographed in 2003" magnify={{ x: 0.52, y: 0.33, w: 0.26, h: 0.45, from: 70 }} stamp={{ text: "PHOTOGRAPHED 1999 · 2003", from: 40 }} source={`Photos: as reproduced in the NTSB report (public domain); Tony Webster (CC BY 2.0). ${NTSB}, p. 61`}
    items={[{ src: "ep012/R01.jpg", x: 260, y: 200, w: 900, ar: 0.744, rot: -1.5, caption: "Bowed gusset plates at U10, 12 June 2003" }, { src: "ep012/R02.jpg", x: 1260, y: 260, w: 460, ar: 0.58, rot: 3, caption: "1 August 2007 (Tony Webster, CC BY 2.0)", from: 14 }]} />],
  ["b16", () => <Quote kicker="NTSB, FINDING 22" text="Distortion such as bowing is a sign of an out-of-design condition" who="National Transportation Safety Board, 2008" source={`${NTSB}, p. 151`} />],
  ["b19", () => <ListCard kicker="1 AUGUST 2007, BY 2:30 P.M." title="Parked on the center span" source={`${NTSB}, p. 28`} items={["184,380 lb of gravel", "198,820 lb of sand", "195,535 lb of vehicles, equipment, people", "Total: about 578,735 lb"]} />],
  ["b20", () => <Bars title="Force in diagonal L9/U10W at the collapse (share)" source={`${NTSB}, p. 137. Milled deck: about −3%`} bars={[
    { label: "Original bridge", value: 73, text: "about 73%", color: theme.sepia }, { label: "1977 concrete", value: 13, text: "about 13%", color: theme.sepia },
    { label: "Construction load", value: 11, text: "about 11% (only ~3% of the weight)", color: theme.teal }, { label: "1998 barriers", value: 5, text: "about 5%", color: theme.sepia }, { label: "Traffic", value: 2, text: "about 2%", color: theme.sepia }]} />],
  ["b23", () => <Stat big="111" label="Vehicles on the part that collapsed" sub="1,000 ft of deck truss · 13 dead · 145 injured" source={`${NTSB}, abstract`} />],
  ["b26", Plate],
  ["b28", () => <StrikeFact kicker="AS DESIGNED" old="Gusset plates: the strongest part of the truss" fact="At U4, U10 and L11: about half the resistance the design loads required" source={`${NTSB}, p. 76`} />],
  ["b29", () => <Quote kicker="NTSB, FINDING 7" text="had to have been the result of an error on the part of the bridge design firm." who="National Transportation Safety Board, 2008" source={`${NTSB}, p. 149`} />],
  ["b31", () => <ListCard kicker="NTSB, FINDINGS 3 AND 19" title="Not the cause" source={`${NTSB}, pp. 149–151`} items={["Corrosion on other plates", "Cracking", "Temperature", "Shifting piers", "The 'structurally deficient' conditions"]} />],
  ["b33", () => <Quote kicker="PROBABLE CAUSE" text="the inadequate load capacity, due to a design error … of the gusset plates at the U10 nodes" who="National Transportation Safety Board, 14 November 2008" source={`${NTSB}, p. 152`} />],
  ["b35", () => <Quote kicker="NTSB, FINDING 16" text="they would have been able to safely sustain these loads, and the accident would not have occurred." who="On plates designed to the specifications" source={`${NTSB}, p. 150`} sepia />],
  ["b37", () => <Chain steps={["Plates drawn too thin", "Approved without a check", "A heavier deck", "Bowing not flagged", "578,735 lb on the span", "U10 fails"]} source={NTSB} />],
];

const HUD: [string, HudProps][] = [
  ["b1", { kicker: "MINNEAPOLIS · 1 AUGUST 2007 · 6:05 PM", label: "I-35W over the Mississippi", years: { from: 1967, to: 2007, mark: 2007, text: "collapse" }, source: `${NTSB}, abstract` }],
];

export const Ep012Scenes: React.FC = () => (
  <Folder name="ep012">
    {C.map(([id, comp]) => <Composition key={id} id={`ep012-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />)}
    {HUD.map(([id, p]) => <Composition key={id} id={`ep012-${id}-ovl`} component={Hud} defaultProps={p} durationInFrames={Math.max(30, (D[id] ?? 300) - 6)} {...base} />)}
    <SubscribeOverlay ep="ep012" />
  </Folder>
);
