import React from "react";
import * as Z from "../lib/zodiac/main";
import { Planet, ZodiacSign } from "../lib/zodiac/type";
import { elementClass } from "./facts";

const center = 320;
const ringOuter = 316;
const ringInner = 224;
const earthOrbit = 86;

type Side = "below" | "above" | "left";

// orbit and size are drawn to be readable, not to scale; longitude is a fixed
// placement, inner planets sit between the spots where Earth stops
const planets: {
  planet: Planet;
  orbit: number;
  size: number;
  longitude: number;
  label?: Side;
}[] = [
  { planet: Planet.Mercury, orbit: 42, size: 5, longitude: 210 },
  { planet: Planet.Venus, orbit: 62, size: 7, longitude: 330 },
  { planet: Planet.Mars, orbit: 110, size: 6, longitude: 90, label: "above" },
  { planet: Planet.Jupiter, orbit: 134, size: 14, longitude: 240 },
  { planet: Planet.Saturn, orbit: 158, size: 11, longitude: 128 },
  { planet: Planet.Uranus, orbit: 178, size: 9, longitude: 25 },
  { planet: Planet.Neptune, orbit: 195, size: 9, longitude: 182, label: "above" },
  { planet: Planet.Pluto, orbit: 211, size: 4, longitude: 300, label: "left" },
];

const labelProps = (x: number, y: number, size: number, side: Side) => {
  switch (side) {
    case "below":
      return { x, y: y + size + 17 };
    case "above":
      return { x, y: y - size - 7 };
    case "left":
      return { x: x - size - 7, y, dy: "0.35em", className: "label-left" };
  }
};

/**
 * Seen from above the Sun's north pole, so longitude runs counterclockwise.
 * The middle of Aries (15°) is at the top.
 */
const point = (r: number, longitude: number) => {
  const a = ((-90 - (longitude - 15)) * Math.PI) / 180;
  return { x: center + r * Math.cos(a), y: center + r * Math.sin(a) };
};

const segment = (z: ZodiacSign): string => {
  const { start, end } = Z.toDegrees(z);
  const [a, b, c, d] = [
    point(ringOuter, start),
    point(ringOuter, end),
    point(ringInner, end),
    point(ringInner, start),
  ].map(({ x, y }) => `${x} ${y}`);
  return `M${a}A${ringOuter} ${ringOuter} 0 0 0 ${b}L${c}A${ringInner} ${ringInner} 0 0 1 ${d}z`;
};

/** Follows the sign the short way round, so Earth never swings back a full turn. */
const useEarthRotation = (sign: ZodiacSign): number => {
  const rotation = React.useRef<number>(-30 * sign);
  const target = -30 * sign;
  const turn = (((target - rotation.current) % 360) + 540) % 360 - 180;
  rotation.current += turn;
  return rotation.current;
};

const SolarSystem = ({
  selected,
  onSelect,
}: {
  selected: ZodiacSign;
  onSelect: (z: ZodiacSign) => void;
}) => {
  const rotation = useEarthRotation(selected);
  const ruler = Z.zodiacToPlanet(selected);
  const rulerClass = (p: Planet) => (p === ruler ? "is-ruler" : "");

  // turns with Earth, but keeps its own text level
  const levelText = (x: number, y: number, text: string) => (
    <g
      className="level"
      style={{
        transform: `rotate(${-rotation}deg)`,
        transformOrigin: `${x}px ${y}px`,
      }}
    >
      <text x={x} y={y} dy="0.35em">
        {text}
      </text>
    </g>
  );

  return (
    <svg
      className="solar"
      viewBox="0 0 640 640"
      role="group"
      aria-label="Solar system inside the ring of zodiac signs"
    >
      <circle cx={center} cy={center} r={ringInner} className="sky" />

      {Z.list.map((z) => {
        const { x, y } = point(267, z * 30 + 15);
        return (
          <g
            key={z}
            role="button"
            tabIndex={0}
            aria-label={ZodiacSign[z]}
            aria-pressed={z === selected}
            className={`sign-segment ${elementClass(z)}`}
            onClick={() => onSelect(z)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(z);
              }
            }}
          >
            <path d={segment(z)} />
            <text x={x} y={y - 15} dy="0.35em" className="segment-symbol">
              {Z.toUnicode(z)}
            </text>
            <text x={x} y={y + 23} className="segment-name">
              {ZodiacSign[z]}
            </text>
          </g>
        );
      })}

      <g aria-hidden>
        <circle cx={center} cy={center} r={earthOrbit} className="orbit" />
        {planets.map(({ planet, orbit }) => (
          <circle
            key={planet}
            cx={center}
            cy={center}
            r={orbit}
            className={`orbit ${rulerClass(planet)}`}
          />
        ))}

        <g className="earth" style={{ transform: `rotate(${rotation}deg)` }}>
          <line
            x1={center}
            y1={center + earthOrbit}
            x2={center}
            y2={center - ringInner}
          />
          <circle
            cx={center}
            cy={center + earthOrbit}
            r={8}
            className="body-earth"
          />
          <g className={`body ${rulerClass(Planet.Moon)}`}>
            <circle
              cx={center + 17}
              cy={center + earthOrbit}
              r={4}
              className={`body-${Planet.Moon}`}
            />
          </g>
          {levelText(center, center + earthOrbit + 32, "Earth")}
          {ruler === Planet.Moon &&
            levelText(center + 46, center + earthOrbit, "Moon")}
        </g>

        <g className={`body ${rulerClass(Planet.Sun)}`}>
          <circle
            cx={center}
            cy={center}
            r={22}
            className={`body-${Planet.Sun}`}
          />
          <text x={center} y={center} dy="0.35em" className="sun-name">
            Sun
          </text>
        </g>

        {planets.map(({ planet, orbit, size, longitude, label = "below" }) => {
          const { x, y } = point(orbit, longitude);
          return (
            <g key={planet} className={`body ${rulerClass(planet)}`}>
              {planet === Planet.Saturn && (
                <ellipse
                  cx={x}
                  cy={y}
                  rx={size * 1.8}
                  ry={size * 0.5}
                  className="saturn-ring"
                  transform={`rotate(-20 ${x} ${y})`}
                />
              )}
              <circle cx={x} cy={y} r={size} className={`body-${planet}`} />
              <text {...labelProps(x, y, size, label)}>
                {Planet[planet]}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

export default SolarSystem;
