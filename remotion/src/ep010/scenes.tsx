// EP010 The Morris Worm (1988–1991): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
import React from "react";
import { Composition, Folder } from "remotion";
import { Cyber3D } from "../templates/Cyber3D";
import { TitleCard } from "../templates/Graphics";
import { Chain, ListCard } from "../templates/Cards";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const COURT = "Source: United States v. Morris, 928 F.2d 504 (2d Cir. 1991)";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="network" kicker="NOVEMBER 2, 1988 · EARLY INTERNET" title="6,000+ MACHINES HIT" sub="A self-replicating worm crippled ~10% of the early Internet overnight" callout="1-IN-7 REINFECTION BUG" calloutSub="Triggered the first major felony conviction under the CFAA" accent="red" source={COURT} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="THE MORRIS WORM" sub="The Bug That Froze the Early Internet" />],
  ["b5", () => <Cyber3D mode="sandbox" kicker="COURT RECORD · NOVEMBER 1988" title="FOUR SPREAD VECTORS" sub="Released from MIT to disguise Cornell origin across Unix systems" callout="TRUSTED NETWORKS" calloutSub="Sendmail · Finger · Trusted hosts · Password guessing" accent="red" source={COURT} />],
  ["b6", () => <Cyber3D mode="monolith" kicker="THE FATAL ASSUMPTION" title="1 IN 7 REINFECTION" sub="Designed to avoid fake-infection defenses — caused runaway processor overload" callout="CLEANUP: $200–$53,000" calloutSub="Per infected university, NASA, and military facility" accent="red" source={COURT} />],
  ["b9", () => <Chain steps={["1990: Jury conviction under CFAA 18 U.S.C. § 1030(a)(5)(A)", "Sentence: 3 yrs probation · 400 hrs service · $10,050 fine", "Mar 7, 1991: 2nd Cir. affirms — intent to damage not required", "First U.S. federal court ruling referencing 'the Internet'"]} source={COURT} />],
  ["b10", () => <ListCard kicker="LEGACY · BIRTH OF MODERN CYBERSECURITY" title="What November 1988 Changed Forever" source={COURT} items={[
    "DARPA launched the first Computer Emergency Response Team (CERT) within days",
    "Established foundational legal precedent for unauthorized computer access under CFAA",
    "Proved that connected networks cannot survive on implicit trust alone",
  ]} />],
];

export const Ep010Scenes: React.FC = () => (
  <Folder name="ep010">
    {C.map(([id, comp]) => (
      <Composition key={id} id={`ep010-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />
    ))}
    <SubscribeOverlay ep="ep010" />
  </Folder>
);
