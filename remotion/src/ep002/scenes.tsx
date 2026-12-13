// EP002 Colonial Pipeline (2021): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
import React from "react";
import { Composition, Folder } from "remotion";
import { Cyber3D } from "../templates/Cyber3D";
import { TitleCard } from "../templates/Graphics";
import { Chain, ListCard, Quote, Stat } from "../templates/Cards";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const SEN = "Source: CEO Joseph Blount Testimony, U.S. Senate HSGAC (June 8, 2021)";
const DOJ = "Source: U.S. Department of Justice & FBI Seizure Announcement (June 7, 2021)";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="isometric" kicker="MAY 7, 2021 · ENERGY ARTERY" title="100+ MILLION GALLONS / DAY" sub="5,500-mile pipeline supplying ~45% of U.S. East Coast fuel" callout="1 LEGACY VPN ACCOUNT" calloutSub="Compromised password · No multi-factor authentication" accent="red" source={SEN} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="COLONIAL PIPELINE" sub="One Forgotten Password" />],
  ["b5", () => <Cyber3D mode="network" kicker="INITIAL ACCESS · SENATE TESTIMONY" title="NO MULTI-FACTOR AUTH" sub="Inactive legacy VPN profile left exposed on corporate IT network" callout="NO ZERO-DAY REQUIRED" calloutSub="Valid credentials bypassed perimeter defenses" accent="red" source={SEN} />],
  ["b7", () => <Cyber3D mode="isometric" kicker="IT vs. OT BOUNDARY" title="PROACTIVE SHUTDOWN" sub="Ransomware hit corporate IT & billing; pipeline halted to protect OT controls" callout="MAY 7, 2021" calloutSub="Operations suspended for six days" accent="red" source={SEN} />],
  ["b9", () => <Stat big="45%" label="Of U.S. East Coast Fuel Supply" sub="Halted across 5,500 miles from Texas to New Jersey" source={SEN} />],
  ["b11", () => <Cyber3D mode="monolith" kicker="MAY 8, 2021 · THE RANSOM" title="75 BITCOIN PAID" sub="Approximately $4.4 million authorized to restore fuel flow" callout="SLOW DECRYPTOR" calloutSub="Operations did not begin restarting until May 12" accent="red" source={SEN} />],
  ["b14", () => <Chain steps={["75 BTC Paid (May 8, 2021)", "Public Blockchain Trace", "N.D. Cal. Federal Seizure Warrant", "63.7 BTC Seized (June 7, 2021 · ~$2.3M)"]} source={DOJ} />],
  ["b15", () => <Quote kicker="U.S. DEPARTMENT OF JUSTICE" text="Following the money remains one of the most basic, yet powerful tools we have." who="Deputy Attorney General Lisa Monaco (June 7, 2021)" source={`${DOJ} · Key acquisition method undisclosed`} />],
  ["b16", () => <ListCard kicker="SYSTEMIC LESSONS · CRITICAL INFRASTRUCTURE" title="What Changed After Colonial Pipeline" source="Source: U.S. Senate HSGAC & TSA Security Directives (2021)" items={[
    "Decommission legacy VPN profiles and enforce phishing-resistant MFA",
    "Strict IT / OT network segmentation and offline billing contingencies",
    "Mandatory TSA cybersecurity incident reporting for pipeline operators",
  ]} />],
];

export const Ep002Scenes: React.FC = () => (
  <Folder name="ep002">
    {C.map(([id, comp]) => (
      <Composition key={id} id={`ep002-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />
    ))}
    <SubscribeOverlay ep="ep002" />
  </Folder>
);
