// EP001 WannaCry (2017): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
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
const NAO = "Source: UK National Audit Office HC 414 (2017)";
const DOJ = "Source: U.S. Department of Justice Filings (2018–2021) · Allegations; presumed innocent until proven guilty";
const CISA = "Source: CISA / US-CERT Alert TA17-132A (2017)";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="globe" kicker="MAY 12, 2017 · GLOBAL OUTBREAK" title="200,000+ COMPUTERS" sub="150 countries struck in a single afternoon" callout="$10.69" calloutSub="The domain registration that halted the worm" accent="red" source={NAO} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="WANNACRY" sub="The $10.69 Kill Switch" />],
  ["b5", () => <Cyber3D mode="network" kicker="VULNERABILITY ARCHITECTURE" title="SMBv1 · TCP PORT 445" sub="Remote code execution without credentials or a user click" callout="ETERNALBLUE" calloutSub="Stockpiled exploit leaked online in April 2017" accent="red" source={CISA} />],
  ["b7", () => <Timeline title="The 59-Day Window" source={CISA} events={[
    { year: "Sep 2016", text: "Microsoft urges disabling SMBv1" },
    { year: "Mar 14, 2017", text: "Bulletin MS17-010 patch released" },
    { year: "Apr 14, 2017", text: "Shadow Brokers leak EternalBlue" },
    { year: "May 12, 2017", text: "WannaCry global outbreak (59 days)", now: true },
  ]} />],
  ["b9", () => <Stat big="0 / 88" label="NHS Hospital Trusts Passed" sub="Pre-attack NHS Digital on-site cybersecurity assessments (out of 236 trusts)" source={NAO} />],
  ["b10", () => <Cyber3D mode="sandbox" kicker="07:45 UTC · CRYPTOWORM" title="WANNACRY 2.0" sub="Self-propagating EternalBlue worm + DoublePulsar encryption payload" callout="CVE-2017-0144" calloutSub="Scans local LAN and random IPv4 addresses simultaneously" accent="red" source={CISA} />],
  ["b12", () => <Cyber3D mode="globe" kicker="EXPONENTIAL SPREAD" title="TENS OF THOUSANDS / HOUR" sub="Russia · Ukraine · India · Taiwan · Spain (Telefónica) · United Kingdom" callout="NO USER CLICK REQUIRED" calloutSub="Jumped automatically across unpatched port 445 hosts" accent="red" source={CISA} />],
  ["b14", () => <Cyber3D mode="isometric" kicker="NHS N3 NATIONAL NETWORK" title="80 OF 236 TRUSTS DISRUPTED" sub="34 trusts locked out directly · 46 shut down IT preventively" callout="595 GP PRACTICES · 4:00 PM MAJOR INCIDENT" calloutSub="Ambulances diverted across 5 English regions" accent="red" source={NAO} />],
  ["b16", () => <Quote kicker="GERMANY · BSI" text="The current attacks show how vulnerable our digital society is. It's a wake-up call for companies to finally take IT security seriously." who="Arne Schönbohm, President of Germany's BSI" source="Source: German Federal Office for Information Security (May 2017)" />],
  ["b19", () => <Cyber3D mode="sandbox" kicker="MALWARE ANALYSIS · DEVON" title="THE UNREGISTERED DOMAIN" sub="iuqerfsodp9ifjaposdfjhgosurijfaewrwergwea.com" callout="DNS STATUS: UNREGISTERED" calloutSub="Queried by the dropper before encrypting a single file" accent="teal" source={CISA} />],
  ["b21", () => <Cyber3D mode="globe" kicker="15:03 UTC · SINKHOLE ACTIVE" title="THE $10.69 KILL SWITCH" sub="Domain live -> WannaCry assumes sandbox -> terminates immediately" callout="DOMAIN LIVE -> TERMINATE" calloutSub="Machines behind corporate web proxies still detonated" accent="red" killSwitch source={CISA} />],
  ["b24", () => <Cyber3D mode="monolith" kicker="FEDERAL CASE FILE · EDWI" title="AUGUST 2, 2017" sub="Marcus Hutchins arrested in Las Vegas over prior Kronos banking Trojan indictment" callout="JULY 26, 2019" calloutSub="Guilty plea · Time served + 1 year supervised release" accent="blue" source="Source: U.S. Attorney's Office, Eastern District of Wisconsin (2019)" />],
  ["b25", () => <Bars title="Economic Damage vs. Ransom Collected" source="Source: UK DHSC (Oct 2018) & FBI Affidavit (2018)" bars={[
    { label: "UK NHS Total Cost", value: 92, text: "£92M (~$120M)", color: theme.red },
    { label: "NHS Lost Patient Care", value: 19, text: "£19M (19,000+ appts)", color: theme.sepia },
    { label: "Global Ransom Paid", value: 1, text: "~$140,000 (~330 victims)", color: theme.teal },
  ]} />],
  ["b27", () => <Chain steps={["Sony Pictures (2014)", "Bangladesh Bank $81M (2016)", "WannaCry 2.0 (2017)", "DOJ Indictments (2018 & 2021)", "Alleged: Park Jin Hyok / Lazarus (Presumed Innocent)"]} source={DOJ} />],
  ["b30", () => <ListCard kicker="SYSTEMIC LESSONS · 2026 REALITY" title="Four Pillars of Cyber Resilience" source="Source: ENISA & Verizon 2026 DBIR Summaries · ransomware.live (Oct 2026)" items={[
    "1. Emergency Patching — close known flaws before leaks weaponize them",
    "2. Network Segmentation — stop flat-network wildfire propagation",
    "3. Immutable Offline Backups — recover without paying extortionists",
    "4. 2026 Reality: 48% of breaches involve ransomware (8,558+ leak-site victims)",
  ]} />],
];

export const Ep001Scenes: React.FC = () => (
  <Folder name="ep001">
    {C.map(([id, comp]) => (
      <Composition key={id} id={`ep001-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />
    ))}
    <SubscribeOverlay ep="ep001" />
  </Folder>
);
