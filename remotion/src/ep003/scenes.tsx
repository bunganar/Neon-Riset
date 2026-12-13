// EP003 NotPetya & Maersk (2017): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
import React from "react";
import { Composition, Folder } from "remotion";
import { Cyber3D } from "../templates/Cyber3D";
import { TitleCard } from "../templates/Graphics";
import { Bars, ListCard, Stat } from "../templates/Cards";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import { theme } from "../theme";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const DOJ = "Source: U.S. Department of Justice Indictment (Oct 19, 2020) · Allegations; presumed innocent until proven guilty";
const LRQA = "Source: LRQA Maersk Analysis & White House Global Estimate";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="isometric" kicker="JUNE 27, 2017 · GLOBAL SHIPPING" title="76 PORT TERMINALS FROZEN" sub="45,000 PCs and 4,000 servers wiped across A.P. Moller-Maersk" callout="~$10 BILLION" calloutSub="White House estimated global economic damage" accent="red" source={LRQA} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="NOTPETYA" sub="The $10 Billion Wiper" />],
  ["b5", () => <Cyber3D mode="sandbox" kicker="MALWARE ANATOMY" title="WIPER IN DISGUISE" sub="Fake ransom screen with random installation key — decryption impossible" callout="M.E.DOC SUPPLY CHAIN" calloutSub="Combined stolen credentials with EternalBlue" accent="red" source={DOJ} />],
  ["b7", () => <Bars title="Documented Corporate Losses (USD Millions)" source={LRQA} bars={[
    { label: "Merck Insurance Claim", value: 1400, text: "$1.4B (settled Jan 2024)", color: theme.blue },
    { label: "FedEx / TNT Express", value: 400, text: ">$400M", color: theme.red },
    { label: "A.P. Moller-Maersk", value: 300, text: "$250–300M", color: theme.sepia },
  ]} />],
  ["b10", () => <Cyber3D mode="monolith" kicker="DOJ INDICTMENT · OCT 19, 2020" title="GRU UNIT 74455" sub="Six Russian military intelligence officers charged (Sandworm)" callout="ALLEGED · PRESUMED INNOCENT" calloutSub="Charges remain formal allegations until proven in court" accent="blue" source={DOJ} />],
  ["b11", () => <Stat big="$1.4B" label="Merck War-Exclusion Dispute Settled" sub="January 2024 settlement reshaped global cyber-insurance war clauses" source="Source: Public Court & Insurance Filings (Jan 2024)" />],
  ["b12", () => <ListCard kicker="SYSTEMIC LESSONS · GLOBALIZATION" title="Why NotPetya Spread So Fast" source={LRQA} items={[
    "Trusted third-party software updates are high-leverage entry points",
    "Flat multinational corporate networks amplify regional conflicts globally",
    "Insurers worldwide rewrote war-exclusion clauses after Merck's 2024 settlement",
  ]} />],
];

export const Ep003Scenes: React.FC = () => (
  <Folder name="ep003">
    {C.map(([id, comp]) => (
      <Composition key={id} id={`ep003-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />
    ))}
    <SubscribeOverlay ep="ep003" />
  </Folder>
);
