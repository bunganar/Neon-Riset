// EP006 Bertha and the SR 99 tunnel: 2D/3D scenes, one composition per beat (lengths from durations.json, rewritten on
// Colab from the real VO). Facts: episodes/ep006/research.md. Claims are attributed (contractors / jury / courts).
import React from "react";
import { Composition, Folder, interpolate, useCurrentFrame } from "remotion";
import { ScaleCompare, Timeline, TitleCard } from "../templates/Graphics";
import { Bars, Chain, DateCard, ListCard, Quote, Shell, Stat } from "../templates/Cards";
import { Model3D, type Model3DProps } from "../templates/Model3D";
import { Leader, clamp, ease } from "../templates/look";
import { theme } from "../theme";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const fade = (f: number, from: number, len = 18) => interpolate(f, [from, from + len], [0, 1], { ...clamp, easing: ease });
const SCHEM = "Schematic, not to scale";
const S = {
  wsdot: "Source: WSDOT, SR 99 Tunnel",
  hl: "Source: HistoryLink.org (essay 10685)",
  hlr: "Source: HistoryLink.org (essays 9982, 9983)",
  court: "Source: The Spokesman-Review / Seattle Times, Oct. 14, 2022",
  ins: "Source: The Columbian, Sept. 15, 2022",
};
const tbm = (p: Partial<Model3DProps>): Model3DProps => ({ file: "test3d/tbm.glb", rotation: [0, 0, -Math.PI / 2], position: [-5, 0, 0], target: [1.5, 0, 0],
  orbit: { from: 0.55, to: 1.05, dist: [19, 15], height: 2.2 }, spin: { parts: ["head", "spokes", "cutters", "cutters2", "hub"], axis: "y", speed: 0.02 },
  source: `Illustration, not Bertha. ${S.hl}`, ...p });
const pipe = (p: Partial<Model3DProps>): Model3DProps => ({ file: "ep006/pipe.glb", target: [8, -10, 0],
  orbit: { from: 0.3, to: 0.65, dist: [70, 55], height: 6 }, source: `${SCHEM}. ${S.court}`, ...p });

const Section: React.FC<{ pit?: boolean; lowered?: boolean; decks?: boolean }> = ({ pit, lowered, decks }) => {
  const f = useCurrentFrame();
  const dig = pit ? fade(f, 15, 80) : 0;
  return (
    <Shell source={pit ? `${SCHEM}. ${S.hl}` : `${SCHEM}. ${S.hl}`}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={0} y={300} width={1920} height={780} fill="#2c2721" />
        <rect x={0} y={285} width={1920} height={18} fill="#33373c" />
        {decks ? <g opacity={fade(f, 10)}>
          <circle cx={960} cy={680} r={300} fill="#141a1f" stroke="#8a8e93" strokeWidth={8} />
          <rect x={720} y={600} width={480} height={18} fill={theme.white} /><rect x={720} y={740} width={480} height={18} fill={theme.white} />
        </g> : <>
          <rect x={200} y={600} width={1000} height={240} fill="#141a1f" stroke="#8a8e93" strokeWidth={4} />
          <rect x={1200} y={590} width={60} height={260} fill="#3b6e55" />
          {pit ? <rect x={1270} y={303} width={260} height={560 * dig} fill="#141a1f" stroke="#8a8e93" strokeWidth={3} /> : null}
          {pit ? <rect x={1300} y={lowered ? 300 + 300 * fade(f, 40, 80) : 590 - 300 * fade(f, 100, 80)} width={60} height={260} fill="#3b6e55" opacity={0.6} /> : null}
        </>}
      </svg>
      {decks ? <Leader ax={960} ay={680} lx={1300} ly={420} label="Two-level highway" sub="inside one bore" from={30} />
        : <Leader ax={1230} ay={700} lx={1150} ly={950} side="left" label={pit ? (lowered ? "Cutterhead lowered back" : "Repair pit from the street") : "Cutterhead"} sub={pit ? (lowered ? "December 2015: digging resumes" : "front end lifted out, March 2015") : ""} from={40} />}
    </Shell>
  );
};

const Bearing: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shell source={`${SCHEM}. ${S.hl}`}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <circle cx={900} cy={560} r={330} fill="#1a2026" stroke="#8a8e93" strokeWidth={6} />
        <circle cx={900} cy={560} r={210} fill="none" stroke={theme.sepia} strokeWidth={40} opacity={0.8} />
        <circle cx={900} cy={560} r={250} fill="none" stroke="#c0452b" strokeWidth={10} strokeDasharray="30 18" opacity={fade(f, 40)} />
        <circle cx={900} cy={560} r={90} fill="#2f3439" />
      </svg>
      <Leader ax={1110} ay={560} lx={1350} ly={380} label="Main bearing" sub="the ring the cutterhead turns on" from={20} />
      <Leader ax={1050} ay={760} lx={1350} ly={800} label="Seals" sub="inspections found problems here" from={50} />
    </Shell>
  );
};

const C: [string, React.FC][] = [
  ["b2", () => <Model3D {...tbm({ kicker: "BERTHA", label: "57.5 ft · 326 ft · 7,000 tons", sub: "stopped December 6, 2013" })} />],
  ["b4", () => <ListCard kicker="THE VERDICT, 2019" title="Jury: claim denied" items={["Contractors pay WSDOT $57.2 million", "for 867 days of delay"]} source={S.court} />],
  ["b5", () => <TitleCard kicker="The Last Shift" title="STUCK" sub="Bertha and the SR 99 tunnel, 2001 to 2022" />],
  ["b6e", () => <Quote kicker="1972: A TUNNEL PRICED AT $100 MILLION" text="So much for tearing it down" who="The Seattle Times" source={S.hlr} sepia />],
  ["b6f", () => <DateCard date="OCTOBER 1989" title="Loma Prieta earthquake" sub="the double-decked Cypress Viaduct in Oakland collapses" source={S.hlr} />],
  ["b7", () => <DateCard date="FEBRUARY 28, 2001" title="Magnitude 6.8" sub="viaduct foundations shift up to five inches" source={`${S.wsdot}; ${S.hlr}`} />],
  ["b8a", () => <ListCard kicker="UW TRANSPORTATION CENTER STUDY" title="Why the viaduct was at risk" items={["Built before the 1971 code changes", "Too little transverse reinforcement", "1930s fill: liquefaction risk"]} source={S.hlr} />],
  ["b8c", () => <Stat big="5½ in" label="columns sunk near Yesler Way by 2009" sub="braced; lane and weight limits" source={S.hlr} color={theme.sepia} />],
  ["b9", () => <ListCard kicker="MORE THAN 90 ALTERNATIVES" title="How to replace it" items={["A new viaduct", "A cut-and-cover tunnel", "A bridge across the bay", "Surface streets only"]} source={`${S.wsdot}; ${S.hl}`} />],
  ["b9a", () => <Timeline title="Ten years of deciding" source={S.hlr} events={[{ year: "2001", text: "earthquake" }, { year: "2004", text: "cut-and-cover chosen" },
    { year: "2007", text: "voters reject both", promise: true }, { year: "2009", text: "deep-bored tunnel", now: true }]} />],
  ["b9b", () => <Bars title="Seattle advisory vote, March 13, 2007" source={S.hlr} bars={[{ label: "Against the tunnel", value: 70, text: "70%", color: theme.sepia }, { label: "Against a new viaduct", value: 57, text: "57%", color: theme.sepia }]} />],
  ["b10", () => <DateCard date="2009" title="One deep-bored tunnel" sub="the viaduct stays open above it" source={S.wsdot} />],
  ["b12", () => <Section decks />],
  ["b13", () => <Model3D {...tbm({ kicker: "HITACHI ZOSEN, OSAKA", label: "The world's largest-diameter TBM", sub: "WSDOT's description" })} />],
  ["b15", () => <ScaleCompare title="How tall" direction="up" source={S.hl} items={[{ label: "Bertha's cutterhead", sub: "57.5 ft", value: 57.5, color: "teal" }, { label: "A five-story building", sub: "about the same", value: 57.5, color: "grey" }]} />],
  ["b16", () => <Quote kicker="THE NAME" text="Bertha Landes, Seattle's first female mayor, elected 1926" who="chosen in a schoolchildren's contest" source={S.hl} sepia />],
  ["b16a", () => <Stat big="8,000+" label="followers of @BerthaDigsSR99" sub="within a year of the name" source={S.hl} />],
  ["b18", () => <Timeline title="An old idea, scaled up" source={S.hl} events={[{ year: "1818", text: "Brunel's shield" }, { year: "1874", text: "circular shield" }, { year: "2013", text: "Bertha", now: true }]} />],
  ["b19", () => <Model3D {...tbm({ orbit: { from: 1.2, to: 1.6, dist: [17, 13], height: 1.5 }, label: "Grind, line, push", sub: "concrete rings behind the shield" })} />],
  ["b20", () => <ListCard kicker="THE ROUTE" title="9,270 feet under downtown" items={["From near the stadiums", "To north of downtown, near the Space Needle", "Deepest: about 200 ft"]} source={`${S.hl}; ${S.wsdot}`} />],
  ["b24", () => <Stat big="1,000 ft" label="by December 5, 2013" sub="about one-ninth of the route" source={S.hl} />],
  ["b25", () => <Model3D {...pipe({ label: "December 6, 2013", sub: "rising resistance at the front" })} />],
  ["b26", Bearing],
  ["b27", () => <Model3D {...pipe({ orbit: { from: 0.9, to: 1.2, dist: [45, 35], height: 4 }, target: [13, -8, 0], label: "A 119-ft steel test pipe", sub: "the contractors' account" })} />],
  ["b28", () => <ListCard kicker="WHAT CAUSED IT?" title="Two sides" items={["Contractors: the pipe started it", "State: disputed", "Decided by a jury, 2019"]} source={S.court} />],
  ["b29", () => <Section pit />],
  ["b32", () => <Section pit lowered />],
  ["b34", () => <DateCard date="OCTOBER 3, 2016" title="Halfway" sub="deep beneath Pike Place Market" source={S.hl} />],
  ["b35", () => <DateCard date="APRIL 4, 2017" title="Breakthrough" sub="nearly 2½ years after the target" source={S.hl} />],
  ["b39", () => <Bars title="The money ($ millions)" source={S.court} bars={[{ label: "Tunnel construction contract", value: 1350, text: "$1,350 m", color: theme.grey },
    { label: "Contractors' request, up to", value: 642, text: "$642 m", color: theme.sepia }, { label: "Judge's cap", value: 300, text: "$300 m", color: theme.sepia }]} />],
  ["b42", () => <Timeline title="The appeals" source={S.court} events={[{ year: "2019", text: "jury verdict" }, { year: "June 2022", text: "appeals court upholds" }, { year: "Oct 2022", text: "Supreme Court declines", now: true }]} />],
  ["b43", () => <Quote kicker="SEPTEMBER 2022, UNANIMOUS" text="Insurers do not have to reimburse the state for the two years of delay" who="Washington Supreme Court (summary)" source={S.ins} />],
  ["b45", () => <Chain steps={["2001 quake", "Keep the viaduct open", "One deep bore", "Biggest machine", "1,000 ft: stop", "Two years, a pit, a jury"]} upTo={4} source={`${S.wsdot}; ${S.hl}; ${S.court}`} />],
  ["b46", () => <Chain steps={["2001 quake", "Keep the viaduct open", "One deep bore", "Biggest machine", "1,000 ft: stop", "Two years, a pit, a jury"]} source={`${S.wsdot}; ${S.hl}; ${S.court}`} />],
];

export const Ep006Scenes: React.FC = () => (
  <Folder name="ep006">
    {C.map(([id, comp]) => <Composition key={id} id={`ep006-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />)}
  </Folder>
);
