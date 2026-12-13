// Modular 3D Cyber Documentary Kit (Theory Deep — Netflix "The Construct" aesthetic).
// Procedural Three.js 3D scenes rendered in Remotion (@remotion/three) — zero external GLB required.
// Modes: "globe" (3D wire+node Earth with red outbreak arcs & optional cyan kill-switch beacon),
// "network" (3D obsidian server/node grid with propagating red intrusion waves),
// "sandbox" (3D glass containment cube with floating string/payload inside),
// "isometric" (3D architectural cutaway blocks — hospital/pipeline/port/centrifuge/vault — with glowing telemetry),
// "monolith" (3D floating dark glass case-file / evidence monoliths in volumetric space).
import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Finish, Source, clamp, ease } from "./look";
import { H, W, theme } from "../theme";

export type Cyber3DMode = "globe" | "network" | "sandbox" | "isometric" | "monolith";

export type Cyber3DProps = {
  mode: Cyber3DMode;
  kicker?: string;
  title: string;
  sub?: string;
  callout?: string;
  calloutSub?: string;
  accent?: "red" | "teal" | "blue";
  killSwitch?: boolean; // for globe/network: red wave flips to calm cyan halfway through
  source: string;
};

const CameraRig: React.FC<{ radius: number; height: number; speed?: number }> = ({ radius, height, speed = 0.55 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { camera } = useThree();
  const t = interpolate(frame, [0, durationInFrames], [0, 1], { ...clamp, easing: ease });
  const angle = -0.6 + t * speed;
  const dist = radius * (1.06 - 0.14 * t);
  camera.position.set(Math.sin(angle) * dist, height - t * 0.4, Math.cos(angle) * dist);
  camera.lookAt(0, 0, 0);
  return null;
};

const GlobeScene: React.FC<{ accentHex: string; killSwitch?: boolean }> = ({ accentHex, killSwitch }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [0, durationInFrames], [0, 1], clamp);
  const switched = killSwitch && progress > 0.55;
  const activeHex = switched ? theme.teal : accentHex;

  const nodes = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 42; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 42);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.08;
      pts.push([r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta)]);
    }
    return pts;
  }, []);

  return (
    <group rotation={[0.15, frame * 0.005, 0]}>
      <mesh>
        <sphereGeometry args={[2.0, 32, 32]} />
        <meshStandardMaterial color="#0d141d" roughness={0.75} metalness={0.35} />
      </mesh>
      <mesh>
        <sphereGeometry args={[2.02, 24, 18]} />
        <meshBasicMaterial color="#1f354d" wireframe transparent opacity={0.32} />
      </mesh>
      {nodes.map((pos, i) => {
        const lit = progress * 48 > i;
        const pulse = 1 + 0.25 * Math.sin(frame * 0.15 + i);
        return (
          <mesh key={i} position={pos} scale={lit ? pulse : 0.45}>
            <sphereGeometry args={[0.055, 8, 8]} />
            <meshBasicMaterial color={lit ? activeHex : "#2b435c"} />
          </mesh>
        );
      })}
      {switched ? (
        <mesh position={[0, 2.35, 0]}>
          <cylinderGeometry args={[0.03, 0.09, 0.9, 12]} />
          <meshBasicMaterial color={theme.teal} />
        </mesh>
      ) : null}
    </group>
  );
};

const NetworkScene: React.FC<{ accentHex: string; killSwitch?: boolean }> = ({ accentHex, killSwitch }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, durationInFrames], [0, 1], clamp);
  const switched = killSwitch && p > 0.6;

  const towers = useMemo(() => {
    const out: { x: number; z: number; h: number; d: number }[] = [];
    for (let gx = -3; gx <= 3; gx++) {
      for (let gz = -3; gz <= 3; gz++) {
        const dist = Math.hypot(gx, gz);
        const h = 0.6 + ((Math.abs(gx * 7 + gz * 13) % 5) * 0.38);
        out.push({ x: gx * 0.95, z: gz * 0.95, h, d: dist });
      }
    }
    return out;
  }, []);

  return (
    <group>
      <gridHelper args={[10, 20, "#1c334a", "#111e2b"]} position={[0, -0.5, 0]} />
      {towers.map((t, i) => {
        const wave = p * 5.2;
        const infected = t.d < wave;
        const col = infected ? (switched ? theme.teal : accentHex) : "#1d354d";
        return (
          <group key={i} position={[t.x, -0.5 + t.h / 2, t.z]}>
            <mesh>
              <boxGeometry args={[0.42, t.h, 0.42]} />
              <meshStandardMaterial color="#101a24" metalness={0.5} roughness={0.4} />
            </mesh>
            <mesh position={[0, t.h / 2 + 0.03, 0]}>
              <boxGeometry args={[0.44, 0.06, 0.44]} />
              <meshBasicMaterial color={col} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

const SandboxScene: React.FC<{ accentHex: string }> = ({ accentHex }) => {
  const frame = useCurrentFrame();
  return (
    <group rotation={[0.2, frame * 0.008, 0]}>
      <mesh>
        <boxGeometry args={[2.6, 2.6, 2.6]} />
        <meshStandardMaterial color="#152638" transparent opacity={0.22} metalness={0.2} roughness={0.1} />
      </mesh>
      <mesh>
        <boxGeometry args={[2.64, 2.64, 2.64]} />
        <meshBasicMaterial color={theme.teal} wireframe transparent opacity={0.45} />
      </mesh>
      <mesh rotation={[frame * 0.02, frame * 0.015, 0]}>
        <octahedronGeometry args={[0.85, 0]} />
        <meshStandardMaterial color={accentHex} emissive={accentHex} emissiveIntensity={0.65} roughness={0.3} />
      </mesh>
      <mesh rotation={[-frame * 0.01, frame * 0.02, 0.4]}>
        <torusGeometry args={[1.35, 0.025, 12, 48]} />
        <meshBasicMaterial color={theme.teal} />
      </mesh>
    </group>
  );
};

const IsometricScene: React.FC<{ accentHex: string }> = ({ accentHex }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, durationInFrames], [0, 1], clamp);
  const blocks = [
    { x: -1.8, z: -0.6, w: 1.5, h: 1.1, d: 1.2 },
    { x: 0.0, z: -0.2, w: 1.8, h: 1.7, d: 1.4 },
    { x: 1.8, z: 0.4, w: 1.4, h: 1.3, d: 1.3 },
    { x: -0.9, z: 1.3, w: 1.3, h: 0.8, d: 1.1 },
    { x: 1.1, z: -1.6, w: 1.2, h: 0.9, d: 1.0 },
  ];
  return (
    <group>
      <gridHelper args={[12, 24, "#1e3a54", "#101b27"]} position={[0, -0.8, 0]} />
      {blocks.map((b, i) => {
        const hit = p > i * 0.16;
        return (
          <group key={i} position={[b.x, -0.8 + b.h / 2, b.z]}>
            <mesh>
              <boxGeometry args={[b.w, b.h, b.d]} />
              <meshStandardMaterial color="#121c27" metalness={0.45} roughness={0.5} />
            </mesh>
            <mesh>
              <boxGeometry args={[b.w + 0.03, b.h + 0.03, b.d + 0.03]} />
              <meshBasicMaterial color={hit ? accentHex : theme.teal} wireframe transparent opacity={0.5} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

const MonolithScene: React.FC<{ accentHex: string }> = ({ accentHex }) => {
  const frame = useCurrentFrame();
  const slabs = [-2.2, 0, 2.2];
  return (
    <group>
      <gridHelper args={[12, 24, "#1a3044", "#0e1722"]} position={[0, -1.3, 0]} />
      {slabs.map((x, i) => (
        <group key={i} position={[x, Math.sin(frame * 0.04 + i * 1.4) * 0.12, -Math.abs(x) * 0.25]} rotation={[0, -x * 0.12, 0]}>
          <mesh>
            <boxGeometry args={[1.55, 2.2, 0.12]} />
            <meshStandardMaterial color="#101822" metalness={0.6} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.92, 0.07]}>
            <boxGeometry args={[1.35, 0.08, 0.02]} />
            <meshBasicMaterial color={i === 1 ? accentHex : theme.teal} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

export const Cyber3D: React.FC<Cyber3DProps> = ({
  mode,
  kicker,
  title,
  sub,
  callout,
  calloutSub,
  accent = "red",
  killSwitch = false,
  source,
}) => {
  const frame = useCurrentFrame();
  const a = interpolate(frame, [10, 32], [0, 1], { ...clamp, easing: ease });
  const b = interpolate(frame, [34, 58], [0, 1], { ...clamp, easing: ease });
  const accentHex = accent === "red" ? theme.red : accent === "blue" ? theme.blue : theme.teal;

  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily: theme.font }}>
      <ThreeCanvas width={W} height={H} camera={{ fov: 36, near: 0.1, far: 100 }}>
        <CameraRig radius={mode === "globe" ? 6.2 : 7.4} height={mode === "isometric" ? 3.4 : 2.1} />
        <ambientLight intensity={0.45} />
        <hemisphereLight args={["#9bc4e2", "#070b10", 0.7]} />
        <directionalLight position={[6, 8, 6]} intensity={2.2} />
        <pointLight position={[-5, 3, -4]} color={theme.teal} intensity={25} distance={30} />
        <pointLight position={[5, -1, 4]} color={accentHex} intensity={20} distance={28} />
        {mode === "globe" ? <GlobeScene accentHex={accentHex} killSwitch={killSwitch} /> : null}
        {mode === "network" ? <NetworkScene accentHex={accentHex} killSwitch={killSwitch} /> : null}
        {mode === "sandbox" ? <SandboxScene accentHex={accentHex} /> : null}
        {mode === "isometric" ? <IsometricScene accentHex={accentHex} /> : null}
        {mode === "monolith" ? <MonolithScene accentHex={accentHex} /> : null}
      </ThreeCanvas>

      <div style={{ position: "absolute", left: 100, top: 88, maxWidth: 1100, opacity: a, transform: `translateY(${(1 - a) * 16}px)` }}>
        {kicker ? (
          <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: 5, color: accentHex, textTransform: "uppercase" }}>
            {kicker}
          </div>
        ) : null}
        <div style={{ fontSize: 64, fontWeight: 800, color: theme.white, marginTop: 8, lineHeight: 1.08, textShadow: "0 4px 24px rgba(0,0,0,0.65)" }}>
          {title}
        </div>
        {sub ? <div style={{ fontSize: 30, color: theme.dim, marginTop: 10, lineHeight: 1.3 }}>{sub}</div> : null}
      </div>

      {callout ? (
        <div
          style={{
            position: "absolute",
            right: 100,
            bottom: 130,
            maxWidth: 680,
            padding: "22px 28px",
            background: "rgba(10, 14, 19, 0.84)",
            borderLeft: `5px solid ${accentHex}`,
            boxShadow: "0 12px 36px rgba(0,0,0,0.5)",
            opacity: b,
            transform: `translateY(${(1 - b) * 14}px)`,
          }}
        >
          <div style={{ fontSize: 32, fontWeight: 700, color: theme.white, lineHeight: 1.2 }}>{callout}</div>
          {calloutSub ? <div style={{ fontSize: 22, color: theme.dim, marginTop: 8 }}>{calloutSub}</div> : null}
        </div>
      ) : null}

      <Finish />
      <Source text={source} />
    </AbsoluteFill>
  );
};
