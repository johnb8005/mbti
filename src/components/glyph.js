import React from "../../_snowpack/pkg/react.js";
import * as U from "../lib/utils.js";
const shapes = [
  [
    /* @__PURE__ */ React.createElement("circle", {
      cx: 25,
      cy: 25,
      r: 19
    }),
    /* @__PURE__ */ React.createElement("path", {
      fillRule: "evenodd",
      d: "M25 6a19 19 0 1 0 0 38a19 19 0 1 0 0-38zm0 7a12 12 0 1 1 0 24a12 12 0 1 1 0-24zm0 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10z"
    })
  ],
  [
    /* @__PURE__ */ React.createElement("path", {
      d: "M25 7L45 43H5z"
    }),
    /* @__PURE__ */ React.createElement("path", {
      d: "M8 8h34v34H8z"
    })
  ],
  [
    /* @__PURE__ */ React.createElement("path", {
      d: "M7 7h16a20 20 0 0 1 20 20v16H27A20 20 0 0 1 7 23z"
    }),
    /* @__PURE__ */ React.createElement("path", {
      d: "M18 6h14v12h12v14H32v12H18V32H6V18h12z"
    })
  ],
  [
    /* @__PURE__ */ React.createElement("path", {
      d: "M7 8h36v8H7zM7 21h36v8H7zM7 34h36v8H7z"
    }),
    /* @__PURE__ */ React.createElement("path", {
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 8,
      d: "M5 17c7-11 13-11 20 0s13 11 20 0M5 36c7-11 13-11 20 0s13 11 20 0"
    })
  ]
];
export const Shape = ({
  position,
  value
}) => /* @__PURE__ */ React.createElement("svg", {
  className: "shape",
  viewBox: "0 0 50 50",
  fill: "currentColor",
  "aria-hidden": true
}, shapes[position][value]);
const Glyph = ({mbti}) => /* @__PURE__ */ React.createElement("svg", {
  className: "glyph",
  viewBox: "0 0 100 100",
  "aria-hidden": true
}, U.toComponent(mbti).map((value, i) => {
  const inverted = i === 1 || i === 2;
  return /* @__PURE__ */ React.createElement("g", {
    key: i,
    transform: `translate(${i % 2 * 50} ${Math.floor(i / 2) * 50})`,
    className: inverted ? "quad quad-inverted" : "quad",
    fill: "currentColor"
  }, /* @__PURE__ */ React.createElement("rect", {
    width: 50,
    height: 50,
    className: "quad-ground"
  }), shapes[i][value]);
}));
export default Glyph;
