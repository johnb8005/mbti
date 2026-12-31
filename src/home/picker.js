import React from "../../_snowpack/pkg/react.js";
import {Shape} from "../components/glyph.js";
import * as T from "../lib/type.js";
export const emptySelection = [
  void 0,
  void 0,
  void 0,
  void 0
];
export const letterPairs = [
  {letters: T.Attitude, names: ["Extraversion", "Introversion"]},
  {letters: T.Function1, names: ["Intuition", "Sensing"]},
  {letters: T.Function2, names: ["Feeling", "Thinking"]},
  {letters: T.LifeStyle, names: ["Judging", "Perceiving"]}
];
const Picker = ({
  selection,
  onChange
}) => {
  const toggle = (position, value) => onChange(selection.map((v, i) => i !== position ? v : v === value ? void 0 : value));
  return /* @__PURE__ */ React.createElement("div", {
    className: "picker"
  }, letterPairs.map(({letters, names}, position) => /* @__PURE__ */ React.createElement("div", {
    key: position,
    className: "pair",
    role: "group",
    "aria-label": names.join(" or ")
  }, names.map((name, value) => /* @__PURE__ */ React.createElement("button", {
    key: value,
    type: "button",
    "aria-pressed": selection[position] === value,
    onClick: () => toggle(position, value)
  }, /* @__PURE__ */ React.createElement(Shape, {
    position,
    value
  }), /* @__PURE__ */ React.createElement("span", {
    className: "pair-letter"
  }, letters[value]), /* @__PURE__ */ React.createElement("span", {
    className: "pair-name"
  }, name))))));
};
export default Picker;
