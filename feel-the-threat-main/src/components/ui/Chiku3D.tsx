import React from "react";
import { cn } from "@/lib/utils";

/* ─────────────────────────────────────────────────────────────────────────────
   CHIKU 3D — voxel guide mascot (devil edition)
   Pure CSS 3D (perspective + preserve-3d), zero dependencies, GPU-friendly
   (all motion is transform/opacity). A chunky extruded little devil standing
   on a museum plinth, with an idle float, tail wag and eye blink.
───────────────────────────────────────────────────────────────────────────── */

type Chiku3DProps = {
  /** Scale preset — sets the base unit in px */
  size?: "xs" | "sm" | "md" | "lg";
  /** Collar / tag / plinth accent color (6-digit hex or CSS var) */
  accent?: string;
  /** Disable idle animations (bob / wag / blink) */
  animate?: boolean;
  className?: string;
};

const UNIT: Record<NonNullable<Chiku3DProps["size"]>, number> = {
  xs: 1.9,
  sm: 2.4,
  md: 2.8,
  lg: 3.4,
};

/* Devil palette — dark charcoal-plum body, red horns + glowing eyes */
const SKIN = "#3a3442";
const SKIN_LIGHT = "#4c4458";
const SKIN_MID = "#2e2936";
const SKIN_DARK = "#231e2a";
const SKIN_DEEP = "#18141e";
const HORN = "#a32226";
const HORN_DEEP = "#5c0f12";
const EYE_GLOW = "#ff4d4d";
const FANG = "#f5f5f4";
const INK = "#141019";
const INK_SOFT = "rgba(20, 16, 25, 0.6)";

const STAGE_W = 34; // logical units
const STAGE_H = 32;

function px(v: number, u: number) {
  return `${(v * u).toFixed(1)}px`;
}

function mix(hex1: string, hex2: string, t: number): string {
  const parse = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [r1, g1, b1] = parse(hex1);
  const [r2, g2, b2] = parse(hex2);
  const lerp = (a: number, b: number) => Math.round(a + (b - a) * t);
  const to = (n: number) => n.toString(16).padStart(2, "0");
  return `#${to(lerp(r1, r2))}${to(lerp(g1, g2))}${to(lerp(b1, b2))}`;
}

/* Extruded voxel part: N stacked layers along +Z, front layer lightest */
function Extrude({
  u,
  x,
  y,
  w,
  h,
  depth,
  color,
  z = 0,
  radius = 0,
  shade = "#120d18",
  rotate,
  rotateOrigin = "50% 100%",
}: {
  u: number;
  x: number;
  y: number;
  w: number;
  h: number;
  depth: number;
  color: string;
  z?: number;
  radius?: number | string;
  shade?: string;
  rotate?: number;
  rotateOrigin?: string;
}) {
  const steps = 4;
  return (
    <div
      className="chiku3d-part"
      style={{
        position: "absolute",
        left: px(x, u),
        top: px(y, u),
        width: px(w, u),
        height: px(h, u),
        transformStyle: "preserve-3d",
        transform: rotate !== undefined ? `rotate(${rotate}deg)` : undefined,
        transformOrigin: rotateOrigin,
      }}
    >
      {Array.from({ length: steps }, (_, i) => {
        const t = i / (steps - 1);
        const darken = t * 0.55; // i=0 (back) darkest, i=last (front) = base
        return (
          <div
            key={i}
            className="chiku3d-layer"
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: typeof radius === "number" ? px(radius, u) : radius,
              background: mix(color, shade, darken),
              transform: `translateZ(${px(z + t * depth, u)})`,
            }}
          />
        );
      })}
    </div>
  );
}

/* Flat (single-plane) feature drawn at a given depth */
function Flat({
  u,
  x,
  y,
  w,
  h,
  color,
  z,
  radius = 0,
  rotate,
  className,
  children,
  style,
}: {
  u: number;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  z: number;
  radius?: number | string;
  rotate?: number;
  className?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={cn("chiku3d-flat", className)}
      style={{
        position: "absolute",
        left: px(x, u),
        top: px(y, u),
        width: px(w, u),
        height: px(h, u),
        background: color,
        borderRadius: typeof radius === "number" ? px(radius, u) : radius,
        transform: `translateZ(${px(z, u)})${rotate ? ` rotate(${rotate}deg)` : ""}`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* A glowing eye that blinks (scaleY squash around its own center) */
function Eye({ u, x, y }: { u: number; x: number; y: number }) {
  const w = 2.3;
  const h = 2.7;
  const z = 9.2;
  return (
    <div
      style={{
        position: "absolute",
        left: px(x, u),
        top: px(y, u),
        width: px(w, u),
        height: px(h, u),
        transform: `translateZ(${px(z, u)})`,
      }}
    >
      <div
        className="chiku3d-blink"
        style={{ width: "100%", height: "100%", transformOrigin: "50% 50%" }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            background: EYE_GLOW,
            borderRadius: px(0.8, u),
            position: "relative",
            boxShadow: `0 0 ${px(1.3, u)} rgba(255,77,77,0.85)`,
          }}
        >
          {/* glint */}
          <div
            style={{
              position: "absolute",
              left: px(0.4, u),
              top: px(0.4, u),
              width: px(0.55, u),
              height: px(0.55, u),
              background: "#ffffff",
              borderRadius: "50%",
              opacity: 0.9,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export function Chiku3D({
  size = "md",
  accent = "#FF4D4D",
  animate = true,
  className,
}: Chiku3DProps) {
  const u = UNIT[size];

  /* Geometry (logical units, front view) */
  const body = { x: 8, y: 15.5, w: 18, h: 10.5, depth: 8, z: 0 };
  const head = { x: 9.5, y: 6, w: 15, h: 10, depth: 8, z: 0 };
  const hornL = { x: 5.6, y: 0.4, w: 5, h: 6.4, depth: 5, z: 1, rotate: -22 };
  const hornR = { x: 23.4, y: 0.4, w: 5, h: 6.4, depth: 5, z: 1, rotate: 22 };

  return (
    <div
      className={cn("chiku3d relative", className)}
      style={
        {
          width: px(STAGE_W, u),
          height: px(STAGE_H, u),
          perspective: px(170, u),
          "--chiku-bob": px(-2.6, u),
          "--chiku-accent": accent,
        } as React.CSSProperties
      }
      role="img"
      aria-label="CHIKU, your guide"
    >
      {/* The devil — floats gently */}
      <div className={cn("chiku3d-bob absolute inset-0 z-[2]", !animate && "chiku3d-static")}>
        <div
          className="chiku3d-stage"
          style={{
            position: "absolute",
            inset: 0,
            transformStyle: "preserve-3d",
            transform: "rotateX(2deg) rotateY(-26deg)",
          }}
        >
          {/* Spade tail (wagging) */}
          <div
            className={cn("chiku3d-wag", !animate && "chiku3d-static")}
            style={{
              position: "absolute",
              left: px(25.4, u),
              top: px(13, u),
              width: px(3.8, u),
              height: px(9.8, u),
              transformOrigin: "50% 100%",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                transform: "rotate(-20deg)",
                transformOrigin: "50% 100%",
                transformStyle: "preserve-3d",
              }}
            >
              {/* shaft */}
              <Extrude
                u={u}
                x={1.1}
                y={3}
                w={1.9}
                h={6.6}
                depth={3.4}
                color={SKIN_MID}
                z={3}
                radius={0.9}
                shade="#0c0a12"
              />
              {/* spade tip */}
              <Flat
                u={u}
                x={0.3}
                y={0}
                w={3.1}
                h={3.3}
                color={HORN}
                z={4.6}
                radius={1.7}
                rotate={45}
              />
            </div>
          </div>

          {/* Body */}
          <Extrude
            u={u}
            x={body.x}
            y={body.y}
            w={body.w}
            h={body.h}
            depth={body.depth}
            color={SKIN}
            z={body.z}
            radius={2.6}
            shade="#0c0a12"
          />

          {/* Chest patch */}
          <Flat
            u={u}
            x={11.4}
            y={19.4}
            w={11.2}
            h={5.4}
            color={SKIN_LIGHT}
            z={body.depth + 0.4}
            radius={2.6}
          />

          {/* Paws */}
          <Flat
            u={u}
            x={10.6}
            y={24.6}
            w={4.6}
            h={2.4}
            color={SKIN_DARK}
            z={body.depth + 0.6}
            radius={1.3}
          />
          <Flat
            u={u}
            x={19}
            y={24.6}
            w={4.6}
            h={2.4}
            color={SKIN_DARK}
            z={body.depth + 0.6}
            radius={1.3}
          />

          {/* Horns */}
          <Extrude
            u={u}
            x={hornL.x}
            y={hornL.y}
            w={hornL.w}
            h={hornL.h}
            depth={hornL.depth}
            color={HORN}
            z={hornL.z}
            radius="50% 50% 38% 38% / 82% 82% 26% 26%"
            shade={HORN_DEEP}
            rotate={hornL.rotate}
            rotateOrigin="50% 85%"
          />
          <Extrude
            u={u}
            x={hornR.x}
            y={hornR.y}
            w={hornR.w}
            h={hornR.h}
            depth={hornR.depth}
            color={HORN}
            z={hornR.z}
            radius="50% 50% 38% 38% / 82% 82% 26% 26%"
            shade={HORN_DEEP}
            rotate={hornR.rotate}
            rotateOrigin="50% 85%"
          />

          {/* Head */}
          <Extrude
            u={u}
            x={head.x}
            y={head.y}
            w={head.w}
            h={head.h}
            depth={head.depth}
            color={SKIN}
            z={head.z}
            radius={3}
            shade="#0c0a12"
          />

          {/* Face — muzzle, nose, cheeky grin + fangs */}
          <Flat
            u={u}
            x={12.8}
            y={10.8}
            w={7.6}
            h={5.2}
            color={SKIN_LIGHT}
            z={head.depth + 0.6}
            radius={2.6}
          />
          <Flat
            u={u}
            x={15.2}
            y={11.5}
            w={2.6}
            h={1.9}
            color={INK}
            z={head.depth + 1.3}
            radius={1}
          />
          <Flat
            u={u}
            x={14.4}
            y={13.9}
            w={4.4}
            h={1.1}
            color={INK_SOFT}
            z={head.depth + 1.05}
            radius={0.55}
          />
          {/* fangs */}
          <Flat
            u={u}
            x={14.9}
            y={14.3}
            w={1.2}
            h={1.5}
            color={FANG}
            z={head.depth + 1.15}
            radius={0.25}
            rotate={45}
          />
          <Flat
            u={u}
            x={17.3}
            y={14.3}
            w={1.2}
            h={1.5}
            color={FANG}
            z={head.depth + 1.15}
            radius={0.25}
            rotate={45}
          />

          {/* Glowing eyes */}
          <Eye u={u} x={11.5} y={8.4} />
          <Eye u={u} x={19.5} y={8.4} />

          {/* Collar + tag */}
          <Flat
            u={u}
            x={head.x}
            y={15}
            w={head.w}
            h={2.4}
            color={accent}
            z={head.depth + 0.7}
            radius={0.6}
          />
          <Flat
            u={u}
            x={15.1}
            y={17.1}
            w={3}
            h={3.4}
            color="#fbbf24"
            z={head.depth + 1.4}
            radius={0.8}
          />
        </div>
      </div>

      {/* Ground: shadow + museum plinth (flat, outside the 3D stage) */}
      <div
        className="chiku3d-ground"
        style={{
          position: "absolute",
          left: px(6, u),
          top: px(26.8, u),
          width: px(22, u),
          height: px(4.6, u),
          zIndex: 1,
        }}
      >
        <div
          className="chiku3d-shadow"
          style={{
            position: "absolute",
            left: "14%",
            top: px(0.8, u),
            width: "72%",
            height: px(2.6, u),
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(0,0,0,0.45), transparent 68%)",
            filter: "blur(1px)",
            transformOrigin: "center",
          }}
        />
        <div
          className="chiku3d-plinth"
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            width: "100%",
            height: px(2.4, u),
            background: "#1d1c21",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: px(1, u),
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "12%",
              right: "12%",
              height: px(0.9, u),
              borderRadius: px(0.5, u),
              background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
              opacity: 0.75,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default Chiku3D;
