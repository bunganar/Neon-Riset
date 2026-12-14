// EP005 Silk Road (2013–2025): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
import React from "react";
import { Composition, Folder } from "remotion";
import { Cyber3D } from "../templates/Cyber3D";
import { Timeline, TitleCard } from "../templates/Graphics";
import { Bars, Chain, ListCard, Quote, Stat } from "../templates/Cards";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const DOJ = "Source: U.S. Department of Justice Office of the Pardon Attorney Warrant (Jan 21, 2025)";
const SDNY = "Source: U.S. Attorney's Office, SDNY (May 29, 2015 & Nov 2022)";
const FBI = "Source: Federal Bureau of Investigation & U.S. Marshals Service Records";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="monolith" kicker="2013 – 2025 · DARKNET HISTORY" title="LIFE SENTENCE TO PARDON" sub="Tor hidden service + Bitcoin marketplace -> 2015 life term -> Jan 21, 2025 pardon" callout="FULL & UNCONDITIONAL" calloutSub="Signed January 21, 2025" accent="blue" source={DOJ} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="SILK ROAD" sub="From Dark Web Empire to Presidential Pardon" />],
  ["b5", () => <Cyber3D mode="network" kicker="DARKNET ARCHITECTURE · 2011" title="TOR + BITCOIN" sub="Onion routing hid the server · Bitcoin enabled borderless payments without banks" callout="DREAD PIRATE ROBERTS" calloutSub="Escrow, vendor reviews, and dispute resolution" accent="teal" source={SDNY} />],
  ["b7", () => <Stat big="1.2M+" label="Illicit Marketplace Transactions" sub="100,000+ buyers · ~95% narcotics listings · 2011–2013" color="#35d6d0" source={SDNY} />],
  ["b9", () => <Cyber3D mode="sandbox" kicker="BLOCKCHAIN FORENSICS" title="PSEUDONYMOUS != ANONYMOUS" sub="Tor masked live routing · Bitcoin recorded every transaction permanently" callout="PERMANENT LEDGER" calloutSub="Auditable years after takedown" accent="red" source={SDNY} />],
  ["b11", () => <Timeline title="Silk Road: Rise, Fall & Clemency" source={DOJ} events={[
    { year: "2011", text: "Silk Road launches on Tor", promise: true },
    { year: "2013", text: "Glen Park arrest & seizure" },
    { year: "2015", text: "SDNY life sentence" },
    { year: "2021", text: "50,676 BTC Zhong seizure" },
    { year: "2025", text: "Full presidential pardon", now: true },
  ]} />],
  ["b13", () => <Cyber3D mode="isometric" kicker="OCTOBER 1, 2013 · SAN FRANCISCO" title="GLEN PARK LIBRARY" sub="Undercover FBI distraction allowed agents to seize Ulbricht's open, unencrypted laptop" callout="LIVE ADMIN SESSION" calloutSub="Prevented emergency lock or full-disk encryption" accent="red" source={FBI} />],
  ["b15", () => <Stat big="144,336" label="Bitcoin Seized in 2013 Takedown" sub="Liquidated by U.S. Marshals Service for ~$48.2 million" color="#e53935" source={SDNY} />],
  ["b17", () => <Stat big="$183.9M" label="Federal Financial Forfeiture Ordered" sub="$183,961,921 total marketplace revenue · 7 federal counts" color="#e53935" source={SDNY} />],
  ["b19", () => <Cyber3D mode="monolith" kicker="MAY 29, 2015 · MANHATTAN FEDERAL COURT" title="LIFE WITHOUT PAROLE" sub="U.S. District Judge Katherine B. Forrest sentenced Ulbricht on all seven counts" callout="DECADE-LONG DEBATE" calloutSub="Proportionality vs. deterrence in cybercrime sentencing" accent="red" source={SDNY} />],
  ["b21", () => <Chain steps={["Feb 2015: SDNY Jury Conviction (7 Counts)", "May 2017: 2nd Circuit Affirms (139-Page Opinion)", "Jun 2018: U.S. Supreme Court Denies Certiorari"]} source={SDNY} />],
  ["b23", () => <Bars title="Major DOJ Silk Road Bitcoin Seizures (BTC)" source={SDNY} bars={[
    { label: "Oct 2013 — Ross Ulbricht Laptop", value: 144336, text: "144,336 BTC (~$48.2M liquidated)", color: "#35d6d0" },
    { label: "Nov 2020 — Individual X (NDCA)", value: 69370, text: "69,370 BTC ($1B+ at seizure)", color: "#58b7e8" },
    { label: "Nov 2021 — James Zhong (SDNY)", value: 50676, text: "50,676 BTC ($3.36B at seizure)", color: "#e53935" },
  ]} />],
  ["b25", () => <Quote kicker="JANUARY 21, 2025 · EXECUTIVE CLEMENCY" text="A full and unconditional pardon for those offenses against the United States." who="DOJ Office of the Pardon Attorney Warrant" source={DOJ} />],
  ["b28", () => <Cyber3D mode="globe" kicker="JANUARY 21, 2025 · CLEMENCY & EVOLUTION" title="THE DARKNET BLUEPRINT" sub="Hidden services + crypto escrow evolved from darknet markets into modern RaaS" callout="CLEMENCY GRANTED" calloutSub="Released after nearly 12 years in federal custody" accent="teal" killSwitch source={DOJ} />],
  ["b30", () => <ListCard kicker="SYSTEMIC LEGACY · MODERN ENFORCEMENT" title="What Silk Road Changed" source="Source: FBI JCODE & DOJ Records" items={[
    "Proved Tor + Bitcoin could sustain global illicit e-commerce at scale",
    "Demonstrated permanent blockchain traceability years after a breach",
    "Led to dedicated units like FBI JCODE & shaped modern ransomware rails",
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
