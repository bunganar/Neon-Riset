// EP013 Delaware Aqueduct leak: 2D scenes, HUD overlay and the subscribe banner, one composition per beat.
// Facts: episodes/ep013/research.md (NYC DEP factsheet, presentation, FEIS executive summary; Mayor's Office releases).
import React from "react";
import { Composition, Folder, interpolate, useCurrentFrame } from "remotion";
import { TitleCard, Timeline } from "../templates/Graphics";
import { Bars, Chain, ListCard, Quote, Shell, Stat } from "../templates/Cards";
import { Hud, StrikeFact, type HudProps } from "../templates/Board";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import { MapScene } from "../MapScene";
import { Leader, clamp, ease } from "../templates/look";
import { theme } from "../theme";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const fade = (f: number, from: number, len = 18) => interpolate(f, [from, from + len], [0, 1], { ...clamp, easing: ease });
const DEP = "Source: NYC DEP, Delaware Aqueduct Repair Project";
const FEIS = "Source: NYC DEP, Rondout-West Branch Tunnel Repair FEIS, Executive Summary (2012)";
const SCHEM = "Schematic, not to scale";
const ROCK = "#2c3a40";
const LEAK = "#c0392b";

// B10: profile of the Rondout-West Branch Tunnel, depth range, Hudson crossing, weak-rock zones
const Section: React.FC = () => {
  const f = useCurrentFrame();
  const draw = fade(f, 10, 70);
  const x0 = 160;
  const yS = 330; // ground line
  // tunnel line (deep under the ridge, ~600 ft under the river)
  const pts: [number, number][] = [[x0, 520], [420, 560], [640, 760], [900, 700], [1180, 610], [1300, 640], [1420, 610], [1760, 520]];
  const path = pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ");
  return (
    <Shell source={`${SCHEM}. ${FEIS}, p. ES-3`}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={0} y={yS} width={1920} height={1080 - yS} fill={ROCK} />
        <path d={`M0,${yS} L380,${yS - 40} L560,${yS - 120} L720,${yS - 60} L1180,${yS} L1430,${yS} L1920,${yS - 30} L1920,0 L0,0 Z`} fill="#0e1418" />
        <rect x={1180} y={yS - 6} width={250} height={36} fill="#2f6f86" opacity={0.9} />
        <path d={path} fill="none" stroke={theme.teal} strokeWidth={14} strokeDasharray={3000} strokeDashoffset={3000 * (1 - draw)} />
        <rect x={1220} y={590} width={180} height={60} fill="none" stroke={LEAK} strokeWidth={5} opacity={fade(f, 90)} />
        <rect x={560} y={690} width={120} height={80} fill="none" stroke={LEAK} strokeWidth={5} opacity={fade(f, 110)} />
      </svg>
      <Leader ax={1305} ay={yS + 10} lx={1440} ly={180} label="The Hudson" sub="tunnel about 600 ft below the water" from={60} />
      <Leader ax={1300} ay={650} lx={1360} ly={860} label="Roseton" sub="weak rock, lined with steel" from={95} />
      <Leader ax={620} ay={770} lx={260} ly={880} label="Wawarsing" sub="weak rock, lined with steel" from={115} side="right" />
      <div style={{ position: "absolute", left: 160, top: 160, fontSize: 52, fontWeight: 800, opacity: fade(f, 5) }}>Rondout to West Branch</div>
      <div style={{ position: "absolute", left: 160, top: 228, fontSize: 32, color: theme.dim, opacity: fade(f, 20) }}>About 45 miles · 13.5 ft wide · 300 to 2,300 ft deep</div>
    </Shell>
  );
};

// B21: plan view of the bypass under the Hudson
const Bypass: React.FC = () => {
  const f = useCurrentFrame();
  const yR = 540, xW = 640, xE = 1280;
  return (
    <Shell source={`${SCHEM}. ${DEP}; NYC DEP press release, 5 May 2025; ${FEIS.replace("Source: ", "")}`}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={820} y={0} width={280} height={1080} fill="#1d4f5c" opacity={0.7} />
        <line x1={120} y1={yR} x2={1800} y2={yR} stroke={theme.teal} strokeWidth={14} opacity={1 - 0.6 * fade(f, 170)} />
        <rect x={720} y={yR - 26} width={200} height={52} fill="none" stroke={LEAK} strokeWidth={6} opacity={fade(f, 20)} />
        <path d={`M${xW},${yR} C${xW + 120},${yR - 220} ${xE - 120},${yR - 220} ${xE},${yR}`} fill="none" stroke={theme.sepia} strokeWidth={14}
          strokeDasharray={1000} strokeDashoffset={1000 * (1 - fade(f, 60, 70))} />
        {[xW, xE].map((x) => <circle key={x} cx={x} cy={yR} r={20} fill={theme.white} opacity={fade(f, 130)} />)}
        {[760, 880].map((x) => <rect key={x} x={x - 8} y={yR - 30} width={16} height={60} fill={theme.white} opacity={fade(f, 170)} />)}
      </svg>
      <div style={{ position: "absolute", left: 845, top: 90, fontSize: 34, color: theme.white, opacity: fade(f, 5) }}>Hudson River</div>
      <Leader ax={800} ay={yR} lx={260} ly={800} label="Leaks near Roseton" sub="about 95% of the water lost" from={25} side="right" />
      <Leader ax={960} ay={yR - 165} lx={1120} ly={190} label="Bypass tunnel, 2.5 miles" sub="about 600 ft below the river" from={80} />
      <Leader ax={xW} ay={yR} lx={260} ly={300} label="West shaft, Newburgh" sub="connection point" from={135} side="right" />
      <Leader ax={xE} ay={yR} lx={1320} ly={800} label="East shaft, Wappinger" sub="connection point" from={140} />
      <div style={{ position: "absolute", left: 960, top: 890, transform: "translateX(-50%)", fontSize: 34, opacity: fade(f, 175) }}>Then: plug and abandon the leaking section</div>
    </Shell>
  );
};

const C: [string, React.FC][] = [
  ["b5", () => <Stat big="35,000,000" label="Gallons a day, at most" sub="More than the City of Yonkers uses, by DEP's comparison" source={`${DEP}; NYC DEP Delaware Aqueduct factsheet`} />],
  ["b6", () => <TitleCard kicker="The Last Shift" title="THE DRY TUNNEL" sub="The Delaware Aqueduct, 1944 to today" />],
  ["b8", () => <MapScene basemap="usgs-relief" center={[-74.05, 41.38]} zoom={8.3} title="The Delaware Aqueduct" titleSub="85 miles, by gravity" source={`USGS The National Map. ${DEP}. Route approximate`}
    lines={[{ id: "aq", coords: [[-74.42, 41.84], [-74.36, 41.76], [-74.0, 41.58], [-73.95, 41.55], [-73.71, 41.43], [-73.77, 41.08], [-73.87, 40.91]], color: theme.teal, from: 20, to: 120 }]}
    pins={[{ coord: [-74.42, 41.84], label: "Rondout Reservoir", from: 15 }, { coord: [-74.36, 41.76], label: "Wawarsing", sub: "leak, 1992", from: 60, color: LEAK },
      { coord: [-74.0, 41.58], label: "Roseton, near Newburgh", sub: "leak, 1990", from: 80, color: LEAK, side: "left" }, { coord: [-73.71, 41.43], label: "West Branch Reservoir", from: 100 },
      { coord: [-73.87, 40.91], label: "Hillview Reservoir, Yonkers", sub: "to New York City", from: 125 }]} />],
  ["b10", Section],
  ["b13", () => <StrikeFact kicker="THE ROCK" old="Deep rock tunnel: solid all the way" fact="Roseton and Wawarsing: faulted limestone, lined with steel" source={`${FEIS}, p. ES-3; ${DEP}, p. 5`} />],
  ["b16", () => <Bars title="Where the water leaks out" source={`${DEP}, p. 5`} bars={[
    { label: "Roseton, near Newburgh", value: 95, text: "about 95%", color: theme.sepia }, { label: "Wawarsing", value: 5, text: "the rest", color: theme.sepia }]} />],
  ["b19", () => <ListCard kicker="THE PROBLEM" title="One tunnel" source={`${DEP}; ${FEIS}`} items={["Half the city's water", "One tunnel", "Leaking since at least 1990", "Last drained and inspected 1957–58"]} />],
  ["b21", Bypass],
  ["b25", () => <Quote kicker="NYC DEP" text="the largest and most complex repair project in the 180-year history of New York City's water supply system." who="Delaware Aqueduct shutdown factsheet" source="Source: NYC DEP factsheet (2025). Cost: $2 billion (NYC DEP, 5 May 2025)" />],
  ["b27", () => <Timeline title="A fix, still waiting" step={24} source="Source: NYC DEP; NYC Mayor's Office (30 Sept and 18 Nov 2024); NYC DEP press release, 5 May 2025" events={[
    { year: "1990", text: "Leak found" }, { year: "2010", text: "Bypass plan announced" }, { year: "2021", text: "Bypass mostly complete" }, { year: "2023", text: "Test drain, 6 March" },
    { year: "2024", text: "Shutdown begins, then paused" }, { year: "Next", text: "After 2027", now: true }]} />],
  ["b29", () => <StrikeFact kicker="MARCH 2023 TEST" old="Drain the tunnel, then connect" fact="Groundwater could flow in faster than the pumps could remove it" source="Source: NYC DEP, Delaware Aqueduct Repair Update, DRBC meeting, 16 Aug 2023" />],
  ["b31", () => <ListCard kicker="AFTER THE 2023 TEST" title="Bigger pumps" source="Source: NYC DEP, Delaware Aqueduct Repair Update, DRBC meeting, 16 Aug 2023" items={["New pumps: 18 weeks to order", "More power at Shaft 6", "Bigger backup generators", "Larger drop pipes"]} />],
  ["b36", () => <ListCard kicker="NOVEMBER 2024" title="No rain" source="Source: NYC Mayor's Office, 18 Nov 2024" items={["Nov 2: drought watch", "Nov 18: drought warning, first since 2002", "Repair paused", "Aqueduct reopened"]} />],
  ["b38", () => <Quote kicker="NYC DEP, 5 MAY 2025" text="the final connection is not expected to be completed until after 2027." who="New York City Department of Environmental Protection" source="Source: NYC DEP press release 25-018, 5 May 2025" sepia />],
  ["b40", () => <Chain steps={["Weak rock lined in steel", "Leaks found, 1990", "No way to switch it off", "Bypass built", "Pumps too small", "Drought ends the contract"]} source={`${DEP}; NYC Mayor's Office; NYC DEP, 5 May 2025`} />],
];

const HUD: [string, HudProps][] = [
  ["b1", { kicker: "DELAWARE AQUEDUCT · 85 MILES · IN SERVICE SINCE 1944", label: "Rondout Reservoir to New York City", years: { from: 1944, to: 2026, mark: 1990, text: "leak found" }, source: "Source: NYC DEP" }],
];

export const Ep013Scenes: React.FC = () => (
  <Folder name="ep013">
    {C.map(([id, comp]) => <Composition key={id} id={`ep013-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />)}
    {HUD.map(([id, p]) => <Composition key={id} id={`ep013-${id}-ovl`} component={Hud} defaultProps={p} durationInFrames={Math.max(30, (D[id] ?? 300) - 6)} {...base} />)}
    <SubscribeOverlay ep="ep013" />
  </Folder>
);
