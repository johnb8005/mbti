import React from "react";
import * as Z from "../lib/zodiac/main";
import { ZodiacSign } from "../lib/zodiac/type";
import { elementClass } from "./facts";

const center = 220;
const outer = 216;
const inner = 112;

const point = (r: number, degrees: number) => {
  const a = ((degrees - 90) * Math.PI) / 180;
  return { x: center + r * Math.cos(a), y: center + r * Math.sin(a) };
};

const segment = (z: ZodiacSign): string => {
  const [start, end] = [z * 30 - 15, z * 30 + 15];
  const p = [
    point(outer, start),
    point(outer, end),
    point(inner, end),
    point(inner, start),
  ].map(({ x, y }) => `${x} ${y}`);
  return `M${p[0]}A${outer} ${outer} 0 0 1 ${p[1]}L${p[2]}A${inner} ${inner} 0 0 0 ${p[3]}z`;
};

const Wheel = ({
  selected,
  onSelect,
}: {
  selected: ZodiacSign;
  onSelect: (z: ZodiacSign) => void;
}) => (
  <svg
    className="wheel"
    viewBox="0 0 440 440"
    role="group"
    aria-label="Zodiac wheel"
  >
    {Z.list.map((z) => {
      const { x, y } = point((outer + inner) / 2, z * 30);
      return (
        <g
          key={z}
          role="button"
          tabIndex={0}
          aria-label={ZodiacSign[z]}
          aria-pressed={z === selected}
          className={elementClass(z)}
          onClick={() => onSelect(z)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect(z);
            }
          }}
        >
          <path d={segment(z)} />
          <text x={x} y={y - 6} dy="0.35em" className="wheel-symbol">
            {Z.toUnicode(z)}
          </text>
          <text x={x} y={y + 24} className="wheel-name">
            {ZodiacSign[z]}
          </text>
        </g>
      );
    })}
    <text x={center} y={center} dy="0.35em" className="wheel-center" aria-hidden>
      {Z.toUnicode(selected)}
    </text>
  </svg>
);

export default Wheel;
