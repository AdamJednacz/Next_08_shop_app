import type { ClothesType } from "@/types";
import type { GarmentArtProps } from "@/types/ui";

import { variables } from "@/styles/variables";
const SHAPES: Record<ClothesType, { body: string; details: string[] }> = {
  "T-shirt": {
    body: "M70 46 L88 38 Q100 50 112 38 L130 46 L162 74 L146 96 L134 86 L134 200 Q100 206 66 200 L66 86 L54 96 L38 74 Z",
    details: ["M88 38 Q100 56 112 38"],
  },
  Shirt: {
    body: "M70 44 L88 36 L100 52 L112 36 L130 44 L150 70 L162 196 L144 198 L134 96 L134 204 L66 204 L66 96 L56 198 L38 196 L50 70 Z",
    details: ["M88 36 L94 62 L100 52 L106 62 L112 36", "M100 54 L100 204", "M96 80 h8 M96 110 h8 M96 140 h8 M96 170 h8"],
  },
  Hoodie: {
    body: "M72 52 Q74 24 100 22 Q126 24 128 52 L150 64 L164 196 L144 198 L136 100 L136 204 L64 204 L64 100 L56 198 L36 196 L50 64 Z",
    details: ["M80 52 Q100 72 120 52", "M92 64 L90 92 M108 64 L110 92", "M76 150 h48 l6 34 h-60 z"],
  },
  Trousers: {
    body: "M64 32 H136 L148 214 H110 L100 92 L90 214 H52 Z",
    details: ["M64 46 H136", "M100 46 V92", "M74 54 Q82 70 96 64", "M126 54 Q118 70 104 64"],
  },
  Hat: {
    body: "M54 160 Q52 82 100 78 Q148 82 146 160 Z M46 156 H154 V184 Q100 192 46 184 Z",
    details: ["M100 78 V156", "M70 92 Q66 124 68 156", "M130 92 Q134 124 132 156", "M46 168 Q100 176 154 168"],
  },
};

const GarmentArt = ({
  type,
  color,
  className,
}: GarmentArtProps) => {
  const { body, details } = SHAPES[type];
  const light = color === "#F0F0F0" || color === "#FFF06C";
  const line = color === "#000000" ? variables.artLineOnDark : variables.artLine;
  const id = `shade-${type}-${color.slice(1)}`;

  return (
    <svg viewBox="0 0 200 240" className={className} aria-hidden focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={variables.white} stopOpacity={variables.artShine} />
          <stop offset="0.55" stopColor={variables.white} stopOpacity="0" />
          <stop offset="1" stopColor={variables.black} stopOpacity={variables.artShade} />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="222" rx="62" ry="6" fill={variables.artShadow} />
      <path d={body} fill={color} stroke={light ? variables.artOutlineLight : variables.artOutline} strokeWidth="1.2" strokeLinejoin="round" />
      <path d={body} fill={`url(#${id})`} />
      {details.map((d) => (
        <path key={d} d={d} fill="none" stroke={line} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
};

export default GarmentArt;
