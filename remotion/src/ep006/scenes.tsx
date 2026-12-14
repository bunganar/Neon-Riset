// EP006 LockBit Takedown (2024–2026): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
import React from "react";
import { Composition, Folder } from "remotion";
import { Cyber3D } from "../templates/Cyber3D";
import { Timeline, TitleCard } from "../templates/Graphics";
import { Bars, Chain, ListCard, Quote, Stat } from "../templates/Cards";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const DOJ = "Source: U.S. Department of Justice, District of New Jersey (May 7, 2024 & 2025)";
const EU = "Source: Europol / UK NCA Operation Cronos (Feb 2024)";
const OIG = "Source: DOJ OIG Audit Report 25-016 (Jan 2025)";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="globe" kicker="FEBRUARY 2024 · OPERATION CRONOS" title="2,500+ VICTIMS WORLDWIDE" sub="Over $500 million in ransom payments tracked by U.S. prosecutors" callout="11-NATION TAKEDOWN" calloutSub="UK NCA · FBI · DOJ · Europol coordinated disruption" accent="red" killSwitch source={DOJ} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="LOCKBIT TAKEDOWN" sub="Operation Cronos and the Hydra Effect (2024–2026)" />],
  ["b5", () => <Cyber3D mode="network" kicker="RANSOMWARE-AS-A-SERVICE · CISA / FBI" title="THE AFFILIATE FRANCHISE" sub="Core developers leased encryption tools & extortion portals (~20% share)" callout="MOST DEPLOYED VARIANT" calloutSub="Joint advisories AA23-075A · AA23-165A · AA23-325A" accent="red" source={DOJ} />],
  ["b7", () => <Stat big="$500M+" label="Extracted Across 2,500+ Victims" sub="Tracked by U.S. prosecutors between January 2020 and July 2024" color="#e53935" source={DOJ} />],
  ["b9", () => <Bars title="LockBit Financial & Operational Scale" source={DOJ} bars={[
    { label: "Tracked Victims Worldwide (2020–2024)", value: 2500, text: "2,500+ organizations", color: "#e53935" },
    { label: "Total Ransom Payments Extracted", value: 500, text: "$500M+ USD", color: "#58b7e8" },
    { label: "Alleged Admin Proceeds (Khoroshev)", value: 100, text: "$100M+ in BTC (alleged)", color: "#35d6d0" },
  ]} />],
  ["b11", () => <Timeline title="Closing In on LockBit's Ecosystem" source={DOJ} events={[
    { year: "2022", text: "Vasiliev arrested in Canada", promise: true },
    { year: "2023", text: "Matveev & Astamirov charged" },
    { year: "Feb 2024", text: "Operation Cronos (34 servers)" },
    { year: "May 2024", text: "Khoroshev indicted ($10M)" },
    { year: "2025", text: "Panev extradited · Panel leak", now: true },
  ]} />],
  ["b13", () => <Cyber3D mode="isometric" kicker="FEBRUARY 2024 · INFRASTRUCTURE SEIZURE" title="34 SERVERS DISMANTLED" sub="Seized across NL, DE, FI, FR, CH, AU, US & UK · 200+ crypto accounts frozen" callout="HIJACKED LEAK SITE" calloutSub="Replaced with law enforcement countdown tiles" accent="teal" source={EU} />],
  ["b15", () => <Stat big="7,000+" label="Operational Decryption Keys Recovered" sub="2,500+ to 7,000+ keys enabled free victim recovery across Cronos phases" color="#35d6d0" source={OIG} />],
  ["b17", () => <Cyber3D mode="monolith" kicker="SHATTERING AFFILIATE TRUST" title="WEAPONS OF CREDIBILITY" sub="Law enforcement turned LockBit's own extortion portal into a public scoreboard" callout="INTERNAL DATA CAPTURED" calloutSub="Affiliate panels, chat logs & victim keys seized" accent="teal" source={EU} />],
  ["b19", () => <Stat big="$10M" label="U.S. State Department Reward" sub="May 7, 2024: 26-count indictment naming alleged admin Dmitry Khoroshev" color="#e53935" source={DOJ} />],
  ["b21", () => <Quote kicker="PRESUMPTION OF INNOCENCE · U.S. DOJ" text="An indictment is merely an allegation, and all defendants are presumed innocent unless proven guilty beyond a reasonable doubt." who="U.S. Department of Justice" source={DOJ} />],
  ["b23", () => <Chain steps={["Feb 2024: Sungatov & Kondratyev Indicted", "May 2024: Khoroshev 26-Count Indictment", "Mar 2025: Rostislav Panev Extradited to U.S."]} source={DOJ} />],
  ["b25", () => <Bars title="May 2025 LockBit Panel Breach (paneldb_dump.zip)" source="Source: Public Threat Intelligence Reporting (May 2025)" bars={[
    { label: "Unique Bitcoin Addresses Exposed", value: 59975, text: "~60,000 BTC addresses", color: "#35d6d0" },
    { label: "Leaked MySQL Database Tables", value: 20, text: "20 backend tables", color: "#58b7e8" },
  ]} />],
  ["b28", () => <Cyber3D mode="sandbox" kicker="2025–2026 · THE HYDRA EFFECT" title="LOCKBIT 5.0 & RESILIENCE" sub="Sept 2025 multi-platform rebrand vs. rising operational cost of RaaS" callout="INFRASTRUCTURE != END" calloutSub="Safe havens require sustained legal & forensic pressure" accent="blue" source={OIG} />],
  ["b30", () => <ListCard kicker="SYSTEMIC LESSONS · CISA & FBI" title="What Operation Cronos Proved" source={DOJ} items={[
    "International coalitions can shatter criminal trust & return victim data",
    "Sanctions, indictments & extraditions target the human RaaS ecosystem",
    "MFA, rapid patching & offline backups remain the primary defense",
  ]} />],
];

export const Ep006Scenes: React.FC = () => (
  <Folder name="ep006">
    {C.map(([id, comp]) => (
      <Composition key={id} id={`ep006-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />
    ))}
    <SubscribeOverlay ep="ep006" />
  </Folder>
);
