// EP009 Equifax (2017–2020): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
import React from "react";
import { Composition, Folder } from "remotion";
import { Cyber3D } from "../templates/Cyber3D";
import { TitleCard } from "../templates/Graphics";
import { Chain, ListCard, Stat } from "../templates/Cards";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const HOUSE = "Source: U.S. House Committee on Oversight Report (Dec 10, 2018)";
const FTC = "Source: Federal Trade Commission & CFPB Settlement (July 22, 2019)";
const DOJ = "Source: U.S. Department of Justice Indictment (Feb 10, 2020)";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="monolith" kicker="HOUSE OVERSIGHT COMMITTEE · DEC 2018" title="ENTIRELY PREVENTABLE" sub="One unpatched Apache Struts portal exposed ~147 million consumers" callout="76 DAYS UNDETECTED" calloutSub="May to July 2017 · $575M–$700M regulatory settlement" accent="red" source={HOUSE} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="EQUIFAX" sub="The Entirely Preventable Breach" />],
  ["b5", () => <Cyber3D mode="network" kicker="BLINDED MONITORING · HOUSE REPORT" title="300+ EXPIRED CERTIFICATES" sub="79 expired certificates covered monitoring of business-critical domains" callout="MISSED 48-HOUR PATCH" calloutSub="CVE-2017-5638 unpatched on ACIS online dispute portal" accent="red" source={HOUSE} />],
  ["b7", () => <Stat big="147M" label="Names & Dates of Birth Stolen" sub="Plus ~145 million Social Security numbers and 209,000 payment card numbers" source={FTC} />],
  ["b8", () => <Chain steps={["Dec 2018: House Oversight calls breach 'entirely preventable'", "Jul 2019: $575M–$700M FTC, CFPB & 50-state settlement", "Feb 10, 2020: DOJ indicts 4 alleged PLA officers (presumed innocent)", "Mandatory annual board-certified security oversight"]} source={`${FTC} & ${DOJ}`} />],
  ["b10", () => <ListCard kicker="SYSTEMIC LESSONS · CYBER GOVERNANCE" title="The Basics That Prevent Catastrophe" source={FTC} items={[
    "Maintain a live software asset inventory — you cannot patch what you cannot see",
    "Automate security certificate renewal so encrypted-traffic inspection never goes blind",
    "Enforce network segmentation and eliminate plain-text administrative credentials",
  ]} />],
];

export const Ep009Scenes: React.FC = () => (
  <Folder name="ep009">
    {C.map(([id, comp]) => (
      <Composition key={id} id={`ep009-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />
    ))}
    <SubscribeOverlay ep="ep009" />
  </Folder>
);
