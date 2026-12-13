// EP010 Chicago reversed a river: 2D scenes, HUD overlays and the subscribe banner, one composition per beat.
// Facts: episodes/ep010/research.md (MWRD history; "A River Reversed", MWRD; U.S. Supreme Court opinions via LII).
// Board scans: sources.md rows R01-R03 (public/ep010/, copied in by notebook B).
import React from "react";
import { Composition, Folder, interpolate, useCurrentFrame } from "remotion";
import { TitleCard, Timeline } from "../templates/Graphics";
import { Bars, Chain, DateCard, ListCard, Quote, Shell, Stat } from "../templates/Cards";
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
  h: "Source: MWRD, Our History",
  r: "Source: \"A River Reversed\" (C. Brown, 2021), published by MWRD",
  s06: "Source: Missouri v. Illinois, 200 U.S. 496 (1906)",
  s29: "Source: Wisconsin v. Illinois, 278 U.S. 367 (1929)",
  s30: "Source: Wisconsin v. Illinois, 281 U.S. 179 (1930)",
};
const WATER = "#1d5c63", ROCK = "#4a4038";

const Tunnels: React.FC = () => {
  const f = useCurrentFrame();
  const t = fade(f, 20, 60), plume = fade(f, 90, 80);
  return (
    <Shell source={`${SCHEM}. ${S.r}`}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={0} y={420} width={1920} height={300} fill={WATER} opacity={0.7} />
        <rect x={0} y={720} width={1920} height={360} fill={ROCK} />
        <rect x={0} y={360} width={300} height={720} fill="#3a3a36" />
        <line x1={300} y1={790} x2={300 + 1400 * t} y2={790} stroke={theme.white} strokeWidth={12} />
        <rect x={300 + 1400 * t - 14} y={600} width={28} height={190} fill={theme.white} opacity={t} />
        <ellipse cx={300} cy={470} rx={80 + 1300 * plume} ry={40 + 20 * plume} fill="#7a6a3a" opacity={0.55 * plume} />
      </svg>
      <div style={{ position: "absolute", left: 80, top: 300, fontSize: 30, color: theme.dim }}>shore</div>
      <Leader ax={300 + 1400 * t} ay={620} lx={1450} ly={250} label="Intake tunnels, 2 miles out" sub="1864 and 1874" from={60} />
      <Leader ax={700} ay={470} lx={600} ly={230} side="left" label="Sewage plume" sub="from the river into the lake" from={110} />
    </Shell>
  );
};

const CanalSection: React.FC = () => {
  const f = useCurrentFrame();
  const cut = fade(f, 15, 70);
  const W = 160 * 6, H = 24 * 13, x0 = 960 - W / 2, y0 = 380;
  return (
    <Shell source={`${SCHEM}. ${S.r}`}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={0} y={y0} width={1920} height={700} fill={ROCK} />
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={0} y1={y0 + 40 + i * 70} x2={1920} y2={y0 + 30 + i * 70} stroke="#5a5048" strokeWidth={3} />)}
        <rect x={x0} y={y0} width={W} height={H * cut} fill={theme.bg} />
        <rect x={x0} y={y0 + H * 0.35} width={W} height={H * 0.65 * fade(f, 90, 40)} fill={WATER} opacity={0.8} />
        <line x1={x0} y1={y0 + H + 30} x2={x0 + W} y2={y0 + H + 30} stroke={theme.white} strokeWidth={2} opacity={fade(f, 60)} />
        <line x1={x0 + W + 30} y1={y0} x2={x0 + W + 30} y2={y0 + H} stroke={theme.white} strokeWidth={2} opacity={fade(f, 60)} />
      </svg>
      <div style={{ position: "absolute", left: 960, top: y0 + H + 45, transform: "translateX(-50%)", fontSize: 40, fontWeight: 700, opacity: fade(f, 60) }}>160 ft wide</div>
      <div style={{ position: "absolute", left: x0 + W + 50, top: y0 + H / 2 - 25, fontSize: 40, fontWeight: 700, opacity: fade(f, 60) }}>24 ft deep</div>
      <div style={{ position: "absolute", left: 120, top: 160, fontSize: 56, fontWeight: 800, opacity: fade(f, 5) }}>15 miles of solid rock</div>
      <div style={{ position: "absolute", left: 120, top: 240, fontSize: 36, color: theme.sepia, opacity: fade(f, 30) }}>Willow Springs to Lockport · 8,000 tons of dynamite</div>
    </Shell>
  );
};

const flowLine = [[-87.62, 41.889], [-87.68, 41.85], [-87.8, 41.8], [-87.95, 41.7], [-88.06, 41.59], [-88.08, 41.52], [-88.84, 41.35], [-89.59, 40.69], [-90.43, 40.02], [-90.43, 38.97], [-90.2, 38.63]] as [number, number][];

const C: [string, React.FC][] = [
  ["b5", () => <TitleCard kicker="The Last Shift" title="TURNED AROUND" sub="Chicago, 1833 to 1938" />],
  ["b7", () => <MapScene basemap="usgs-imagery" center={[-87.83, 41.8]} zoom={9.4} title="Two watersheds" titleSub="east to the lake, west to the Mississippi" source={`USGS The National Map. ${S.r}. Locations approximate`}
    lines={[{ id: "chi", coords: [[-87.72, 41.9], [-87.64, 41.887], [-87.61, 41.889]], color: theme.teal, from: 20, to: 60 },
      { id: "dp", coords: [[-87.86, 42.05], [-87.84, 41.9], [-87.82, 41.8], [-87.95, 41.7], [-88.06, 41.59]], color: theme.sepia, from: 50, to: 100 }]}
    pins={[{ coord: [-87.6, 41.89], label: "Chicago River → Lake Michigan", from: 30 }, { coord: [-87.95, 41.7], label: "Des Plaines → Mississippi", from: 80, side: "left" },
      { coord: [-87.75, 41.82], label: "The low divide", sub: "a ridge across the portage", from: 110 }]} />],
  ["b9", () => <Bars title="Cholera deaths, Chicago" source={S.r} bars={[{ label: "1849", value: 678, text: "678", color: theme.sepia }, { label: "1854", value: 1400, text: "more than 1,400", color: theme.sepia }]} />],
  ["b11", () => <StrikeFact kicker="1855–1860s" old="New sewers would clean up the city." fact="The sewers still emptied into the river, and the river into the lake." source={S.r} />],
  ["b13", Tunnels],
  ["b16", () => <StrikeFact kicker="2 AUGUST 1885" old="The legend: the storm killed thousands." fact="An offshore wind kept the plume from the intakes. Later reports sensationalized the deaths." source={S.r} />],
  ["b18", () => <DateCard date="29 May 1889" title="The Enabling Act" sub="An Act to Create Sanitary Districts and to Remove Obstructions in the Des Plaines and Illinois Rivers" source={S.h} />],
  ["b19", () => <Stat big="70,958 to 242" label="The vote for the Sanitary District" sub="185 square miles" source={S.h} />],
  ["b20", () => <EvidenceBoard surface="cork" focus={0} title="The Chicago Sanitary and Ship Canal, 1892–1900" stamp={{ text: "SHOVEL DAY · 3 SEPT 1892", from: 45 }} source={`Photos: Wikimedia Commons (public domain); Gillette, Rock Excavation, 1904. ${S.r}`}
    items={[{ src: "ep010/R01.jpg", x: 260, y: 300, w: 820, ar: 0.6, rot: -2, caption: "Digging the Chicago drainage canal" },
      { src: "ep010/R02.jpg", x: 1180, y: 200, w: 470, ar: 1.16, rot: 3, caption: "Rock excavation (Gillette, 1904)", from: 14 }]} />],
  ["b21", CanalSection],
  ["b23", () => <ListCard kicker="1892–1900" title="The Chicago School of Earth Moving" source={`${S.r}; ${S.h}`} items={["Up to 52 steam shovels at once", "193 drills", "8,000 tons of dynamite", "Methods later used at Panama"]} />],
  ["b25", () => <EvidenceBoard surface="slate" focus={0} title="Lockport controlling works" stamp={{ text: "7 GATES · 160-FT BEAR TRAP DAM", from: 40 }} source={`Photo: Library of Congress (public domain). ${S.r}`}
    items={[{ src: "ep010/R03.jpg", x: 560, y: 220, w: 800, ar: 0.79, rot: 1, caption: "Chicago drainage canal & controlling works, Lockport (1898–1910)" }]} />],
  ["b28", () => <MapScene basemap="pd-vector" center={[-89.1, 40.25]} zoom={6.3} title="Downstream" titleSub="Chicago to St. Louis: 357 miles" source={`Natural Earth. ${S.s06}. Route approximate`}
    lines={[{ id: "flow", coords: flowLine, color: theme.sepia, from: 15, to: 120 }]}
    pins={[{ coord: [-87.63, 41.88], label: "Chicago", from: 10 }, { coord: [-88.06, 41.59], label: "Lockport", from: 35, side: "left" }, { coord: [-90.2, 38.63], label: "St. Louis", sub: "357 miles downstream", from: 120 }]} />],
  ["b29", () => <Quote kicker="MISSOURI'S CLAIM" text="1,500 tons of poisonous filth daily into the Mississippi" who="Missouri v. Illinois, as quoted by the Court" source={S.s06} sepia />],
  ["b30", () => <Bars title="Typhoid deaths in St. Louis (Missouri's figures, disputed)" source={S.s06} bars={[1899, 1900, 1901, 1902, 1903].map((y, i) => ({ label: String(y), value: [131, 154, 181, 216, 281][i], text: String([131, 154, 181, 216, 281][i]), color: theme.sepia }))} />],
  ["b33", () => <MapScene basemap="pd-vector" center={[-83.5, 43.8]} zoom={4.7} title="Six states sue" titleSub="8,500 cubic feet per second (1925 permit)" source={`Natural Earth. ${S.s29}. Locations approximate`} lines={[]}
    pins={[{ coord: [-89.4, 44.5], label: "Wisconsin", from: 10 }, { coord: [-94.3, 46.3], label: "Minnesota", from: 20, side: "left" }, { coord: [-84.6, 43.6], label: "Michigan", from: 30 },
      { coord: [-82.8, 40.3], label: "Ohio", from: 40 }, { coord: [-77.6, 40.9], label: "Pennsylvania", from: 50 }, { coord: [-75.5, 43.0], label: "New York", from: 60 }, { coord: [-87.63, 41.88], label: "Chicago", from: 75, side: "left" }]} />],
  ["b34", () => <Bars title="Lake levels lowered by the diversion (Special Master)" source={S.s29} bars={[{ label: "Michigan and Huron", value: 6, text: "about 6 inches", color: theme.sepia }, { label: "Erie and Ontario", value: 5, text: "about 5 inches", color: theme.sepia }]} />],
  ["b35", () => <Timeline title="The 1930 decree: cubic feet per second" source={`${S.s30}. Plus domestic pumpage`} events={[{ year: "1930", text: "6,500" }, { year: "1935", text: "5,000" }, { year: "1938", text: "1,500", now: true }]} />],
  ["b36", () => <Quote kicker="WISCONSIN v. ILLINOIS, 1930" text="They must find out a way at their peril." who="Justice Oliver Wendell Holmes" source={S.s30} />],
  ["b38", () => <Chain steps={["Sewers into the river", "The river into the lake", "A canal to send it west", "Opened early", "St. Louis sues", "Six states sue", "Treatment"]} source={`${S.h}; ${S.r}; ${S.s06}; ${S.s30}`} />],
];

const HUD: [string, HudProps][] = [
  ["b1", { kicker: "LOCKPORT, ILLINOIS", label: "The river runs backwards", years: { from: 1833, to: 1938, mark: 1900, text: "the canal opens" }, source: S.r }],
  ["b41", { kicker: "LOCKPORT TODAY", label: "A 38-ft drop", sub: "powerhouse on the National Register of Historic Places", gauge: { label: "DROP", value: 38, max: 50, unit: "ft" }, source: S.h }],
];

export const Ep010Scenes: React.FC = () => (
  <Folder name="ep010">
    {C.map(([id, comp]) => <Composition key={id} id={`ep010-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />)}
    {HUD.map(([id, p]) => <Composition key={id} id={`ep010-${id}-ovl`} component={Hud} defaultProps={p} durationInFrames={Math.max(30, (D[id] ?? 300) - 6)} {...base} />)}
    <SubscribeOverlay ep="ep010" />
  </Folder>
);
