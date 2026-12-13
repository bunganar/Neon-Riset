import React from "react";
import { MapScene, type LngLat, type MapSceneProps } from "../MapScene";
import { theme } from "../theme";

// Place coordinates are neighbourhood / landmark centres. Tunnel lines are SCHEMATIC:
// straight links between named places from NYC DEP and Mayor's Office descriptions,
// not the real alignment. The on-screen source line says so.
const P: Record<string, LngLat> = {
  hillview: [-73.8648, 40.9196],
  vanCortlandt: [-73.886, 40.8972],
  centralPark: [-73.9626, 40.7829],
  rooseveltIsland: [-73.9496, 40.7618],
  astoria: [-73.9235, 40.7644],
  shaft26B: [-74.001, 40.7525],
  redHook: [-74.009, 40.6764],
  maspeth: [-73.9126, 40.723],
  woodside: [-73.903, 40.7454],
  lic: [-73.9485, 40.7447],
  kensico: [-73.771, 41.0807],
  flushing: [-73.8331, 40.7675],
  // Watersheds (reservoir locations)
  ashokan: [-74.21, 41.95],
  rondout: [-74.48, 41.83],
  pepacton: [-74.95, 42.07],
  cannonsville: [-75.37, 42.06],
  neversink: [-74.64, 41.84],
  newCroton: [-73.75, 41.23],
  nyc: [-73.97, 40.75],
};

const SCHEMATIC = "Schematic route, not exact alignment. Sources: NYC DEP; NYC Mayor's Office (1998)";
const T = theme.teal;

const stage1 = { id: "stage1", coords: [P.hillview, P.vanCortlandt, P.centralPark, P.rooseveltIsland, P.astoria], color: T };

// B20 — Stage 1, 13 miles.
export const ep001Stage1: MapSceneProps = {
  basemap: "osm-dark", // as published in ep001
  center: [-73.91, 40.84],
  zoom: 10.6,
  lines: [{ ...stage1, from: 20, to: 150 }],
  pins: [
    { coord: P.hillview, label: "Hillview Reservoir", sub: "Yonkers", from: 10 },
    { coord: P.centralPark, label: "Central Park", from: 90, side: "left" },
    { coord: P.astoria, label: "Astoria, Queens", from: 140 },
  ],
  title: "Stage 1",
  titleSub: "13 miles · in bedrock 250–800 ft down",
  source: SCHEMATIC,
};

// B36 — what Stage 1 serves (Mayor's Office 1998).
export const ep001Stage1Serves: MapSceneProps = {
  basemap: "osm-dark", // as published in ep001
  center: [-73.92, 40.82],
  zoom: 11,
  lines: [{ ...stage1, from: 0, to: 1 }],
  pins: [
    { coord: [-73.957, 40.773], label: "Upper East Side", from: 20 },
    { coord: [-73.975, 40.787], label: "Upper West Side", from: 35, side: "left" },
    { coord: P.rooseveltIsland, label: "Roosevelt Island", from: 50 },
    { coord: [-73.9, 40.87], label: "Bronx west of the Bronx River", from: 65 },
  ],
  title: "Stage 1 reaches part of the city",
  titleSub: "Elsewhere: only Tunnels 1 and 2",
  source: "NYC Mayor's Office, Aug 13, 1998. " + SCHEMATIC,
};

// B47 overlay / B62 / B63 — later legs and the full plan.
export const ep001Later: MapSceneProps = {
  basemap: "osm-dark", // as published in ep001
  center: [-73.9, 40.86],
  zoom: 9.7,
  lines: [
    { ...stage1, from: 0, to: 1 },
    { id: "manhattan", coords: [P.centralPark, P.shaft26B], color: T, from: 20, to: 70 },
    { id: "brooklyn", coords: [P.redHook, P.maspeth], color: T, from: 80, to: 140 },
    { id: "queens", coords: [P.maspeth, P.woodside, P.astoria], color: T, from: 130, to: 180 },
    { id: "kensico", coords: [P.kensico, P.vanCortlandt], color: T, dashed: true, from: 200, to: 260 },
    { id: "stage4", coords: [P.vanCortlandt, P.flushing], color: T, dashed: true, from: 250, to: 310 },
  ],
  pins: [
    { coord: P.redHook, label: "Red Hook", from: 80, side: "left" },
    { coord: P.maspeth, label: "Maspeth", sub: "Shaft 18B", from: 140 },
    { coord: P.lic, label: "Long Island City", sub: "Shaft 17B", from: 160, side: "left" },
    { coord: P.kensico, label: "Kensico Reservoir", sub: "Kensico–City Tunnel, 16 mi (planned)", from: 230 },
    { coord: P.flushing, label: "Flushing", sub: "Stage 4, 14 mi (planned)", from: 300 },
  ],
  title: "City Water Tunnel No. 3",
  titleSub: "About 60 miles when complete",
  source: SCHEMATIC,
};

// B7 — three systems (dates: NYC DEP history page). Pins appear in order.
export const ep001Watersheds: MapSceneProps = {
  basemap: "osm-dark", // as published in ep001
  center: [-74.45, 41.55],
  zoom: 7.7,
  lines: [],
  pins: [
    { coord: P.newCroton, label: "Croton", sub: "water arrives 1842", from: 10, color: theme.sepia },
    { coord: P.ashokan, label: "Catskill", sub: "completed 1927", from: 70, color: theme.sepia, side: "left" },
    { coord: P.pepacton, label: "Delaware", sub: "completed 1965", from: 130, color: theme.sepia, side: "left" },
    { coord: P.nyc, label: "New York City", from: 190 },
  ],
  title: "Almost 2,000 square miles of watershed",
  source: "NYC DEP, History of New York City's Drinking Water",
};

export const Ep001Stage1: React.FC = () => <MapScene {...ep001Stage1} />;
export const Ep001Stage1Serves: React.FC = () => <MapScene {...ep001Stage1Serves} />;
export const Ep001Later: React.FC = () => <MapScene {...ep001Later} />;
export const Ep001Watersheds: React.FC = () => <MapScene {...ep001Watersheds} />;
