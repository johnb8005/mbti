import React from "../_snowpack/pkg/react.js";
import BarList from "./components/bar-list.js";
import RoleKey from "./components/role-key.js";
import * as Iq from "./lib/iq.js";
const rows = Iq.iqsDist.map(([mbti, _n, gifted, norm]) => ({
  mbti,
  value: gifted / norm
}));
export default () => /* @__PURE__ */ React.createElement("div", {
  className: "page"
}, /* @__PURE__ */ React.createElement("h1", null, "IQ for the different MBTI types"), /* @__PURE__ */ React.createElement("p", null, "Source:", " ", /* @__PURE__ */ React.createElement("a", {
  href: "https://www.quora.com/Whats-the-relationship-between-an-MBTI-and-IQ"
}, "What’s the relationship between an MBTI and IQ, Quora")), /* @__PURE__ */ React.createElement("p", {
  className: "note"
}, "Highly debated: treat these figures as curiosities, not predictions about any person."), /* @__PURE__ */ React.createElement(RoleKey, null), /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", null, "Gifted/norm ratio"), /* @__PURE__ */ React.createElement("p", null, "Each type’s share of the gifted group divided by its share of the norm group. The line marks 1, where both shares are equal."), /* @__PURE__ */ React.createElement(BarList, {
  rows,
  format: (n) => n.toFixed(2),
  reference: 1
})));
