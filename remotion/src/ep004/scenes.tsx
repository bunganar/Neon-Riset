// EP004 Stuxnet (2010): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
import React from "react";
import { Composition, Folder } from "remotion";
import { Cyber3D } from "../templates/Cyber3D";
import { Timeline, TitleCard } from "../templates/Graphics";
import { Bars, Chain, ListCard, Quote, Stat } from "../templates/Cards";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import { theme } from "../theme";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const ISIS = "Source: IAEA Data & ISIS Analysis (Dec 22, 2010)";
const CCDCOE = "Source: NATO CCDCOE Stuxnet Facts Report (2012)";
const SYMANTEC = "Source: Symantec W32.Stuxnet Dossier";
const AFCEA = "Source: AFCEA History of Stuxnet";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="isometric" kicker="2010 · NATANZ ENRICHMENT HALL" title="~1,000 CENTRIFUGES DAMAGED" sub="Out of nearly 9,000 IR-1 centrifuges — while control gauges looked normal" callout="AIR-GAPPED TARGET" calloutSub="First widely documented cyber-physical weapon" accent="red" source={ISIS} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="STUXNET" sub="The First Digital Weapon" />],
  ["b5", () => <Timeline title="Evolution of the Stuxnet Campaign" source={`${SYMANTEC} & ${CCDCOE}`} events={[
    { year: "2007–2009", text: "Stuxnet 0.5 valve-closing variant" },
    { year: "JUN 2010", text: "Discovered by VirusBlokAda", now: true },
    { year: "DEC 2010", text: "ISIS Natanz centrifuge report" },
    { year: "JUN 24, 2012", text: "Embedded self-kill date" },
  ]} />],
  ["b7", () => <Cyber3D mode="sandbox" kicker="MALWARE ENGINEERING" title="4 WINDOWS ZERO-DAYS" sub="Digitally signed with stolen Realtek & JMicron certificates" callout="USB AIR-GAP JUMP" calloutSub="Included Windows Shell LNK shortcut vulnerability" accent="red" source={CCDCOE} />],
  ["b9", () => <Cyber3D mode="network" kicker="PRECISION TARGETING" title="SIEMENS STEP 7 & PLCS" sub="Hunted exclusively for S7-315 and S7-417 controllers" callout="FARARO PAYA & VACON" calloutSub="Checked frequency converters before activating payload" accent="blue" source={CCDCOE} />],
  ["b11", () => <Cyber3D mode="isometric" kicker="CENTRIFUGE SABOTAGE" title="1,064 HZ -> 1,410 HZ -> 2 HZ" sub="Pushed IR-1 rotors into destructive mechanical resonance" callout="15-MINUTE SPIKES" calloutSub="Warped spinning aluminum cylinders inside casings" accent="red" source={CCDCOE} />],
  ["b13", () => <Chain steps={["PLC Logic Altered", "Sensor Feedback Spoofed", "Control Room Sees Normal"]} source={AFCEA} />],
  ["b15", () => <Quote kicker="STRATEGIC IMPACT" text="A paradigm-shifting superworm bridging digital code and physical destruction." who="NATO CCDCOE Stuxnet Facts Report" source={CCDCOE} />],
  ["b17", () => <Cyber3D mode="globe" kicker="SEPTEMBER 2010 TELEMETRY" title="~100,000 INFECTED HOSTS" sub="Spread across more than 155 countries after escaping Natanz" callout="VIRUSBLOKADA · BELARUS" calloutSub="First flagged publicly on June 17, 2010" accent="red" source={SYMANTEC} />],
  ["b19", () => <Bars title="Geographic Concentration of Infections (Symantec)" source={SYMANTEC} bars={[
    { label: "Infected STEP 7 Systems in Iran", value: 68, text: "~67–68%", color: theme.red },
    { label: "All Infected Hosts in Iran", value: 60, text: "~58–60%", color: theme.sepia },
    { label: "Rest of World (155+ Countries)", value: 40, text: "~40–42%", color: theme.teal },
  ]} />],
  ["b21", () => <Stat big="~984" label="IR-1 Centrifuges Replaced at Natanz" sub="Out of nearly 9,000 deployed (commonly rounded to ~1,000)" color={theme.red} source={ISIS} />],
  ["b23", () => <Cyber3D mode="monolith" kicker="ATTRIBUTION BOUNDARY" title="WIDELY ATTRIBUTED" sub="No official government admission · No court ruling on authorship" callout="VERIFIED FACTS ONLY" calloutSub="Public analytical consensus, not an adjudicated verdict" accent="blue" source={ISIS} />],
  ["b25", () => <Stat big="4" label="Windows Zero-Day Exploits" sub="Paired with 2 stolen Taiwanese hardware certificates" color={theme.teal} source={CCDCOE} />],
  ["b27", () => <ListCard kicker="SYSTEMIC LESSONS · CYBER-PHYSICAL ERA" title="What Stuxnet Proved" source={CCDCOE} items={[
    "Air-gapped facilities remain reachable via removable media",
    "Code-signing certificates are prime supply-chain targets",
    "Digital code can physically destroy industrial machinery",
  ]} />],
  ["b29", () => <Cyber3D mode="network" kicker="NEW DOCTRINE" title="THE CYBER-PHYSICAL ERA" sub="Operational technology and industrial PLCs became front-line targets" callout="AIR GAPS ARE NOT ENOUGH" calloutSub="Continuous OT monitoring required after 2010" accent="teal" source={CCDCOE} />],
];

export const Ep004Scenes: React.FC = () => (
  <Folder name="ep004">
    {C.map(([id, comp]) => (
      <Composition key={id} id={`ep004-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />
    ))}
    <SubscribeOverlay ep="ep004" />
  </Folder>
);
