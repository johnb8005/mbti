import React from "../../_snowpack/pkg/react.js";
import {Link} from "../../_snowpack/pkg/react-router-dom.js";
import * as T from "../lib/type.js";
import * as U from "../lib/utils.js";
import TypeTile from "../components/type-tile.js";
import {
  functionNames,
  listCognitiveFunctions,
  listPersonalities,
  listRoles
} from "../utils.js";
import Circle from "./circle.js";
import Picker, {emptySelection} from "./picker.js";
import Resources from "./resources.js";
const views = ["Role", "Cognitive function", "Circle"];
export default () => {
  const [view, setView] = React.useState(0);
  const [selection, setSelection] = React.useState(emptySelection);
  const matches = (mbti) => U.toComponent(mbti).every((v, i) => selection[i] === void 0 || selection[i] === v);
  const matching = listPersonalities.filter(matches);
  const hasSelection = matching.length < listPersonalities.length;
  const tiles = (filter) => listPersonalities.filter((x) => filter(U.toComponent(x))).map((x) => /* @__PURE__ */ React.createElement(TypeTile, {
    key: x,
    mbti: x,
    isDimmed: !matches(x)
  }));
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", {
    className: "home"
  }, /* @__PURE__ */ React.createElement("section", {
    className: "intro"
  }, /* @__PURE__ */ React.createElement("h1", null, "Four letters, sixteen types"), /* @__PURE__ */ React.createElement("p", null, "Pick a letter from each pair to find a type, or open any tile."), /* @__PURE__ */ React.createElement(Picker, {
    selection,
    onChange: setSelection
  }), /* @__PURE__ */ React.createElement("p", {
    className: "result",
    "aria-live": "polite"
  }, matching.length === 1 ? /* @__PURE__ */ React.createElement(Link, {
    className: "button",
    to: `/${matching[0]}/detail`
  }, "Open ", T.MBTI[matching[0]], ", the ", T.Personality[matching[0]]) : /* @__PURE__ */ React.createElement("span", null, hasSelection ? `${matching.length} types match` : "All 16 types shown"), hasSelection && /* @__PURE__ */ React.createElement("button", {
    type: "button",
    className: "text-button",
    onClick: () => setSelection(emptySelection)
  }, "Clear letters"))), /* @__PURE__ */ React.createElement("section", {
    className: "board",
    "aria-label": "The sixteen types"
  }, /* @__PURE__ */ React.createElement("div", {
    className: "views",
    role: "group",
    "aria-label": "Arrange types by"
  }, views.map((name, i) => /* @__PURE__ */ React.createElement("button", {
    key: name,
    type: "button",
    "aria-pressed": i === view,
    onClick: () => setView(i)
  }, name))), view === 0 && /* @__PURE__ */ React.createElement("div", {
    className: "columns"
  }, listRoles.map((role) => /* @__PURE__ */ React.createElement("div", {
    key: role,
    className: `column role-${role}`
  }, /* @__PURE__ */ React.createElement("h2", null, T.Role[role]), tiles((cps) => U.getRole(cps) === role)))), view === 1 && /* @__PURE__ */ React.createElement("div", {
    className: "columns"
  }, listCognitiveFunctions.map((fn) => /* @__PURE__ */ React.createElement("div", {
    key: fn,
    className: "column"
  }, /* @__PURE__ */ React.createElement("h2", {
    title: functionNames[fn]
  }, T.CognitiveFunction[fn]), tiles((cps) => U.toDominant(cps) === fn)))), view === 2 && /* @__PURE__ */ React.createElement(Circle, {
    matches
  }))), /* @__PURE__ */ React.createElement(Resources, null));
};
