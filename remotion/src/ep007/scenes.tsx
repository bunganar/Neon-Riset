// EP007 Change Healthcare (2024–2026): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
import React from "react";
import { Composition, Folder } from "remotion";
import { Cyber3D } from "../templates/Cyber3D";
import { Timeline, TitleCard } from "../templates/Graphics";
import { Bars, Chain, ListCard, Quote, Stat } from "../templates/Cards";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const SEN = "Source: U.S. Senate Finance Committee Hearing & QFRs (May 2024)";
const AHA = "Source: American Hospital Association Survey (March 2024)";
const SEC10K = "Source: UnitedHealth Group FY 2024 Form 10-K";
const HHS = "Source: U.S. HHS Office for Civil Rights Notice (July 31, 2025)";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="isometric" kicker="FEBRUARY 21, 2024 · HEALTHCARE CHOKEPOINT" title="192.7 MILLION AFFECTED" sub="Largest healthcare data breach in U.S. history" callout="1 SERVER WITHOUT MFA" calloutSub="$22 million ransom paid · Nationwide pharmacy & billing disruption" accent="red" source={`${SEN} & ${HHS}`} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="CHANGE HEALTHCARE" sub="The Single Server That Paralyzed U.S. Healthcare" />],
  ["b5", () => <Bars title="Change Healthcare: Systemic Concentration" source={SEN} bars={[
    { label: "Annual Healthcare Transactions Processed", value: 15, text: "~15 Billion / yr", color: "#35d6d0" },
    { label: "Share of U.S. Population Patient Records", value: 11, text: "~1 in 3 Americans", color: "#3b82f6" },
    { label: "Providers Locked In by Exclusive Contracts", value: 10, text: ">33% of Providers", color: "#e53935" },
  ]} />],
  ["b7", () => <Cyber3D mode="network" kicker="SENATE FINANCE COMMITTEE RECORDS" title="9 DAYS UNDETECTED" sub="Unauthorized access from Feb 12 to Feb 21, 2024 before ransomware deployment" callout="CITRIX PORTAL WITHOUT MFA" calloutSub="Compromised credentials used by ALPHV / BlackCat" accent="red" source={SEN} />],
  ["b9", () => <Timeline title="Change Healthcare Crisis Timeline (2024–2025)" source={`${SEN} & ${HHS}`} events={[
    { year: "Feb 12, 2024", text: "Citrix portal breached (no MFA)" },
    { year: "Feb 21, 2024", text: "Ransomware deployed; centers severed" },
    { year: "Mar 7, 2024", text: "99% of pharmacy networks restored", now: true },
    { year: "Apr 2024", text: "RansomHub second extortion claim", promise: true },
    { year: "Jul 31, 2025", text: "192.7M individuals reported to HHS OCR", now: true },
  ]} />],
  ["b11", () => <Chain steps={["Feb 21: ALPHV encrypts Change IT systems", "Data centers severed to protect Optum", "Pharmacies revert to manual workarounds", "Hospital claims & billing freeze nationwide"]} source={SEN} />],
  ["b13", () => <Bars title="American Hospital Association Survey (March 2024)" source={AHA} bars={[
    { label: "Hospitals Reporting Any Financial Impact", value: 94, text: "94%", color: "#e53935" },
    { label: "Hospitals Reporting Direct Cash-Flow Disruption", value: 82, text: "82%", color: "#e53935" },
    { label: "Hospitals Losing $1 Million+ Per Day", value: 60, text: "Nearly 60%", color: "#c9a26b" },
    { label: "Cash-Flow Hit Affecting >50% of Revenue", value: 33, text: ">33%", color: "#3b82f6" },
  ]} />],
  ["b15", () => <Cyber3D mode="sandbox" kicker="CONTAINMENT VS. DEPENDENCY" title="NO CLEARINGHOUSE REDUNDANCY" sub="Isolating Change Healthcare protected Optum — but stranded clinics nationwide" callout=">1/3 LOCKED IN" calloutSub="Exclusive contracts blocked rapid switching to rivals" accent="blue" source={SEN} />],
  ["b17", () => <Cyber3D mode="monolith" kicker="EARLY MARCH 2024 · EXTORTION CALL" title="$22 MILLION RANSOM PAID" sub="UnitedHealth CEO Andrew Witty authorized Bitcoin payment to protect patient data" callout="DATA PROTECTION ATTEMPT" calloutSub="Paid to ALPHV / BlackCat amid threat of public leak" accent="red" source={SEN} />],
  ["b19", () => <Chain steps={["$22M Bitcoin paid to ALPHV", "ALPHV shuts down & pockets funds (exit scam)", "Cheated affiliate joins RansomHub", "April 2024: Second extortion & leak"]} source="Source: SecurityWeek & Senate Finance Committee (2024)" />],
  ["b21", () => <Quote kicker="SENATE FINANCE COMMITTEE TESTIMONY · MAY 1, 2024" text="This was one of the hardest decisions I've ever had to make — done in an effort to protect patient data." who="Andrew Witty, CEO of UnitedHealth Group (paraphrased from sworn testimony)" source={SEN} />],
  ["b23", () => <Bars title="UnitedHealth Group Financial Impact (FY 2024 Form 10-K)" source={SEC10K} bars={[
    { label: "Interest-Free Loans Advanced to Providers", value: 9.0, text: "$9.0B+", color: "#35d6d0" },
    { label: "Total Combined 2024 Cyberattack Impact", value: 3.09, text: "$3.09B", color: "#e53935" },
    { label: "Direct Response & Remediation Costs", value: 2.2, text: "$2.20B", color: "#c9a26b" },
  ]} />],
  ["b25", () => <Stat big="192.7M" label="Individuals Impacted (HHS OCR)" sub="Oct 2024: 100M → Jan 2025: 190M → Jul 31, 2025: 192.7M" color="#e53935" source={HHS} />],
  ["b27", () => <ListCard kicker="SYSTEMIC LESSONS · CRITICAL HEALTHCARE INFRASTRUCTURE" title="Securing the Medical Supply Chain" source={SEN} items={[
    "Enforce mandatory multi-factor authentication on every remote-access server",
    "Build clearinghouse redundancy so clinics are never trapped by one chokepoint",
    "Establish minimum healthcare cybersecurity standards & rural hospital funding",
  ]} />],
  ["b29", () => <Cyber3D mode="globe" killSwitch={true} kicker="DIGITAL INFRASTRUCTURE RISK" title="ONE UNGUARDED LOGIN" sub="Consolidating billions of clinical transactions turns IT gaps into public-health crises" callout="MINIMUM STANDARDS" calloutSub="Resilience requires MFA, redundancy & continuous monitoring" accent="red" source={SEN} />],
];

export const Ep007Scenes: React.FC = () => (
  <Folder name="ep007">
    {C.map(([id, comp]) => (
      <Composition key={id} id={`ep007-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />
    ))}
    <SubscribeOverlay ep="ep007" />
  </Folder>
);
