import React from "../../_snowpack/pkg/react.js";
import * as Z from "../lib/zodiac/main.js";
import {Planet, ZodiacSign} from "../lib/zodiac/type.js";
import {elementClass} from "./facts.js";
const center = 320;
const ringOuter = 316;
const ringInner = 224;
const earthOrbit = 86;
const planets = [
  {planet: Planet.Mercury, orbit: 42, size: 5, longitude: 210},
  {planet: Planet.Venus, orbit: 62, size: 7, longitude: 330},
  {planet: Planet.Mars, orbit: 110, size: 6, longitude: 90, label: "above"},
  {planet: Planet.Jupiter, orbit: 134, size: 14, longitude: 240},
  {planet: Planet.Saturn, orbit: 158, size: 11, longitude: 128},
  {planet: Planet.Uranus, orbit: 178, size: 9, longitude: 25},
  {planet: Planet.Neptune, orbit: 195, size: 9, longitude: 182, label: "above"},
  {planet: Planet.Pluto, orbit: 211, size: 4, longitude: 300, label: "left"}
];
const labelProps = (x, y, size, side) => {
  switch (side) {
    case "below":
      return {x, y: y + size + 17};
    case "above":
      return {x, y: y - size - 7};
    case "left":
      return {x: x - size - 7, y, dy: "0.35em", className: "label-left"};
  }
};
const point = (r, longitude) => {
  const a = (-90 - (longitude - 15)) * Math.PI / 180;
  return {x: center + r * Math.cos(a), y: center + r * Math.sin(a)};
};
const segment = (z) => {
  const {start, end} = Z.toDegrees(z);
  const [a, b, c, d] = [
    point(ringOuter, start),
    point(ringOuter, end),
    point(ringInner, end),
    point(ringInner, start)
  ].map(({x, y}) => `${x} ${y}`);
  return `M${a}A${ringOuter} ${ringOuter} 0 0 0 ${b}L${c}A${ringInner} ${ringInner} 0 0 1 ${d}z`;
};
const useEarthRotation = (sign) => {
  const rotation = React.useRef(-30 * sign);
  const target = -30 * sign;
  const turn = ((target - rotation.current) % 360 + 540) % 360 - 180;
  rotation.current += turn;
  return rotation.current;
};
const SolarSystem = ({
  selected,
  onSelect
}) => {
  const rotation = useEarthRotation(selected);
  const ruler = Z.zodiacToPlanet(selected);
  const rulerClass = (p) => p === ruler ? "is-ruler" : "";
  const levelText = (x, y, text) => /* @__PURE__ */ React.createElement("g", {
    className: "level",
    style: {
      transform: `rotate(${-rotation}deg)`,
      transformOrigin: `${x}px ${y}px`
    }
  }, /* @__PURE__ */ React.createElement("text", {
    x,
    y,
    dy: "0.35em"
  }, text));
  return /* @__PURE__ */ React.createElement("svg", {
    className: "solar",
    viewBox: "0 0 640 640",
    role: "group",
    "aria-label": "Solar system inside the ring of zodiac signs"
  }, /* @__PURE__ */ React.createElement("circle", {
    cx: center,
    cy: center,
    r: ringInner,
    className: "sky"
  }), Z.list.map((z) => {
    const {x, y} = point(267, z * 30 + 15);
    return /* @__PURE__ */ React.createElement("g", {
      key: z,
      role: "button",
      tabIndex: 0,
      "aria-label": ZodiacSign[z],
      "aria-pressed": z === selected,
      className: `sign-segment ${elementClass(z)}`,
      onClick: () => onSelect(z),
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(z);
        }
      }
    }, /* @__PURE__ */ React.createElement("path", {
      d: segment(z)
    }), /* @__PURE__ */ React.createElement("text", {
      x,
      y: y - 15,
      dy: "0.35em",
      className: "segment-symbol"
    }, Z.toUnicode(z)), /* @__PURE__ */ React.createElement("text", {
      x,
      y: y + 23,
      className: "segment-name"
    }, ZodiacSign[z]));
  }), /* @__PURE__ */ React.createElement("g", {
    "aria-hidden": true
  }, /* @__PURE__ */ React.createElement("circle", {
    cx: center,
    cy: center,
    r: earthOrbit,
    className: "orbit"
  }), planets.map(({planet, orbit}) => /* @__PURE__ */ React.createElement("circle", {
    key: planet,
    cx: center,
    cy: center,
    r: orbit,
    className: `orbit ${rulerClass(planet)}`
  })), /* @__PURE__ */ React.createElement("g", {
    className: "earth",
    style: {transform: `rotate(${rotation}deg)`}
  }, /* @__PURE__ */ React.createElement("line", {
    x1: center,
    y1: center + earthOrbit,
    x2: center,
    y2: center - ringInner
  }), /* @__PURE__ */ React.createElement("circle", {
    cx: center,
    cy: center + earthOrbit,
    r: 8,
    className: "body-earth"
  }), /* @__PURE__ */ React.createElement("g", {
    className: `body ${rulerClass(Planet.Moon)}`
  }, /* @__PURE__ */ React.createElement("circle", {
    cx: center + 17,
    cy: center + earthOrbit,
    r: 4,
    className: `body-${Planet.Moon}`
  })), levelText(center, center + earthOrbit + 32, "Earth"), ruler === Planet.Moon && levelText(center + 46, center + earthOrbit, "Moon")), /* @__PURE__ */ React.createElement("g", {
    className: `body ${rulerClass(Planet.Sun)}`
  }, /* @__PURE__ */ React.createElement("circle", {
    cx: center,
    cy: center,
    r: 22,
    className: `body-${Planet.Sun}`
  }), /* @__PURE__ */ React.createElement("text", {
    x: center,
    y: center,
    dy: "0.35em",
    className: "sun-name"
  }, "Sun")), planets.map(({planet, orbit, size, longitude, label = "below"}) => {
    const {x, y} = point(orbit, longitude);
    return /* @__PURE__ */ React.createElement("g", {
      key: planet,
      className: `body ${rulerClass(planet)}`
    }, planet === Planet.Saturn && /* @__PURE__ */ React.createElement("ellipse", {
      cx: x,
      cy: y,
      rx: size * 1.8,
      ry: size * 0.5,
      className: "saturn-ring",
      transform: `rotate(-20 ${x} ${y})`
    }), /* @__PURE__ */ React.createElement("circle", {
      cx: x,
      cy: y,
      r: size,
      className: `body-${planet}`
    }), /* @__PURE__ */ React.createElement("text", {
      ...labelProps(x, y, size, label)
    }, Planet[planet]));
  })));
};
export default SolarSystem;
