// EP006 LockBit Takedown (2024): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
import React from "react";
import { Composition, Folder } from "remotion";
import { Cyber3D } from "../templates/Cyber3D";
import { TitleCard } from "../templates/Graphics";
import { Chain, ListCard, Stat } from "../templates/Cards";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const DOJ = "Source: U.S. Department of Justice, District of New Jersey (May 7, 2024)";
const OIG = "Source: DOJ OIG Audit Report 25-016 & Operation Cronos (2024–2025)";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="globe" kicker="FEBRUARY 2024 · OPERATION CRONOS" title="2,500+ VICTIMS WORLDWIDE" sub="Over $500 million in ransom payments tracked by U.S. prosecutors" callout="11-NATION TAKEDOWN" calloutSub="UK NCA · FBI · DOJ · Europol coordinated disruption" accent="red" killSwitch source={DOJ} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="LOCKBIT TAKEDOWN" sub="Inside Operation Cronos" />],
  ["b5", () => <Cyber3D mode="network" kicker="RANSOMWARE-AS-A-SERVICE · CISA / FBI" title="THE AFFILIATE FRANCHISE" sub="Core developers leased encryption tools & extortion portals globally" callout="MOST DEPLOYED VARIANT" calloutSub="Joint advisories AA23-075A · AA23-165A · AA23-325A" accent="red" source={DOJ} />],
  ["b7", () => <Cyber3D mode="isometric" kicker="FEBRUARY 2024 · INFRASTRUCTURE SEIZURE" title="HIJACKING THE LEAK SITE" sub="Primary dark-web portals, admin panels & keys captured by task force" callout="FREE DECRYPTION" calloutSub="Law enforcement assisted victims who refused to pay" accent="teal" source={OIG} />],
  ["b9", () => <Stat big="$10M" label="U.S. State Department Reward" sub="May 7, 2024: 26-count federal indictment naming alleged admin Dmitry Khoroshev (presumed innocent)" source={DOJ} />],
  ["b11", () => <Chain steps={["Nov 2022–Jun 2023: Vasiliev, Matveev, Astamirov charged", "Feb 20, 2024: Sungatov & Kondratyev indicted", "May 7, 2024: Khoroshev indicted & sanctioned (US/UK/AU)", "6 Alleged LockBit Members Federally Charged"]} source={DOJ} />],
  ["b12", () => <ListCard kicker="SYSTEMIC LESSONS · THE HYDRA EFFECT" title="Why Infrastructure Takedowns Are Only Step One" source={OIG} items={[
    "Seizing servers and decryption keys protects victims and shatters affiliate trust",
    "Sanctions and indictments target the human ecosystem behind RaaS brands",
    "Offline backups, MFA, and rapid patching remain the primary enterprise defense",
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
