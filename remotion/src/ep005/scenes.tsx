// EP005 Silk Road (2013–2025): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
import React from "react";
import { Composition, Folder } from "remotion";
import { Cyber3D } from "../templates/Cyber3D";
import { TitleCard } from "../templates/Graphics";
import { ListCard } from "../templates/Cards";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const DOJ = "Source: U.S. Department of Justice Office of the Pardon Attorney Warrant (Jan 21, 2025)";
const COURT = "Source: Federal Conviction Record (2015) & Public Reporting";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="monolith" kicker="2013 – 2025 · DARKNET HISTORY" title="LIFE SENTENCE TO PARDON" sub="Tor hidden service + Bitcoin marketplace -> 2015 life term -> Jan 21, 2025 pardon" callout="FULL & UNCONDITIONAL" calloutSub="Signed January 21, 2025" accent="blue" source={DOJ} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="SILK ROAD" sub="The Dark Web Empire" />],
  ["b5", () => <Cyber3D mode="network" kicker="DARKNET ARCHITECTURE" title="TOR + BITCOIN" sub="Onion routing hid the server · Bitcoin recorded every transaction permanently" callout="PSEUDONYMOUS LEDGER" calloutSub="Blockchain trails remain permanently auditable" accent="teal" source={COURT} />],
  ["b7", () => <Cyber3D mode="monolith" kicker="FEDERAL COURT · 2015" title="LIFE WITHOUT PAROLE" sub="Ross Ulbricht convicted of operating Silk Road under the Dread Pirate Roberts alias" callout="DECADE-LONG DEBATE" calloutSub="Proportionality vs. deterrence in cybercrime sentencing" accent="red" source={COURT} />],
  ["b8", () => <Cyber3D mode="sandbox" kicker="JANUARY 21, 2025 · EXECUTIVE CLEMENCY" title="PRESIDENTIAL PARDON" sub="Full and unconditional pardon granted by President Donald Trump" callout="DOJ PARDON WARRANT" calloutSub="Released from federal prison after nearly 12 years" accent="teal" source={DOJ} />],
  ["b10", () => <ListCard kicker="SYSTEMIC LEGACY · MODERN ENFORCEMENT" title="What Silk Road Changed" source="Source: FBI JCODE & DOJ Records" items={[
    "Pioneered darknet e-commerce escrow and cryptocurrency payments",
    "Led directly to dedicated federal task forces such as FBI JCODE",
    "Same hidden-service + crypto rails evolved into modern ransomware syndicates",
  ]} />],
];

export const Ep005Scenes: React.FC = () => (
  <Folder name="ep005">
    {C.map(([id, comp]) => (
      <Composition key={id} id={`ep005-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />
    ))}
    <SubscribeOverlay ep="ep005" />
  </Folder>
);
