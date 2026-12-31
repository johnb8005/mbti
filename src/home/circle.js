import React from "../../_snowpack/pkg/react.js";
import {Link} from "../../_snowpack/pkg/react-router-dom.js";
import * as T from "../lib/type.js";
import {listPersonalities, roleClass} from "../utils.js";
const center = 220;
const radius = 184;
const toPoint = (mbti) => {
  const angle = mbti % 8 * Math.PI / 8 + (mbti < 8 ? Math.PI : 0);
  return {
    x: center + radius * Math.cos(angle),
    y: center + radius * Math.sin(angle)
  };
};
const Circle = ({matches}) => /* @__PURE__ */ React.createElement("figure", {
  className: "circle"
}, /* @__PURE__ */ React.createElement("svg", {
  viewBox: "0 0 440 440"
}, listPersonalities.slice(0, 8).map((mbti) => {
  const a = toPoint(mbti);
  const b = toPoint(mbti + 8);
  return /* @__PURE__ */ React.createElement("line", {
    key: mbti,
    x1: a.x,
    y1: a.y,
    x2: b.x,
    y2: b.y
  });
}), listPersonalities.map((mbti) => {
  const {x, y} = toPoint(mbti);
  return /* @__PURE__ */ React.createElement(Link, {
    key: mbti,
    to: `/${mbti}/detail`,
    className: `${roleClass(mbti)} ${matches(mbti) ? "" : "is-dimmed"}`,
    "aria-label": `${T.MBTI[mbti]}, ${T.Personality[mbti]}`
  }, /* @__PURE__ */ React.createElement("circle", {
    cx: x,
    cy: y,
    r: 31
  }), /* @__PURE__ */ React.createElement("text", {
    x,
    y,
    dy: "0.35em",
    textAnchor: "middle"
  }, T.MBTI[mbti]));
})), /* @__PURE__ */ React.createElement("figcaption", null, "Types facing each other share every letter but the first."));
export default Circle;
