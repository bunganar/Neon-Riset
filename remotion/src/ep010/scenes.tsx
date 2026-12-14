// EP010 The Morris Worm (1988–1991): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
import React from "react";
import { Composition, Folder } from "remotion";
import { Cyber3D } from "../templates/Cyber3D";
import { Timeline, TitleCard } from "../templates/Graphics";
import { Bars, Chain, ListCard, Stat } from "../templates/Cards";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import { theme } from "../theme";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const LAW = "Source: United States v. Morris, 928 F.2d 504 (2d Cir. 1991)";
const FBI = "Source: FBI Famous Cases — Morris Worm & DARPA CERT (1988)";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="network" kicker="NOVEMBER 2, 1988 · ARPANET" title="~6,000 HOSTS CRASHED" sub="Roughly 10% of the ~60,000 computers on the early Internet" callout="1-IN-7 BUG" calloutSub="Cornell graduate student Robert Tappan Morris" accent="red" source={FBI} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="THE MORRIS WORM" sub="99 Lines That Froze the Early Internet" />],
  ["b5", () => <Cyber3D mode="isometric" kicker="1988 NETWORK ARCHITECTURE" title="BUILT ON ACADEMIC TRUST" sub="Universities, research labs & defense contractors linked with minimal barriers" callout="~60,000 HOSTS" calloutSub="Designed for open collaboration, not self-replicating worms" accent="teal" source={FBI} />],
  ["b7", () => <Timeline title="Morris Worm Outbreak Timeline" source={LAW} events={[
    { year: "Nov 2, 1988", text: "8:30 PM EST — Worm released from MIT terminal" },
    { year: "Nov 3, 1988", text: "~6,000 Unix hosts crippled across U.S.", now: true },
    { year: "Nov 1988", text: "DARPA funds first CERT at Carnegie Mellon" },
    { year: "Mar 7, 1991", text: "2d Cir. affirms CFAA conviction (928 F.2d 504)" },
  ]} />],
  ["b9", () => <Cyber3D mode="sandbox" kicker="THE FATAL LOGIC FLAW" title="1-IN-7 REINFECTION" sub="Anti-spoofing rule spawned multiple worm copies simultaneously" callout="CPU & MEMORY EXHAUSTION" calloutSub="Quiet census turned into runaway denial-of-service" accent="red" source={LAW} />],
  ["b11", () => <Stat big="~10%" label="Of the Early Internet Disrupted" sub="MIT · UC Berkeley · Harvard · Stanford · NASA Ames unplugged to purge the worm" source={FBI} />],
  ["b13", () => <Cyber3D mode="network" kicker="TOO LATE TO STOP" title="CLOGGED NETWORK" sub="Anonymous apology & fix instructions choked in worm congestion" callout="$200–$53,000 / SITE" calloutSub="Cleanup costs & thousands of lost engineering hours" accent="red" source={LAW} />],
  ["b15", () => <Cyber3D mode="monolith" kicker="NOVEMBER 1988 · INSTITUTIONAL RESPONSE" title="BIRTH OF CERT" sub="DARPA established the first Computer Emergency Response Team" callout="CARNEGIE MELLON" calloutSub="Permanent global hub for cyber incident coordination" accent="teal" source={FBI} />],
  ["b17", () => <Cyber3D mode="monolith" kicker="18 U.S.C. § 1030(a)(5)(A)" title="COMPUTER FRAUD & ABUSE ACT" sub="1986 federal statute put to its first nationwide Internet test" callout="1989 INDICTMENT" calloutSub="U.S. District Court, Northern District of New York" accent="blue" source={LAW} />],
  ["b19", () => <Stat big="FIRST" label="Felony Conviction Under CFAA § 1030(a)(5)(A)" sub="Jury rejected defense claim that lack of intent to damage excused unauthorized access" source={LAW} />],
  ["b21", () => <Chain steps={["1988 Worm Release", "1990 N.D.N.Y. Conviction", "1991 2d Cir. Affirmance", "First Federal Ruling Citing 'the Internet'"]} source={LAW} />],
  ["b23", () => <Bars title="Morris Sentence & Cleanup Impact" source={LAW} bars={[
    { label: "Probation", value: 36, text: "3 Years", color: theme.blue },
    { label: "Community Service", value: 40, text: "400 Hours", color: theme.teal },
    { label: "Federal Fine", value: 100, text: "$10,050 + Supervision Costs", color: theme.sepia },
  ]} />],
  ["b25", () => <ListCard kicker="SYSTEMIC LEGACIES · SINCE 1988" title="Three Pillars Born From the Morris Worm" source={LAW} items={[
    "Coordinated incident response via CERT centers worldwide",
    "Disabling debug backdoors & securing default Unix/network services",
    "CFAA boundary: intentional unauthorized access requires no intent to harm",
  ]} />],
  ["b27", () => <Cyber3D mode="globe" kicker="1988 -> TODAY" title="FROM 60,000 TO BILLIONS" sub="Connectivity multiplies both innovation and systemic risk" callout="928 F.2d 504" calloutSub="The legal foundation of U.S. cybercrime prosecution" accent="teal" source={LAW} />],
  ["b30", () => <TitleCard kicker="THEORY DEEP" title="SUBSCRIBE" sub="New Cyberattack & Digital Forensics Documentaries Every Week" />],
];

export const Ep010Scenes: React.FC = () => (
  <Folder name="ep010">
    {C.map(([id, comp]) => (
      <Composition key={id} id={`ep010-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />
    ))}
    <SubscribeOverlay ep="ep010" />
  </Folder>
);
