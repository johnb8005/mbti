import React from "../../_snowpack/pkg/react.js";
import {ZodiacSign} from "../lib/zodiac/type.js";
import {elementClass, facts} from "./facts.js";
import Table from "./table.js";
import Wheel from "./wheel.js";
export default () => {
  const [selected, setSelected] = React.useState(ZodiacSign.Aries);
  return /* @__PURE__ */ React.createElement("div", {
    className: "page"
  }, /* @__PURE__ */ React.createElement("h1", null, "Zodiac"), /* @__PURE__ */ React.createElement("p", null, "Choose a sign on the wheel to see its attributes."), /* @__PURE__ */ React.createElement("div", {
    className: "zodiac"
  }, /* @__PURE__ */ React.createElement(Wheel, {
    selected,
    onSelect: setSelected
  }), /* @__PURE__ */ React.createElement("section", {
    className: elementClass(selected),
    "aria-live": "polite"
  }, /* @__PURE__ */ React.createElement("h2", {
    className: "sign-name"
  }, ZodiacSign[selected]), /* @__PURE__ */ React.createElement("dl", {
    className: "facts"
  }, facts.map(({label, get}) => /* @__PURE__ */ React.createElement("div", {
    key: label
  }, /* @__PURE__ */ React.createElement("dt", null, label), /* @__PURE__ */ React.createElement("dd", null, get(selected))))))), /* @__PURE__ */ React.createElement("h2", null, "All twelve signs"), /* @__PURE__ */ React.createElement(Table, null));
};
