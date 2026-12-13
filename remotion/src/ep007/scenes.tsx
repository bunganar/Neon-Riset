// EP007 Change Healthcare (2024–2025): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
import React from "react";
import { Composition, Folder } from "remotion";
import { Cyber3D } from "../templates/Cyber3D";
import { TitleCard } from "../templates/Graphics";
import { Chain, ListCard, Stat } from "../templates/Cards";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const SEN = "Source: U.S. Senate Finance Committee Hearing (May 1, 2024)";
const HHS = "Source: U.S. HHS Office for Civil Rights Notice (July 31, 2025)";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="isometric" kicker="FEBRUARY 21, 2024 · HEALTHCARE CHOKEPOINT" title="192.7 MILLION AFFECTED" sub="Largest healthcare data breach in U.S. history" callout="1 SERVER WITHOUT MFA" calloutSub="$22 million ransom paid · Nationwide pharmacy & billing disruption" accent="red" source={`${SEN} & ${HHS}`} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="CHANGE HEALTHCARE" sub="America's Medical Chokepoint" />],
  ["b5", () => <Cyber3D mode="network" kicker="SENATE FINANCE COMMITTEE RECORDS" title="9 DAYS UNDETECTED" sub="Unauthorized access from Feb 12 to Feb 21, 2024 before ransomware deployment" callout="NO MULTI-FACTOR AUTH" calloutSub="Remote-access server left exposed to ALPHV / BlackCat" accent="red" source={SEN} />],
  ["b7", () => <Chain steps={["Feb 21, 2024: ALPHV encrypts Change IT systems", "Data centers severed to contain spread", "Pharmacies revert to manual claims; rural clinics strained", ">1/3 of providers locked in by exclusive clearinghouse contracts"]} source={SEN} />],
  ["b8", () => <Cyber3D mode="monolith" kicker="MAY 1, 2024 · SENATE TESTIMONY" title="$22 MILLION RANSOM PAID" sub="UnitedHealth CEO Andrew Witty testified he authorized payment to protect patient data" callout="PHARMACIES PRIORITIZED" calloutSub="99% of pre-incident pharmacy networks restored by March 7, 2024" accent="red" source={SEN} />],
  ["b10", () => <Stat big="192.7M" label="Individuals Impacted (HHS OCR)" sub="Confirmed July 31, 2025 — more than half of the United States population" source={HHS} />],
  ["b11", () => <ListCard kicker="SYSTEMIC LESSONS · CRITICAL HEALTHCARE INFRASTRUCTURE" title="Securing the Medical Supply Chain" source={SEN} items={[
    "Enforce mandatory multi-factor authentication on every remote-access server",
    "Build clearinghouse redundancy so clinics are never trapped by a single chokepoint",
    "Establish minimum healthcare cybersecurity standards with funding for rural hospitals",
  ]} />],
];

export const Ep007Scenes: React.FC = () => (
  <Folder name="ep007">
    {C.map(([id, comp]) => (
      <Composition key={id} id={`ep007-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />
    ))}
    <SubscribeOverlay ep="ep007" />
  </Folder>
);
