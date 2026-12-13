// EP004 Stuxnet (2010): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
import React from "react";
import { Composition, Folder } from "remotion";
import { Cyber3D } from "../templates/Cyber3D";
import { TitleCard } from "../templates/Graphics";
import { ListCard } from "../templates/Cards";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const ISIS = "Source: IAEA Data & ISIS Analysis (Dec 22, 2010)";
const CCDCOE = "Source: NATO CCDCOE Stuxnet Facts Report (2012)";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="isometric" kicker="2010 · NATANZ ENRICHMENT HALL" title="~1,000 CENTRIFUGES DAMAGED" sub="Out of nearly 9,000 IR-1 centrifuges — while control gauges looked normal" callout="AIR-GAPPED TARGET" calloutSub="First widely documented cyber-physical weapon" accent="red" source={ISIS} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="STUXNET" sub="The First Digital Weapon" />],
  ["b5", () => <Cyber3D mode="sandbox" kicker="MALWARE ENGINEERING" title="4 WINDOWS ZERO-DAYS" sub="Digitally signed with stolen Realtek & JMicron certificates" callout="USB AIR-GAP JUMP" calloutSub="Silent until detecting exact Siemens target hardware" accent="red" source={CCDCOE} />],
  ["b7", () => <Cyber3D mode="network" kicker="INDUSTRIAL SABOTAGE" title="SIEMENS S7-300 PLC" sub="Altered centrifuge rotor frequencies while replaying normal telemetry" callout="CONTROL-ROOM ILLUSION" calloutSub="Operators saw normal readings as rotors warped" accent="red" source={CCDCOE} />],
  ["b9", () => <Cyber3D mode="monolith" kicker="ATTRIBUTION BOUNDARY" title="WIDELY ATTRIBUTED" sub="No official government admission · No court ruling on authorship" callout="VERIFIED FACTS ONLY" calloutSub="Complexity pointed to nation-state engineering resources" accent="blue" source={ISIS} />],
  ["b10", () => <ListCard kicker="SYSTEMIC LESSONS · CYBER-PHYSICAL ERA" title="What Stuxnet Proved" source={CCDCOE} items={[
    "Air-gapped facilities remain reachable through removable media and supply chains",
    "Digital code can physically destroy industrial machinery",
    "Control-room telemetry can be spoofed while sabotage unfolds",
  ]} />],
];

export const Ep004Scenes: React.FC = () => (
  <Folder name="ep004">
    {C.map(([id, comp]) => (
      <Composition key={id} id={`ep004-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />
    ))}
    <SubscribeOverlay ep="ep004" />
  </Folder>
);
