import React from "../../_snowpack/pkg/react.js";
import {Link} from "../../_snowpack/pkg/react-router-dom.js";
import * as T from "../lib/type.js";
import {roleClass} from "../utils.js";
import Glyph from "./glyph.js";
const TypeTile = ({
  mbti,
  isDimmed = false
}) => /* @__PURE__ */ React.createElement(Link, {
  to: `/${mbti}/detail`,
  className: `tile ${roleClass(mbti)} ${isDimmed ? "is-dimmed" : ""}`
}, /* @__PURE__ */ React.createElement(Glyph, {
  mbti
}), /* @__PURE__ */ React.createElement("span", {
  className: "tile-text"
}, /* @__PURE__ */ React.createElement("span", {
  className: "tile-code"
}, T.MBTI[mbti]), /* @__PURE__ */ React.createElement("span", {
  className: "tile-name"
}, T.Personality[mbti])));
export default TypeTile;
