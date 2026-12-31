import React from "../../_snowpack/pkg/react.js";
import * as Z from "../lib/zodiac/main.js";
import {Planet, ZodiacSign} from "../lib/zodiac/type.js";
import {elementClass, facts} from "./facts.js";
import SolarSystem from "./solar-system.js";
import Table from "./table.js";
const today = () => {
  const now = new Date();
  return Z.fromDate(now.getMonth() + 1, now.getDate());
};
const describeRuler = (z) => {
  const planet = Z.zodiacToPlanet(z);
  const isSunOrMoon = planet === Planet.Sun || planet === Planet.Moon;
  const name = (isSunOrMoon ? "The " : "") + Planet[planet];
  const others = Z.list.filter((x) => x !== z && Z.zodiacToPlanet(x) === planet);
  return others.length === 0 ? `${name} rules this sign.` : `${name} rules this sign and ${others.map((x) => ZodiacSign[x]).join(", ")}.`;
};
export default () => {
  const [current] = React.useState(today);
  const [selected, setSelected] = React.useState(current);
  return /* @__PURE__ */ React.createElement("div", {
    className: "page"
  }, /* @__PURE__ */ React.createElement("h1", null, "Zodiac"), /* @__PURE__ */ React.createElement("p", null, "Choose a sign to move Earth to where it is on those dates. The line runs from Earth through the Sun to the sign."), /* @__PURE__ */ React.createElement("div", {
    className: "zodiac"
  }, /* @__PURE__ */ React.createElement(SolarSystem, {
    selected,
    onSelect: setSelected
  }), /* @__PURE__ */ React.createElement("section", {
    className: elementClass(selected),
    "aria-live": "polite"
  }, /* @__PURE__ */ React.createElement("h2", {
    className: "sign-name"
  }, Z.toUnicode(selected), " ", ZodiacSign[selected]), /* @__PURE__ */ React.createElement("p", null, "Seen from Earth, the Sun is in ", ZodiacSign[selected], selected === current ? " today" : "", ". ", describeRuler(selected)), /* @__PURE__ */ React.createElement("dl", {
    className: "facts"
  }, facts.map(({label, get}) => /* @__PURE__ */ React.createElement("div", {
    key: label
  }, /* @__PURE__ */ React.createElement("dt", null, label), /* @__PURE__ */ React.createElement("dd", null, get(selected))))))), /* @__PURE__ */ React.createElement("p", {
    className: "note"
  }, "Not to scale, and only Earth’s position follows the dates. The ring shows the zodiac signs, which no longer line up with the constellations of the same names."), /* @__PURE__ */ React.createElement("h2", {
    className: "table-title"
  }, "All twelve signs"), /* @__PURE__ */ React.createElement(Table, null));
};
