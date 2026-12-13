// EP008 SolarWinds (2020–2025): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
import React from "react";
import { Composition, Folder } from "remotion";
import { Cyber3D } from "../templates/Cyber3D";
import { TitleCard } from "../templates/Graphics";
import { Chain, ListCard } from "../templates/Cards";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const CISA = "Source: CISA Emergency Directive 21-01 & Advisory AA21-116A (2020–2021)";
const SEC = "Source: Joint Stipulation & Dismissal with Prejudice (Nov 20, 2025)";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="globe" kicker="DECEMBER 13, 2020 · CISA ED 21-01" title="THE SIGNED TROJAN" sub="SUNBURST backdoor delivered inside legitimate SolarWinds Orion updates" callout="SUPPLY-CHAIN COMPROMISE" calloutSub="Federal civilian agencies ordered to disconnect affected Orion servers" accent="red" source={CISA} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="SOLARWINDS" sub="The Signed Update That Fooled Everyone" />],
  ["b5", () => <Cyber3D mode="sandbox" kicker="SPRING–SUMMER 2020 · BUILD PIPELINE" title="SUNBURST BACKDOOR" sub="Digitally signed with SolarWinds' valid certificate; blended into routine traffic" callout="SELECTIVE TARGETING" calloutSub="Attributed by U.S. & UK governments to Russia's SVR (April 15, 2021)" accent="red" source={CISA} />],
  ["b7", () => <Cyber3D mode="network" kicker="POST-COMPROMISE IDENTITY ABUSE · CISA" title="GOLDEN SAML" sub="Stolen ADFS token-signing certificates used to forge cloud authentication tokens" callout="MFA BYPASSED" calloutSub="Lateral movement from on-premise networks into cloud email systems" accent="red" source={CISA} />],
  ["b9", () => <Chain steps={["Dec 2020: CISA ED 21-01 & global remediation", "Apr 15, 2021: U.S. & UK attribute campaign to Russian SVR", "2023: SEC sues SolarWinds & CISO Timothy Brown", "Nov 20, 2025: SEC voluntarily dismisses remaining claims with prejudice"]} source={SEC} />],
  ["b11", () => <ListCard kicker="SYSTEMIC LESSONS · SOFTWARE SUPPLY CHAIN" title="Defending When Trust Is Weaponized" source={CISA} items={[
    "Harden software build pipelines and verify artifact integrity before signing",
    "Adopt zero-trust architectures and strictly isolate federated identity servers",
    "Centralize log correlation to detect anomalous identity tokens across cloud & on-prem",
  ]} />],
];

export const Ep008Scenes: React.FC = () => (
  <Folder name="ep008">
    {C.map(([id, comp]) => (
      <Composition key={id} id={`ep008-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />
    ))}
    <SubscribeOverlay ep="ep008" />
  </Folder>
);
