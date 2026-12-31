import React from "../../_snowpack/pkg/react.js";
import * as Z from "../lib/zodiac/main.js";
import {ZodiacSign} from "../lib/zodiac/type.js";
import {elementClass} from "./facts.js";
const center = 220;
const outer = 216;
const inner = 112;
const point = (r, degrees) => {
  const a = (degrees - 90) * Math.PI / 180;
  return {x: center + r * Math.cos(a), y: center + r * Math.sin(a)};
};
const segment = (z) => {
  const [start, end] = [z * 30 - 15, z * 30 + 15];
  const p = [
    point(outer, start),
    point(outer, end),
    point(inner, end),
    point(inner, start)
  ].map(({x, y}) => `${x} ${y}`);
  return `M${p[0]}A${outer} ${outer} 0 0 1 ${p[1]}L${p[2]}A${inner} ${inner} 0 0 0 ${p[3]}z`;
};
const Wheel = ({
  selected,
  onSelect
}) => /* @__PURE__ */ React.createElement("svg", {
  className: "wheel",
  viewBox: "0 0 440 440",
  role: "group",
  "aria-label": "Zodiac wheel"
}, Z.list.map((z) => {
  const {x, y} = point((outer + inner) / 2, z * 30);
  return /* @__PURE__ */ React.createElement("g", {
    key: z,
    role: "button",
    tabIndex: 0,
    "aria-label": ZodiacSign[z],
    "aria-pressed": z === selected,
    className: elementClass(z),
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
    y: y - 6,
    dy: "0.35em",
    className: "wheel-symbol"
  }, Z.toUnicode(z)), /* @__PURE__ */ React.createElement("text", {
    x,
    y: y + 24,
    className: "wheel-name"
  }, ZodiacSign[z]));
}), /* @__PURE__ */ React.createElement("text", {
  x: center,
  y: center,
  dy: "0.35em",
  className: "wheel-center",
  "aria-hidden": true
}, Z.toUnicode(selected)));
export default Wheel;
