import type { CSSProperties } from "react";
import AnimateOnScroll from "./AnimateOnScroll";

// Isometric line drawings, all built from the same projection and the same five tones
// (see `.illustration` in globals.css), so they follow the light and dark themes.

type Point = [x: number, y: number, z: number];
type Shape = { points: string; tone: string; closed: boolean };
type Part = Shape[];

const project = ([x, y, z]: Point): [number, number] => [(x - y) * 0.866, (x + y) * 0.5 - z];

const shape = (tone: string, points: Point[], closed: boolean): Shape => ({
  points: points.map((p) => project(p).map((n) => n.toFixed(1)).join(",")).join(" "),
  tone,
  closed,
});

const face = (tone: string, ...points: Point[]) => shape(tone, points, true);
const line = (tone: string, ...points: Point[]) => shape(tone, points, false);

const box = (x: number, y: number, z: number, w: number, d: number, h: number, top = "top") => [
  face(top, [x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]),
  face("left", [x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]),
  face("right", [x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]),
];

// Rectangle lying flat at height z
const flat = (tone: string, x: number, y: number, w: number, d: number, z: number) =>
  face(tone, [x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]);

// Rectangle standing upright, facing the viewer's left
const upright = (tone: string, x: number, z: number, w: number, h: number, y: number) =>
  face(tone, [x, y, z + h], [x + w, y, z + h], [x + w, y, z], [x, y, z]);

const ring = (tone: string, at: (cos: number, sin: number) => Point) =>
  face(
    tone,
    ...Array.from({ length: 40 }, (_, i) => {
      const a = (i / 40) * Math.PI * 2;
      return at(Math.cos(a), Math.sin(a));
    })
  );

const flatRing = (tone: string, x: number, y: number, r: number, z: number) =>
  ring(tone, (c, s) => [x + c * r, y + s * r, z]);

const uprightRing = (tone: string, x: number, z: number, r: number, y: number) =>
  ring(tone, (c, s) => [x + c * r, y, z + s * r]);

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

// Strategy map, phone, and code window stacked in the order the services are listed
function layers(): Part[] {
  const posts = ([[0, 170], [170, 170], [170, 0]] as const).map(([x, y]) =>
    line("dash", [x, y, 8], [x, y, 200])
  );
  return [
    [
      ...box(0, 0, 0, 170, 170, 8),
      ...range(4).flatMap((i) => [
        line("fine", [34 * (i + 1), 0, 8], [34 * (i + 1), 170, 8]),
        line("fine", [0, 34 * (i + 1), 8], [170, 34 * (i + 1), 8]),
      ]),
      line("accent", [17, 153, 8], [68, 153, 8], [68, 102, 8], [136, 102, 8], [136, 34, 8]),
      flatRing("accent-fill", 17, 153, 7, 8),
      flatRing("accent-fill", 136, 34, 7, 8),
      ...posts,
    ],
    [
      ...box(44, 5, 100, 82, 160, 10),
      flat("inset", 51, 18, 68, 134, 110),
      flat("top", 59, 28, 52, 46, 110),
      line("fine", [59, 88, 110], [111, 88, 110]),
      line("fine", [59, 100, 110], [95, 100, 110]),
      flat("accent-fill", 59, 120, 52, 18, 110),
    ],
    [
      ...box(0, 0, 200, 170, 170, 8),
      line("fine", [0, 26, 208], [170, 26, 208]),
      ...range(3).map((i) => flatRing("inset", 14 + i * 14, 13, 4, 208)),
      line("accent", [18, 60, 208], [70, 60, 208]),
      line("line", [34, 78, 208], [128, 78, 208]),
      line("line", [34, 96, 208], [100, 96, 208]),
      line("line", [50, 114, 208], [146, 114, 208]),
      line("accent", [18, 132, 208], [54, 132, 208]),
    ],
  ];
}

// Columns that keep rising, with the next one already drawn in outline
function growth(): Part[] {
  const column = (i: number) => {
    const y = 210 - i * 70;
    const h = 36 + i * 44;
    return [
      ...box(0, y, 0, 54, 54, h, i === 3 ? "accent-fill" : "top"),
      flat("none", 9, y + 9, 36, 36, h),
    ];
  };
  const [y, h] = [-70, 212];
  return [
    [
      line("dash", [0, y + 54, 0], [0, y + 54, h], [0, y, h], [54, y, h], [54, y, 0], [54, y + 54, 0], [0, y + 54, 0]),
      line("dash", [0, y + 54, h], [54, y + 54, h], [54, y, h]),
      line("dash", [54, y + 54, h], [54, y + 54, 0]),
    ],
    column(3),
    column(2),
    column(1),
    column(0),
  ];
}

// Browser windows one behind the other, with a phone in front
function screens(): Part[] {
  const windowAt = (x: number, y: number, w: number, h: number) => [
    ...box(x, y - 7, 0, w, 7, h),
    upright("front", x, 0, w, h, y),
    line("fine", [x, y, h - 16], [x + w, y, h - 16]),
    ...range(3).map((i) => uprightRing("inset", x + 11 + i * 10, h - 8, 2.8, y)),
  ];
  return [
    [
      ...windowAt(0, 0, 200, 176),
      upright("accent-fill", 14, 104, 172, 42, 0),
    ],
    [
      ...windowAt(12, 74, 200, 142),
      ...range(3).map((i) => upright("inset", 26 + i * 60, 70, 52, 42, 74)),
    ],
    [
      ...windowAt(24, 148, 200, 112),
      line("line", [40, 148, 78], [112, 148, 78]),
      line("line", [40, 148, 64], [96, 148, 64]),
      upright("accent-fill", 40, 32, 40, 13, 148),
      upright("inset", 132, 18, 78, 64, 148),
    ],
    [
      ...box(196, 196, 0, 50, 7, 100),
      upright("front", 196, 0, 50, 100, 203),
      upright("inset", 202, 12, 38, 78, 203),
      line("line", [209, 203, 74], [233, 203, 74]),
      line("line", [209, 203, 62], [225, 203, 62]),
      upright("accent-fill", 209, 22, 24, 10, 203),
    ],
  ];
}

// Two speech panels in conversation
function conversation(): Part[] {
  const quote = (x: number, z: number, y: number) =>
    face("accent-fill", [x + 17, y, z - 34], [x, y, z - 34], [x, y, z - 16], [x + 10, y, z], [x + 17, y, z], [x + 12, y, z - 17], [x + 17, y, z - 17]);
  return [
    [
      ...box(0, -10, 96, 200, 10, 116),
      face("front", [0, 0, 212], [200, 0, 212], [200, 0, 96], [62, 0, 96], [30, 0, 66], [30, 0, 96], [0, 0, 96]),
      quote(24, 190, 0),
      quote(50, 190, 0),
      line("line", [24, 0, 134], [172, 0, 134]),
      line("line", [24, 0, 118], [128, 0, 118]),
    ],
    [
      ...box(70, 90, 34, 170, 10, 84),
      face("front", [70, 100, 118], [240, 100, 118], [240, 100, 34], [214, 100, 34], [214, 100, 6], [184, 100, 34], [70, 100, 34]),
      line("line", [90, 100, 96], [216, 100, 96]),
      line("line", [90, 100, 78], [216, 100, 78]),
      line("accent", [90, 100, 60], [150, 100, 60]),
    ],
  ];
}

// A letter rising out of the Frogobox itself
function letter(): Part[] {
  const [s, h] = [140, 100];
  const eye = (x: number) => [
    uprightRing("inset", x, 62, 21, s),
    upright("line-fill", x - 12, 59, 24, 6, s),
  ];
  return [
    [
      face("left", [0, 0, h], [s, 0, h], [s, 0, 0], [0, 0, 0]),
      face("right", [0, 0, h], [0, s, h], [0, s, 0], [0, 0, 0]),
      face("top", [0, 0, h], [s, 0, h], [s, -38, h + 34], [0, -38, h + 34]),
      face("top", [0, 0, h], [0, s, h], [-38, s, h + 34], [-38, 0, h + 34]),
    ],
    [
      upright("front", 14, 84, 112, 96, 70),
      line("line", [14, 70, 180], [70, 70, 128], [126, 70, 180]),
      uprightRing("accent-fill", 70, 130, 11, 70),
    ],
    [
      face("left", [0, s, h], [s, s, h], [s, s, 0], [0, s, 0]),
      face("right", [s, 0, h], [s, s, h], [s, s, 0], [s, 0, 0]),
      ...eye(40),
      ...eye(100),
      line("line", [14, s, 34], [56, s, 20], [70, s, 25], [84, s, 20], [126, s, 34]),
      face("top", [s, 0, h], [s, s, h], [s + 40, s, h - 18], [s + 40, 0, h - 18]),
    ],
  ];
}

function frame(parts: Part[]) {
  const all = parts.flat().flatMap((s) => s.points.split(" ").map((p) => p.split(",").map(Number)));
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const [x, y] = [Math.min(...xs) - 4, Math.min(...ys) - 4];
  return { parts, viewBox: `${x} ${y} ${Math.max(...xs) + 4 - x} ${Math.max(...ys) + 4 - y}` };
}

const drawings = {
  services: frame(layers()),
  whyUs: frame(growth()),
  portfolio: frame(screens()),
  testimonials: frame(conversation()),
  contact: frame(letter()),
};

interface IllustrationProps {
  name: keyof typeof drawings;
  className?: string;
}

export default function Illustration({ name, className = "" }: IllustrationProps) {
  const { parts, viewBox } = drawings[name];
  return (
    <AnimateOnScroll className={className} animation="animate-fade-in">
      <svg viewBox={viewBox} className="illustration h-auto w-full" aria-hidden="true" focusable="false">
        {parts.map((part, i) => (
          <g key={i} className="illustration-part" style={{ "--i": i } as CSSProperties}>
            {part.map((s, j) =>
              s.closed ? (
                <polygon key={j} points={s.points} className={`tone-${s.tone}`} />
              ) : (
                <polyline key={j} points={s.points} className={`tone-${s.tone}`} />
              )
            )}
          </g>
        ))}
      </svg>
    </AnimateOnScroll>
  );
}
