// EP007 Covered bridges: 2D/3D scenes, one composition per beat (lengths from durations.json, rewritten on Colab from
// the real VO). Facts: episodes/ep007/research.md. Models: tools/sculta/ep007_lattice.sculta, ep007_long.sculta (schematic).
import React from "react";
import { Composition, Folder, interpolate, useCurrentFrame } from "remotion";
import { Timeline, TitleCard } from "../templates/Graphics";
import { Bars, Chain, DateCard, ListCard, Shell } from "../templates/Cards";
import { Model3D, type Model3DProps } from "../templates/Model3D";
import { Leader, clamp, ease } from "../templates/look";
import { theme } from "../theme";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const fade = (f: number, from: number, len = 18) => interpolate(f, [from, from + len], [0, 1], { ...clamp, easing: ease });
const SCHEM = "Schematic, not to scale";
const S = {
  cbm: "Source: FHWA, Covered Bridge Manual (2005)",
  asce: "Source: ASCE, Cornish-Windsor Covered Bridge",
  nps: "Source: National Park Service, Old Blenheim Bridge",
  asceb: "Source: ASCE, Blenheim Bridge",
  fhwa: "Source: FHWA, NHCBP; TechBrief FHWA-HRT-07-041",
};
const lattice = (p: Partial<Model3DProps>): Model3DProps => ({ file: "ep007/lattice.glb", target: [20, 2, 0],
  orbit: { from: 0.5, to: 0.95, dist: [70, 55], height: 8 }, source: `${SCHEM}. ${S.cbm}`, ...p });
const long = (p: Partial<Model3DProps>): Model3DProps => ({ file: "ep007/long.glb", target: [32, 3, 0],
  orbit: { from: 0.45, to: 0.85, dist: [100, 80], height: 10 }, source: `${SCHEM}. ${S.nps}`, ...p });

const Rot: React.FC = () => {
  const f = useCurrentFrame();
  const rain = fade(f, 10, 30);
  const truss = (x: number, wet: boolean) => (
    <g>
      <rect x={x} y={420} width={620} height={14} fill="#7a5a3a" /><rect x={x} y={640} width={620} height={14} fill="#7a5a3a" />
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={x + i * 124} y1={434} x2={x + i * 124 + 124} y2={640} stroke="#7a5a3a" strokeWidth={10} />)}
      {wet ? [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={x + i * 124} cy={640} r={18} fill="#3b2a1d" opacity={fade(f, 50 + i * 10)} />) : null}
    </g>
  );
  return (
    <Shell source={`${SCHEM}. ${S.cbm}`}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={150 + ((i * 53) % 700)} y1={(i * 97 + f * 16) % 420} x2={140 + ((i * 53) % 700)} y2={(i * 97 + f * 16) % 420 + 28} stroke={theme.white} strokeWidth={2} opacity={0.4 * rain} />)}
        {truss(150, true)}
        <path d="M 1110 420 L 1420 300 L 1730 420 Z" fill="#5a2b20" opacity={fade(f, 20)} />
        <rect x={1110} y={420} width={620} height={234} fill="#5d4a36" opacity={0.25} />
        {truss(1110, false)}
      </svg>
      <Leader ax={460} ay={650} lx={360} ly={880} label="Open truss" sub="joints soak, dry, soak: rot" from={60} />
      <Leader ax={1420} ay={360} lx={1300} ly={880} label="Covered truss" sub="roof and walls keep it dry" from={80} />
    </Shell>
  );
};

const C: [string, React.FC][] = [
  ["b2", () => <Model3D {...lattice({ kicker: "A COVERED BRIDGE", label: "Trusses inside a roof", sub: "the cover protects the structure" })} />],
  ["b3", () => <Bars title="Covered bridges in the United States" source={`${S.cbm}; FHWA TechBrief 07-041`} bars={[{ label: "At one time (reported)", value: 14000, text: "as many as 14,000", color: theme.sepia }, { label: "Surviving, 2005", value: 900, text: "fewer than 900" }]} />],
  ["b5", () => <TitleCard kicker="The Last Shift" title="THE ROOF" sub="America's covered bridges, 1804 to today" />],
  ["b6", Rot],
  ["b9", () => <Model3D {...lattice({ orbit: { from: 1.2, to: 1.5, dist: [40, 30], height: 10 }, label: "Replace the skin", sub: "keep the skeleton" })} />],
  ["b11", () => <Timeline title="Patented trusses" source={`${S.cbm}; ${S.asce}`} events={[{ year: "1790", text: "patent office opens" }, { year: "1806", text: "Burr" }, { year: "1817", text: "Burr arch" }, { year: "1820", text: "Town lattice" }, { year: "1830", text: "Long", now: true }]} />],
  ["b12", () => <DateCard date="1836" title="The patent office burns" sub="all patent records to that date lost" source={S.cbm} />],
  ["b13", () => <Model3D {...long({ label: "Arch + truss", sub: "the Burr arch idea, patented 1817", source: `${SCHEM}. ${S.cbm}` })} />],
  ["b14", () => <DateCard date="ABOUT 1804" title="Union Bridge, Hudson River" sub="Lansingburgh to Waterford, New York — Theodore Burr" source={S.cbm} />],
  ["b15", () => <Model3D {...lattice({ orbit: { from: 0.1, to: 0.35, dist: [55, 45], height: 4 }, label: "Town lattice truss", sub: "patented 1820 · wooden pegs" })} />],
  ["b17", () => <DateCard date="RICHMOND, 1838" title="2,820 ft, nine spans" sub="the longest Town lattice bridge — destroyed 1865" source={S.asce} />],
  ["b18", () => <Timeline title="Wood, then iron" source={S.asce} events={[{ year: "1820", text: "Town patent" }, { year: "1821", text: "Town considers iron" }, { year: "1859", text: "first iron lattice truss", now: true }]} />],
  ["b19", () => <Model3D {...long({ orbit: { from: 0.1, to: 0.35, dist: [75, 60], height: 3 }, label: "Long truss", sub: "patented 1830 · X's in boxes", source: `${SCHEM}. ${S.cbm}` })} />],
  ["b20", () => <ListCard kicker="WILLIAM HOWE" title="Iron rods for verticals" items={["Same box-and-X idea", "Verticals made of iron rods", "A structural analysis with the patent"]} source={S.cbm} />],
  ["b22", () => <Timeline title="Cornish–Windsor: four bridges" source={S.asce} events={[{ year: "1796", text: "lost in 1824 flood", promise: true }, { year: "1824", text: "washed away", promise: true }, { year: "1849", text: "washed away", promise: true }, { year: "1866", text: "still standing", now: true }]} />],
  ["b23", () => <Model3D {...lattice({ orbit: { from: 0.3, to: 0.6, dist: [90, 70], height: 12 }, label: "1866 · 460 ft · Town lattice", sub: "cost $9,000; a toll bridge", source: `${SCHEM}. ${S.asce}` })} />],
  ["b25", () => <ListCard kicker="CORNISH–WINDSOR TODAY" title="Still in regular use" items={["Longest wooden bridge in the U.S.", "Longest two-span covered bridge in the world"]} source={S.asce} />],
  ["b28", () => <Model3D {...long({ label: "Old Blenheim Bridge, 1855", sub: "210 ft single span · Long truss + center arch" })} />],
  ["b32", () => <Timeline title="Blenheim and the river" source={S.nps} events={[{ year: "1869", text: "flood cuts the bank" }, { year: "1895", text: "iron extension" }, { year: "1930", text: "iron cracks under ice", promise: true }, { year: "1932", text: "new bridge; old one kept", now: true }]} />],
  ["b35", () => <Model3D {...long({ orbit: { from: 0.85, to: 1.2, dist: [140, 160], height: 20 }, label: "Swept away", sub: "Landmark status withdrawn, 2015" })} />],
  ["b37", () => <ListCard kicker="FEDERAL PROGRAM" title="Historic covered bridges" items={["TEA-21, Section 1224", "Preserve, rehabilitate, restore", "For bridges on or eligible for the National Register"]} source={S.fhwa} />],
  ["b38", () => <Model3D {...lattice({ orbit: { from: 1.4, to: 1.7, dist: [22, 16], height: -1 }, target: [20, 0.5, 0], label: "Strengthening, hidden", sub: "glass-fibre plates and rods in the timber (FHWA research)", source: `${SCHEM}. ${S.fhwa}` })} />],
  ["b40", () => <Chain steps={["Wood rots", "Add a roof", "Patented trusses", "Iron, floods, fire", "14,000 → under 900", "The roofed ones remain"]} upTo={3} source={`${S.cbm}; ${S.asce}`} />],
  ["b41", () => <Chain steps={["Wood rots", "Add a roof", "Patented trusses", "Iron, floods, fire", "14,000 → under 900", "The roofed ones remain"]} source={`${S.cbm}; ${S.asce}`} />],
];

export const Ep007Scenes: React.FC = () => (
  <Folder name="ep007">
    {C.map(([id, comp]) => <Composition key={id} id={`ep007-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />)}
  </Folder>
);
