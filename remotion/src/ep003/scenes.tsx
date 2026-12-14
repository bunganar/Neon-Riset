// EP003 NotPetya & Maersk (2017): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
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
const DOJ = "Source: U.S. Department of Justice Indictment (Oct 19, 2020) · Allegations; presumed innocent until proven guilty";
const CISA = "Source: CISA Technical Alert TA17-181A & DOJ Indictment";
const LRQA = "Source: LRQA Maersk Analysis & White House Global Estimate (Feb 2018)";
const NJ = "Source: NJ Superior Court Appellate Division (May 2023) & NJ Supreme Court Order (Jan 23, 2024)";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="isometric" kicker="JUNE 27, 2017 · GLOBAL SHIPPING" title="76 PORT TERMINALS FROZEN" sub="45,000 PCs and 4,000 servers wiped across A.P. Moller-Maersk" callout="~$10 BILLION" calloutSub="White House estimated global economic damage" accent="red" source={LRQA} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="NOTPETYA" sub="The $10 Billion Wiper" />],
  ["b5", () => <Chain steps={["M.E.Doc Update Server", "Credential Theft + EternalBlue", "Global Corporate Networks"]} source={DOJ} />],
  ["b7", () => <Timeline title="The Road to June 27, 2017" source={CISA} events={[
    { year: "APR 2017", text: "EternalBlue leaked online" },
    { year: "MAY 2017", text: "WannaCry global outbreak" },
    { year: "JUN 27", text: "M.E.Doc update poisoned", now: true },
    { year: "FEB 2018", text: "UK NCSC & White House attribution" },
  ]} />],
  ["b9", () => <Cyber3D mode="sandbox" kicker="CISA TECHNICAL ALERT TA17-181A" title="WIPER IN DISGUISE" sub="Fake ransom screen with random installation key — decryption impossible" callout="IRREVERSIBLE DESTRUCTION" calloutSub="Master boot records and file tables overwritten" accent="red" source={CISA} />],
  ["b11", () => <Cyber3D mode="network" kicker="A.P. MOLLER-MAERSK" title="GLOBAL INFRASTRUCTURE WIPED" sub="45,000 PCs, 4,000 servers, and 2,500 applications erased in minutes" callout="76 TERMINALS" calloutSub="Roughly one-fifth of global container shipping disrupted" accent="red" source={LRQA} />],
  ["b13", () => <Quote kicker="GLOBAL COLLATERAL IMPACT" text="A.P. Moller-Maersk suffered $250M to $300M in losses while 76 port terminals halted." who="LRQA Post-Incident Analysis" source={LRQA} />],
  ["b15", () => <Stat big="~150" label="Synced Domain Controllers Wiped" sub="Real-time replication erased backups across continents simultaneously" color={theme.red} source={LRQA} />],
  ["b17", () => <Chain steps={["Ghana Power Outage", "Offline Domain Controller", "Hand-Carried to London"]} source={LRQA} />],
  ["b19", () => <Stat big="10 DAYS" label="Maersk Infrastructure Rebuild" sub="Chairman Jim Hagemann Snabe (Davos, Jan 2018) · $250–300M loss" color={theme.teal} source={LRQA} />],
  ["b21", () => <Bars title="Documented Corporate Losses (USD Millions)" source="Source: Corporate Filings, LRQA & 1Kosmos / Court Records" bars={[
    { label: "Merck Insurance Claim", value: 1400, text: "$1.4B (settled Jan 2024)", color: theme.blue },
    { label: "FedEx / TNT Express", value: 400, text: ">$400M", color: theme.red },
    { label: "Saint-Gobain", value: 384, text: "~$384M", color: theme.red },
    { label: "A.P. Moller-Maersk", value: 300, text: "$250–300M", color: theme.sepia },
    { label: "Mondelez (Zurich Suit)", value: 100, text: "~$100M (settled 2022)", color: theme.teal },
  ]} />],
  ["b23", () => <Bars title="Ukraine Direct Loss vs. Global Spillover" source="Source: Tom Johansmeyer, ECPR The Loop & White House Estimate" bars={[
    { label: "Global Economic Spillover", value: 10000, text: "~$10 Billion", color: theme.red },
    { label: "Direct Losses Inside Ukraine", value: 560, text: "~$560M (~0.5% GDP)", color: theme.teal },
  ]} />],
  ["b25", () => <Cyber3D mode="monolith" kicker="DOJ INDICTMENT · OCT 19, 2020" title="GRU UNIT 74455" sub="Six Russian military intelligence officers charged (Sandworm)" callout="ALLEGED · PRESUMED INNOCENT" calloutSub="Charges remain formal allegations until proven in court" accent="blue" source={DOJ} />],
  ["b27", () => <Stat big="$1.4B" label="Merck War-Exclusion Dispute Settled" sub="NJ Supreme Court dismissal Jan 23, 2024 reshaped global cyber-war clauses" source={NJ} />],
  ["b29", () => <ListCard kicker="SYSTEMIC LESSONS · GLOBALIZATION" title="Why NotPetya Spread So Fast" source={LRQA} items={[
    "Trusted third-party software updates are high-leverage entry points",
    "Flat corporate networks amplify regional conflicts across continents",
    "Only offline, immutable backups survive coordinated wiper attacks",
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
