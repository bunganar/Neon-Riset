// EP002 Colonial Pipeline (2021): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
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
const SEN = "Source: CEO Joseph Blount Testimony, U.S. Senate HSGAC (June 8, 2021)";
const CISA = "Source: CISA / FBI Joint Advisory AA21-131A (May 11, 2021)";
const DOJ = "Source: U.S. Department of Justice & FBI Seizure Warrant 3:21-mj-70945 (June 7, 2021)";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="isometric" kicker="MAY 7, 2021 · ENERGY ARTERY" title="100+ MILLION GALLONS / DAY" sub="5,500-mile pipeline supplying ~45% of U.S. East Coast fuel" callout="1 LEGACY VPN ACCOUNT" calloutSub="Compromised password · No multi-factor authentication" accent="red" source={SEN} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="COLONIAL PIPELINE" sub="One Forgotten Password" />],
  ["b5", () => <Cyber3D mode="network" kicker="INITIAL ACCESS · SENATE TESTIMONY" title="NO MULTI-FACTOR AUTH" sub="Inactive legacy VPN profile left exposed on corporate IT network" callout="NO ZERO-DAY REQUIRED" calloutSub="Leaked credential bypassed perimeter defenses" accent="red" source={SEN} />],
  ["b7", () => <Timeline title="Six Days That Froze the East Coast" source={CISA} events={[
    { year: "May 6, 2021", text: "~100 GB corporate data exfiltrated" },
    { year: "May 7, 2021", text: "Ransom note found · 5,500-mile pipeline halted", now: true },
    { year: "May 8, 2021", text: "75 Bitcoin (~$4.4M) ransom paid" },
    { year: "May 12, 2021", text: "Pipeline operations begin restarting" },
  ]} />],
  ["b9", () => <Cyber3D mode="isometric" kicker="IT vs. OT BOUNDARY" title="PROACTIVE SHUTDOWN" sub="Ransomware hit corporate IT & billing; pipeline halted to protect OT controls" callout="CISA AA21-131A" calloutSub="OT systems not directly infected, but operations halted" accent="red" source={CISA} />],
  ["b11", () => <Stat big="45%" label="Of U.S. East Coast Fuel Supply" sub="Halted across 5,500 miles from Houston, Texas to Linden, New Jersey" source={SEN} />],
  ["b14", () => <Cyber3D mode="monolith" kicker="MAY 8, 2021 · THE RANSOM" title="75 BITCOIN PAID" sub="Approximately $4.4 million authorized to restore fuel flow" callout="SLOW DECRYPTOR" calloutSub="Operations did not begin restarting until May 12" accent="red" source={SEN} />],
  ["b16", () => <Bars title="Colonial Pipeline Recovery & Ransom Timeline" source={SEN} bars={[
    { label: "Total Ransom Paid (May 8)", value: 75, text: "75.0 BTC (~$4.4M)", color: theme.red },
    { label: "Recovered by FBI (June 7)", value: 64, text: "63.7 BTC (~$2.3M)", color: theme.teal },
    { label: "Unrecovered Share", value: 11, text: "11.3 BTC", color: theme.sepia },
  ]} />],
  ["b18", () => <Cyber3D mode="sandbox" kicker="DARKSIDE RaaS MODEL" title="AFFILIATE FRANCHISE" sub="Core ransomware developers leased payload to independent intrusion affiliates" callout="~85% AFFILIATE SHARE" calloutSub="Specific affiliate identity undisclosed in public filings" accent="red" source={DOJ} />],
  ["b20", () => <Chain steps={["75 BTC Paid (May 8, 2021)", "Public Blockchain Trace", "N.D. Cal. Warrant 3:21-mj-70945", "63.7 BTC Seized (June 7, 2021 · ~$2.3M)"]} source={DOJ} />],
  ["b22", () => <Cyber3D mode="network" kicker="SEALED AFFIDAVIT · JUNE 7, 2021" title="PRIVATE KEY UNDISCLOSED" sub="Court filings did not reveal how the FBI obtained the wallet's private key" callout="RANSOMWARE TASK FORCE" calloutSub="First major operational strike following the money" accent="teal" source={DOJ} />],
  ["b24", () => <Cyber3D mode="monolith" kicker="MAY 27, 2021 · FEDERAL MANDATE" title="TSA SECURITY DIRECTIVE" sub="Pipeline-2021-01 replaced voluntary guidelines with binding federal rules" callout="24-HOUR REPORTING" calloutSub="Mandatory CISA incident reporting & gap assessments" accent="blue" source={SEN} />],
  ["b26", () => <ListCard kicker="SYSTEMIC LESSONS · CRITICAL INFRASTRUCTURE" title="What Changed After Colonial Pipeline" source="Source: U.S. Senate HSGAC & TSA Security Directives (2021)" items={[
    "Decommission legacy VPN profiles and audit dormant remote accounts",
    "Enforce phishing-resistant MFA on every external access point",
    "Strict IT / OT network segmentation and offline billing contingencies",
  ]} />],
  ["b28", () => <Stat big="17 STATES + D.C." label="Under Regional Fuel Emergency" sub="FMCSA hours-of-service lifted · EPA fuel & DHS Jones Act waivers issued" source="Source: U.S. Department of Energy (May 2021)" />],
  ["b30", () => <TitleCard kicker="NEXT EPISODE" title="NOTPETYA & MAERSK" sub="How a Routine Tax Update Cost $10 Billion" />],
];

export const Ep002Scenes: React.FC = () => (
  <Folder name="ep002">
    {C.map(([id, comp]) => (
      <Composition key={id} id={`ep002-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />
    ))}
    <SubscribeOverlay ep="ep002" />
  </Folder>
);
