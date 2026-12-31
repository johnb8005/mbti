import React from "../../_snowpack/pkg/react.js";
import {Link} from "../../_snowpack/pkg/react-router-dom.js";
import * as T from "../lib/type.js";
import * as U from "../lib/utils.js";
import * as Income from "../lib/income.js";
import * as Iq from "../lib/iq.js";
import {Shape} from "../components/glyph.js";
import TypeTile from "../components/type-tile.js";
import {letterPairs} from "../home/picker.js";
import {
  formatDollars,
  functionNames,
  roleClass,
  toImgPath
} from "../utils.js";
const Avatar = ({mbtiId}) => {
  const [isMissing, setMissing] = React.useState(false);
  if (isMissing) {
    return null;
  }
  return /* @__PURE__ */ React.createElement("figure", {
    className: "avatar"
  }, /* @__PURE__ */ React.createElement("img", {
    src: toImgPath(mbtiId),
    alt: `The ${T.Personality[mbtiId]}`,
    onError: () => setMissing(true)
  }), /* @__PURE__ */ React.createElement("figcaption", null, "Image from ", /* @__PURE__ */ React.createElement("a", {
    href: "https://16personalities.com"
  }, "16Personalities.com")));
};
const Content = ({mbtiId}) => {
  const cps = U.toComponent(mbtiId);
  const code = T.MBTI[mbtiId];
  const income = Income.incomes.find(([m]) => m === mbtiId);
  const iq = Iq.iqsDist.find(([m]) => m === mbtiId);
  const functions = [
    ["Dominant", U.toDominant(cps)],
    ["Auxiliary", U.toAuxiliary(cps)],
    ["Tertiary", U.toTertiary(cps)],
    ["Inferior", U.toInferior(cps)]
  ];
  return /* @__PURE__ */ React.createElement("article", {
    className: roleClass(mbtiId)
  }, /* @__PURE__ */ React.createElement("header", {
    className: "type-header"
  }, /* @__PURE__ */ React.createElement("div", {
    className: "page"
  }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h1", null, /* @__PURE__ */ React.createElement("span", {
    className: "type-code"
  }, code), " ", /* @__PURE__ */ React.createElement("span", {
    className: "type-name"
  }, T.Personality[mbtiId])), /* @__PURE__ */ React.createElement("p", {
    className: "type-role"
  }, "Role: ", T.Role[U.getRole(cps)]), /* @__PURE__ */ React.createElement("ul", {
    className: "type-letters"
  }, cps.map((value, i) => /* @__PURE__ */ React.createElement("li", {
    key: i
  }, /* @__PURE__ */ React.createElement(Shape, {
    position: i,
    value
  }), letterPairs[i].names[value])))), /* @__PURE__ */ React.createElement(Avatar, {
    mbtiId
  }))), /* @__PURE__ */ React.createElement("div", {
    className: "page type-body"
  }, /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", null, "Cognitive functions"), /* @__PURE__ */ React.createElement("ol", {
    className: "stack"
  }, functions.map(([label, fn]) => /* @__PURE__ */ React.createElement("li", {
    key: label
  }, /* @__PURE__ */ React.createElement("span", {
    className: "stack-code"
  }, T.CognitiveFunction[fn]), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("strong", null, label), /* @__PURE__ */ React.createElement("br", null), functionNames[fn])))), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("a", {
    href: "https://en.wikipedia.org/wiki/Jungian_cognitive_functions#Isabel_Myers"
  }, "Type dynamics on Wikipedia"))), /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", null, "Romantic partners"), /* @__PURE__ */ React.createElement("div", {
    className: "partners"
  }, U.findRomanticPartners(cps).map((x) => {
    const partner = U.fromComponent(x);
    return /* @__PURE__ */ React.createElement(TypeTile, {
      key: partner,
      mbti: partner
    });
  }))), /* @__PURE__ */ React.createElement("details", {
    className: "debated"
  }, /* @__PURE__ */ React.createElement("summary", null, "Income and IQ (highly debated)"), /* @__PURE__ */ React.createElement("p", null, "These links to personality type are contested. Treat the figures as curiosities, not predictions."), /* @__PURE__ */ React.createElement("div", {
    className: "debated-figures"
  }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", null, "Income potential"), income && /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("strong", {
    className: "figure"
  }, formatDollars(income[1].incomes.value)), "average income, age 21+"), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement(Link, {
    to: "/income"
  }, "Compare income across types"))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", null, "IQ"), iq && /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("strong", {
    className: "figure"
  }, (iq[2] / iq[3]).toFixed(2)), "gifted/norm ratio"), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement(Link, {
    to: "/iq"
  }, "Compare IQ across types"))))), /* @__PURE__ */ React.createElement("section", {
    className: "read-more"
  }, /* @__PURE__ */ React.createElement("h2", null, "More on ", code), /* @__PURE__ */ React.createElement("ul", null, /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("a", {
    href: `https://www.16personalities.com/${code.toLowerCase()}-personality`
  }, "16Personalities.com")), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("a", {
    href: `https://personalityjunkie.com/the-${code.toLowerCase()}/`
  }, "The Personality Junkie")), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("a", {
    href: U.listToPersonalityDB(mbtiId)
  }, "The Personality DB"))), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement(Link, {
    className: "button",
    to: "/"
  }, "Back to all types")))));
};
export default Content;
