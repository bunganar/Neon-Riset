// EP011 Oroville Dam spillway incident: 2D scenes, HUD overlays and the subscribe banner, one composition per beat.
// Facts: episodes/ep011/research.md (Independent Forensic Team report, Jan 2018; DWR). Board scans: sources.md R01-R02.
import React from "react";
import { Composition, Folder, interpolate, useCurrentFrame } from "remotion";
import { TitleCard, Timeline } from "../templates/Graphics";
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
const IFT = "Source: Independent Forensic Team Report, Oroville Dam Spillway Incident (2018)";
const SCHEM = "Schematic, not to scale";
const WATER = "#2a7f8c", ROCK = "#5a4a3c", SOIL = "#8a6a44", CONC = "#9a9a94";

// B8: plan view of the two spillways
const Spillways: React.FC = () => {
  const f = useCurrentFrame();
  const chute = fade(f, 15, 60), em = fade(f, 80, 40);
  return (
    <Shell source={`${SCHEM}. ${IFT}, p. 9`}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={0} y={120} width={1920} height={230} fill={WATER} opacity={0.55} />
        <rect x={560} y={330} width={150} height={40} fill={CONC} />
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={566 + i * 18} y={336} width={12} height={28} fill="#c8c8c0" />)}
        <rect x={585} y={370} width={100} height={600 * chute} fill={CONC} opacity={0.9} />
        <rect x={900} y={335} width={620} height={26} fill={CONC} opacity={em} />
        <path d="M 900 361 L 760 980 L 1700 980 L 1520 361 Z" fill={SOIL} opacity={0.35 * em} />
      </svg>
      <div style={{ position: "absolute", left: 120, top: 200, fontSize: 36, color: theme.white }}>Lake Oroville</div>
      <Leader ax={635} ay={350} lx={760} ly={470} label="Main spillway: 8 gates" sub="chute just over 3,000 ft long, about 179 ft wide" from={30} />
      <Leader ax={635} ay={880} lx={760} ly={840} label="A drop of about 500 ft" sub="toward the Feather River" from={60} />
      <Leader ax={1210} ay={348} lx={1180} ly={240} label="Emergency spillway weir" sub="crest 1 ft above the highest normal lake level" from={95} />
      <Leader ax={1250} ay={760} lx={1300} ly={700} label="Natural hillside" sub="no erosion protection" from={130} />
    </Shell>
  );
};

// B10: chute slab cross-section
const Slab: React.FC = () => {
  const f = useCurrentFrame();
  const y0 = 430, T = 225; // 15 in = 225 px
  return (
    <Shell source={`${SCHEM}. ${IFT}, pp. 11–14`}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={0} y={y0 - 90} width={1920} height={90 * fade(f, 5)} fill={WATER} opacity={0.6} />
        <rect x={160} y={y0} width={1600} height={T} fill={CONC} />
        <line x1={160} y1={y0 + 45} x2={1760} y2={y0 + 45} stroke="#5c3a2a" strokeWidth={6} strokeDasharray="22 14" opacity={fade(f, 50)} />
        <rect x={0} y={y0 + T} width={1920} height={1080 - y0 - T} fill={ROCK} />
        <circle cx={960} cy={y0 + T - 60} r={60} fill="#6b5a48" stroke="#2c2c2c" strokeWidth={5} opacity={fade(f, 25)} />
        {[480, 1440].map((x) => <line key={x} x1={x} y1={y0 + 45} x2={x} y2={y0 + T + 75 * 5 * 0.25 * 4 * fade(f, 80, 30)} stroke="#5c3a2a" strokeWidth={10} />)}
        <line x1={960} y1={y0} x2={960} y2={y0 + 105} stroke={theme.white} strokeWidth={2} opacity={fade(f, 40)} />
        <line x1={1700} y1={y0} x2={1700} y2={y0 + T} stroke={theme.white} strokeWidth={2} opacity={fade(f, 15)} />
      </svg>
      <div style={{ position: "absolute", left: 1715, top: y0 + 90, fontSize: 34, fontWeight: 700, opacity: fade(f, 15) }}>15 in</div>
      <div style={{ position: "absolute", left: 975, top: y0 + 30, fontSize: 34, fontWeight: 700, color: "#1a1a1a", opacity: fade(f, 40) }}>7 in</div>
      <Leader ax={960} ay={y0 + T - 60} lx={760} ly={820} side="left" label="Drain pipe set up into the slab" sub="4 in in the design, 6 in as built" from={30} />
      <Leader ax={300} ay={y0 + 45} lx={200} ly={230} label="One layer of steel, near the top" from={55} />
      <Leader ax={1440} ay={y0 + T + 250} lx={1300} ly={900} label="Anchors: 5 ft into the foundation" from={85} />
    </Shell>
  );
};

// B23: uplift
const Uplift: React.FC = () => {
  const f = useCurrentFrame();
  const press = fade(f, 50, 40), lift = interpolate(f, [110, 170], [0, 1], { ...clamp, easing: ease });
  const y0 = 500;
  return (
    <Shell source={`${SCHEM}. ${IFT}, pp. S-1, 29`}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={0} y={y0 - 110} width={1920} height={110} fill={WATER} opacity={0.65} />
        <rect x={0} y={y0 + 120} width={1920} height={460} fill={ROCK} />
        <path d={`M 700 ${y0 + 120} Q 960 ${y0 + 120 + 220 * lift} 1220 ${y0 + 120} Z`} fill={SOIL} />
        <rect x={100} y={y0} width={590} height={120} fill={CONC} />
        <rect x={1230} y={y0} width={590} height={120} fill={CONC} />
        <g transform={`translate(${40 * lift} ${-260 * lift}) rotate(${-14 * lift} 960 ${y0})`}>
          <rect x={700} y={y0} width={520} height={120} fill={CONC} />
        </g>
        <line x1={695} y1={y0 - 110} x2={695} y2={y0 + 125} stroke={WATER} strokeWidth={8} opacity={fade(f, 20)} />
        {Array.from({ length: 6 }).map((_, i) => (
          <path key={i} d={`M ${760 + i * 80} ${y0 + 175} l 0 -40 l -12 16 m 12 -16 l 12 16`} stroke={theme.sepia} strokeWidth={5} fill="none" opacity={press * (1 - lift)} />
        ))}
      </svg>
      <Leader ax={695} ay={y0 + 40} lx={200} ly={130} label="Water forced through cracks and joints" from={20} />
      <Leader ax={960} ay={y0 + 160} lx={1300} ly={820} label="Pressure under the slab" sub="more than slab and anchors could hold" from={55} />
      <Leader ax={960} ay={y0 + 220} lx={1150} ly={950} label="Weathered rock and soil-like material" sub="eroded by the flow" from={150} />
    </Shell>
  );
};

// B32: headcut
const Headcut: React.FC = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [30, 200], [0, 1], { ...clamp, easing: ease });
  const gx = 1700 - 900 * g, gy = 900 - 420 * g;
  return (
    <Shell source={`${SCHEM}. ${IFT}, pp. 26, 39–40`}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={0} y={260} width={520} height={160} fill={WATER} opacity={0.65} />
        <path d="M 0 420 L 520 420 L 520 300 L 600 300 L 640 460 L 1920 1000 L 1920 1080 L 0 1080 Z" fill={ROCK} />
        <path d="M 640 460 L 1920 1000" stroke={SOIL} strokeWidth={40} opacity={0.6} />
        <rect x={520} y={300} width={80} height={160} fill={CONC} />
        <path d={`M 1920 1010 L 1700 900 L ${gx} ${gy}`} stroke="#1a1410" strokeWidth={34} fill="none" strokeLinecap="round" />
        <path d={`M ${gx + 50} ${gy - 70} l -60 25 l 20 -60`} stroke={theme.sepia} strokeWidth={6} fill="none" opacity={fade(f, 60)} />
      </svg>
      <Leader ax={560} ay={320} lx={420} ly={150} side="left" label="Emergency spillway weir" from={10} />
      <Leader ax={gx} ay={gy} lx={1150} ly={300} label="Headcut" sub="erosion moving uphill, toward the weir" from={70} />
      <Leader ax={1500} ay={850} lx={1350} ly={960} label="Erodible soil and rock, no protection" from={110} />
    </Shell>
  );
};

const C: [string, React.FC][] = [
  ["b5", () => <TitleCard kicker="The Last Shift" title="FIFTY YEARS OF NORMAL" sub="Oroville Dam, 1968 to 2017" />],
  ["b6", () => <MapScene basemap="usgs-imagery" center={[-121.5, 39.53]} zoom={11.2} title="Oroville Dam" titleSub="Sierra Nevada foothills, California" source={`USGS The National Map. ${IFT}, p. 7. Locations approximate`}
    lines={[]} pins={[{ coord: [-121.485, 39.538], label: "Oroville Dam", sub: "770 ft", from: 15 }, { coord: [-121.45, 39.6], label: "Lake Oroville", from: 35 },
      { coord: [-121.555, 39.514], label: "City of Oroville", sub: "about 5 miles southwest", from: 80, side: "left" }]} />],
  ["b8", Spillways],
  ["b10", Slab],
  ["b11", () => <ListCard kicker="AS BUILT" title="The chute, according to the IFT" source={`${IFT}, p. 38`} items={["One layer of steel, near the top", "Anchors 5 ft into the foundation", "Drains with no filter", "Stones up to 6 in in the concrete"]} />],
  ["b13", () => <StrikeFact kicker="FOUNDATION" old="Spec: no worse than moderately weathered rock" fact="Relaxed during construction: 50 percent moderately weathered rock or better" source={`${IFT}, p. 49`} />],
  ["b14", () => <Quote kicker="THE DESIGN" text="it would have been reasonable to expect the design to reflect the best practices of the day, which it did not." who="Independent Forensic Team, 2018" source={`${IFT}, p. 48`} />],
  ["b17", () => <Quote kicker="1969" text="mystifying but probably not dangerous as the chute is anchored" who="A 1969 report on the drain flows, quoted by the IFT" source={`${IFT}, p. 21`} sepia />],
  ["b18", () => <Timeline title="Documented chute repairs" source={`${IFT}, p. 19`} events={[{ year: "1977", text: "repair" }, { year: "1985", text: "repair" }, { year: "1997", text: "repair" }, { year: "2009", text: "repair" }, { year: "2013", text: "repair", now: true }]} />],
  ["b19", () => <StrikeFact kicker="THE IFT" old="Unusual" fact="Quickly deemed 'normal'. Repeated repairs were ineffective and possibly detrimental." source={`${IFT}, p. S-1`} />],
  ["b21", () => <Bars title="Peak spillway flows (cubic feet per second)" source={`${IFT}, p. 18`} bars={[
    { label: "1969", value: 82000, text: "almost 82,000", color: theme.sepia }, { label: "1970", value: 110000, text: "over 110,000", color: theme.sepia },
    { label: "1986", value: 137000, text: "about 137,000", color: theme.sepia }, { label: "1 Jan 1997", value: 160000, text: "about 160,000 (record)", color: theme.teal }]} />],
  ["b23", Uplift],
  ["b25", () => <EvidenceBoard surface="desk" focus={0} title="The main spillway chute, February 2017" stamp={{ text: "GATES CLOSED 12:25 PM", from: 40 }} source={`Photos: California Department of Water Resources (public domain). ${IFT}, p. 25`}
    items={[{ src: "ep011/R01.jpg", x: 200, y: 220, w: 900, ar: 0.667, rot: -2, caption: "Aerial, 16 February 2017" }, { src: "ep011/R02.jpg", x: 1200, y: 170, w: 440, ar: 1.5, rot: 3, caption: "27 February 2017", from: 14 }]} />],
  ["b27", () => <ListCard kicker="THE TRADEOFFS" title="Open the gates, or let the lake rise?" source={`${IFT}, p. S-2`} items={["More damage to the chute", "A transmission tower at risk", "Debris flooding the powerhouse", "The lake over the emergency weir"]} />],
  ["b32", Headcut],
  ["b33", () => <Stat big="188,000" label="Evacuation order, 3:44 p.m." sub="12 February 2017, people downstream" source={`${IFT}, p. 26`} />],
  ["b37", () => <Quote kicker="THE FINDING" text="a long-term systemic failure of the California Department of Water Resources (DWR), regulatory, and general industry practices" who="Independent Forensic Team, January 2018" source={`${IFT}, p. S-1`} />],
  ["b39", () => <StrikeFact kicker="THE IFT" old="A failure no one could have seen coming" fact="Although inevitable, was unexpected." source={`${IFT}, p. S-2`} />],
  ["b41", () => <Chain steps={["Thin slab over drains", "Foundation relaxed", "Cracks called normal", "Patches", "A slab lifts", "The hillside erodes", "188,000 evacuated"]} source={IFT} />],
];

const HUD: [string, HudProps][] = [
  ["b1", { kicker: "OROVILLE DAM, CALIFORNIA", label: "770 ft", sub: "the tallest dam in the United States", years: { from: 1968, to: 2017, mark: 2017, text: "February" }, source: `${IFT}, p. 8` }],
  ["b22", { kicker: "7 FEBRUARY 2017 · 10:10 AM", label: "Disturbance in the chute", gauge: { label: "DISCHARGE", value: 52500, max: 100000, unit: "cfs" }, source: `${IFT}, p. 25` }],
];

export const Ep011Scenes: React.FC = () => (
  <Folder name="ep011">
    {C.map(([id, comp]) => <Composition key={id} id={`ep011-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />)}
    {HUD.map(([id, p]) => <Composition key={id} id={`ep011-${id}-ovl`} component={Hud} defaultProps={p} durationInFrames={Math.max(30, (D[id] ?? 300) - 6)} {...base} />)}
    <SubscribeOverlay ep="ep011" />
  </Folder>
);
