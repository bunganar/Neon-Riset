// EP009 Equifax (2017–2020): 3D Construct scenes & data visualizations + Theory Deep SubscribeOverlay.
import React from "react";
import { Composition, Folder } from "remotion";
import { Cyber3D } from "../templates/Cyber3D";
import { Timeline, TitleCard } from "../templates/Graphics";
import { Bars, Chain, DateCard, ListCard, Quote, Stat } from "../templates/Cards";
import { SubscribeOverlay } from "../templates/SubscribeBanner";
import Dj from "./durations.json";

const D = Dj as Record<string, number>;
const base = { fps: 30, width: 1920, height: 1080 } as const;
const HOUSE = "Source: U.S. House Committee on Oversight Report (Dec 10, 2018)";
const FTC = "Source: Federal Trade Commission & CFPB Settlement (July 22, 2019)";
const DOJ = "Source: U.S. Department of Justice Indictment (Feb 10, 2020)";

const C: [string, React.FC][] = [
  ["b2", () => <Cyber3D mode="monolith" kicker="HOUSE OVERSIGHT COMMITTEE · DEC 2018" title="ENTIRELY PREVENTABLE" sub="One unpatched Apache Struts portal exposed ~147 million consumers" callout="76 DAYS UNDETECTED" calloutSub="May to July 2017 · $575M–$700M regulatory settlement" accent="red" source={HOUSE} />],
  ["b3", () => <TitleCard kicker="THEORY DEEP" title="EQUIFAX" sub="The Entirely Preventable Breach" />],
  ["b5", () => <Timeline title="The Missed 48-Hour Patch" source={HOUSE} events={[
    { year: "MAR 7", text: "CVE-2017-5638 disclosed" },
    { year: "MAR 8", text: "DHS US-CERT alert" },
    { year: "MAR 9", text: "48-hour patch order", promise: true },
    { year: "MAY 2017", text: "ACIS portal exploited" },
    { year: "JUL 29", text: "Patched after 144 days", now: true },
  ]} />],
  ["b7", () => <Cyber3D mode="network" kicker="BLINDED MONITORING · HOUSE REPORT" title="300+ EXPIRED CERTIFICATES" sub="79 expired certificates covered monitoring of business-critical domains" callout="ENCRYPTED VISIBILITY LOST" calloutSub="Automated inspection tools failed to see outbound traffic" accent="red" source={HOUSE} />],
  ["b9", () => <Stat big="19 MO" label="Expired SSL Inspection Certificate" sub="On the ACIS traffic-monitoring tool before July 29, 2017 renewal" source={HOUSE} color="#e53935" />],
  ["b11", () => <ListCard kicker="FTC COMPLAINT FINDINGS · JULY 2019" title="Basic Architectural Failures" source={FTC} items={[
    "No complete software asset inventory to locate Apache Struts",
    "Weak network segmentation between ACIS portal and core databases",
    "Administrative credentials stored in unprotected plain-text files",
  ]} />],
  ["b13", () => <Cyber3D mode="globe" kicker="DOJ INDICTMENT · FEB 2020" title="ALLEGED GLOBAL ROUTING" sub="Stolen data allegedly routed through encrypted servers across ~20 countries" callout="MAY – JULY 2017" calloutSub="76 days of undetected queries and extraction" accent="red" source={DOJ} />],
  ["b15", () => <Bars title="Records Exposed in the 2017 Breach" source={`${FTC} & ${DOJ}`} bars={[
    { label: "Names & Dates of Birth (FTC)", value: 147, text: "~147M", color: "#e53935" },
    { label: "Social Security Numbers (FTC)", value: 145, text: "~145M", color: "#e53935" },
    { label: "Driver's License Numbers (DOJ)", value: 10, text: "10M+", color: "#35d6d0" },
    { label: "Payment Card Numbers (FTC)", value: 1, text: "209K", color: "#35d6d0" },
  ]} />],
  ["b17", () => <DateCard date="JULY 29, 2017" title="Certificate Renewed" sub="Suspicious ACIS traffic spotted immediately; Apache Struts patched" source={HOUSE} />],
  ["b19", () => <Cyber3D mode="monolith" kicker="DISCLOSURE & EXECUTIVE FALLOUT" title="SEPTEMBER 7, 2017" sub="Five weeks after taking ACIS offline, Equifax alerted the public" callout="LEADERSHIP EXITS" calloutSub="CSO & CIO retired Sept 15 · CEO Richard Smith retired Sept 26" accent="red" source={HOUSE} />],
  ["b21", () => <Quote kicker="HOUSE OVERSIGHT COMMITTEE · DEC 10, 2018" text="The breach was entirely preventable." who="U.S. House Oversight Majority Staff Report" source={HOUSE} sepia />],
  ["b23", () => <Bars title="July 2019 Global Settlement ($575M–$700M)" source={FTC} bars={[
    { label: "Consumer Restitution Fund (up to $425M)", value: 300, text: "$300M+", color: "#35d6d0" },
    { label: "50 U.S. States & Territories", value: 175, text: "$175M", color: "#35d6d0" },
    { label: "CFPB Civil Money Penalty", value: 100, text: "$100M", color: "#e53935" },
  ]} />],
  ["b25", () => <Chain steps={[
    "Feb 10, 2020: DOJ unseals 9-count Atlanta indictment",
    "Charges 4 alleged PLA 54th Research Institute officers",
    "Wu Zhiyong, Wang Qian, Xu Ke, and Liu Lei",
    "All 4 defendants presumed innocent unless proven guilty",
  ]} source={DOJ} />],
  ["b27", () => <Cyber3D mode="isometric" kicker="STRATEGIC SHIFT · NATION-STATE RISK" title="DATA AS INTELLIGENCE" sub="Bulk consumer PII stolen alongside proprietary database designs" callout="NO DARK-WEB SALE" calloutSub="Allegedly retained for intelligence rather than card fraud" accent="teal" source={DOJ} />],
  ["b29", () => <ListCard kicker="SYSTEMIC LESSONS · CYBER GOVERNANCE" title="The Basics That Prevent Catastrophe" source={`${FTC} & ${HOUSE}`} items={[
    "Maintain a live software asset inventory — patch what you can see",
    "Automate security certificate renewal so inspection never goes blind",
    "Segment core databases and eliminate plain-text admin credentials",
  ]} />],
];

export const Ep009Scenes: React.FC = () => (
  <Folder name="ep009">
    {C.map(([id, comp]) => (
      <Composition key={id} id={`ep009-${id}`} component={comp} durationInFrames={Math.max(30, D[id] ?? 300)} {...base} />
    ))}
    <SubscribeOverlay ep="ep009" />
  </Folder>
);
