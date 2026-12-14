// EP008 SolarWinds (2020–2025): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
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
const CISA = "Source: CISA ED 21-01 & Advisory AA21-116A (2020–2021)";
const SVR = "Source: U.S. Government & UK NCSC Attribution (April 15, 2021)";
const SEC = "Source: U.S. SEC Litigation Release LR-26425 (November 20, 2025)";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="globe" kicker="DECEMBER 2020 · SUPPLY-CHAIN COMPROMISE" title="SUNBURST BACKDOOR" sub="Digitally signed SolarWinds Orion updates trojanized inside build pipeline" callout="18,000 ORGANIZATIONS" calloutSub="At least 9 federal agencies & ~100 firms compromised" accent="red" source={CISA} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="SOLARWINDS" sub="The Trojanized Software Update" />],
  ["b5", () => <Cyber3D mode="network" kicker="SOFTWARE SUPPLY CHAIN" title="TRUSTED BUILD PIPELINE" sub="Valid digital certificate stamped onto modified Orion updates" callout="NO PHISHING NEEDED" calloutSub="Updates delivered directly from vendor to enterprise servers" accent="red" source={CISA} />],
  ["b7", () => <Timeline title="SolarWinds Orion Breach Timeline" source={CISA} events={[
    { year: "Spring 2020", text: "Trojanized Orion updates signed & distributed" },
    { year: "Dec 2020", text: "FireEye discloses breach & traces SUNBURST" },
    { year: "Dec 13, 2020", text: "CISA issues Emergency Directive 21-01", now: true },
    { year: "Apr 15, 2021", text: "U.S. & UK formally attribute campaign to SVR" },
  ]} />],
  ["b9", () => <Cyber3D mode="isometric" kicker="POST-COMPROMISE IDENTITY ABUSE" title="GOLDEN SAML TECHNIQUE" sub="Stolen ADFS token-signing certificates forged trusted cloud tokens" callout="MFA BYPASSED" calloutSub="Silent lateral movement into cloud email & directories" accent="red" source={CISA} />],
  ["b11", () => <Stat big="18,000" label="Organizations Downloaded Trojanized Orion" sub="Out of ~300,000 SolarWinds customers · FireEye discovery triggered global alert" source={CISA} />],
  ["b13", () => <Cyber3D mode="monolith" kicker="APRIL 15, 2021 · FORMAL ATTRIBUTION" title="RUSSIAN SVR (APT29)" sub="Joint advisories issued by CISA, FBI, NSA, and UK NCSC" callout="NATION-STATE ESPIONAGE" calloutSub="Targeting intelligence, government, and technology networks" accent="red" source={SVR} />],
  ["b15", () => <Bars title="SolarWinds Compromise Funnel" source={CISA} bars={[
    { label: "Total SolarWinds Customers", value: 100, text: "~300,000", color: theme.teal },
    { label: "Downloaded Trojanized Update", value: 18, text: "~18,000", color: theme.sepia },
    { label: "Confirmed Follow-On Intrusions", value: 4, text: "~100 Firms + 9 Agencies", color: theme.red },
  ]} />],
  ["b17", () => <Cyber3D mode="sandbox" kicker="FEDERAL REMEDIATION GUIDANCE" title="ZERO TRUST & SBOM" sub="Segment monitoring servers and log abnormal token-signing activity" callout="CENTRALIZED LOGS" calloutSub="Detect post-compromise cloud identity abuse" accent="teal" source={CISA} />],
  ["b19", () => <Cyber3D mode="monolith" kicker="OCTOBER 2023 · CIVIL ENFORCEMENT" title="SEC v. SOLARWINDS & CISO" sub="First SEC cyber fraud lawsuit naming a sitting Chief Information Security Officer" callout="TIMOTHY G. BROWN" calloutSub="Industry warned against personal liability for defenders" accent="blue" source={SEC} />],
  ["b21", () => <Chain steps={["SEC Files Suit (Oct 2023)", "Court Narrows Claims (July 2024)", "Joint Stipulation (Nov 2025)", "Dismissed With Prejudice (Nov 20, 2025)"]} source={SEC} />],
  ["b23", () => <Stat big="NOV 20, 2025" label="SEC Dismissed Remaining Claims With Prejudice" sub="Permanently closing civil enforcement against SolarWinds and CISO Timothy Brown" source={SEC} />],
  ["b25", () => <ListCard kicker="SYSTEMIC LESSONS · SUPPLY CHAIN" title="Defending Software Trust" source={CISA} items={[
    "Harden build pipelines with hardware-backed signing & isolation",
    "Restrict monitoring tools to least-privilege network access",
    "Protect ADFS & SAML token-signing keys with strict monitoring",
  ]} />],
  ["b27", () => <Cyber3D mode="network" kicker="2020–2025 RETROSPECTIVE" title="SUPPLY-CHAIN BLUEPRINT" sub="From trusted build server to CISA Emergency Directive & SEC dismissal" callout="VERIFY EVERY UPDATE" calloutSub="Zero trust inside the enterprise perimeter" accent="teal" source={SEC} />],
  ["b30", () => <TitleCard kicker="NEXT EPISODE" title="EQUIFAX (2017)" sub="147 Million Exposed After One Missed Patch" />],
];

export const Ep008Scenes: React.FC = () => (
  <Folder name="ep008">
    {C.map(([id, comp]) => (
      <Composition key={id} id={`ep008-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />
    ))}
    <SubscribeOverlay ep="ep008" />
  </Folder>
);
