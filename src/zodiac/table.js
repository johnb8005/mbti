import React from "../../_snowpack/pkg/react.js";
import * as Z from "../lib/zodiac/main.js";
import * as T from "../lib/zodiac/type.js";
import {elementClass, facts} from "./facts.js";
export default () => /* @__PURE__ */ React.createElement("div", {
  className: "table-scroll",
  tabIndex: 0,
  role: "region",
  "aria-label": "All twelve signs"
}, /* @__PURE__ */ React.createElement("table", {
  className: "zodiac-table"
}, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", {
  scope: "col"
}, "Name"), facts.map(({label}) => /* @__PURE__ */ React.createElement("th", {
  scope: "col",
  key: label
}, label)))), /* @__PURE__ */ React.createElement("tbody", null, Z.list.map((z) => /* @__PURE__ */ React.createElement("tr", {
  key: z,
  className: elementClass(z)
}, /* @__PURE__ */ React.createElement("th", {
  scope: "row"
}, /* @__PURE__ */ React.createElement("span", {
  className: "sign"
}, Z.toUnicode(z)), T.ZodiacSign[z]), facts.map(({label, get}) => /* @__PURE__ */ React.createElement("td", {
  key: label
}, get(z))))))));
