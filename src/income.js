import React from "../_snowpack/pkg/react.js";
import {Link} from "../_snowpack/pkg/react-router-dom.js";
import BarList from "./components/bar-list.js";
import RoleKey from "./components/role-key.js";
import * as Income from "./lib/income.js";
import * as T from "./lib/type.js";
import {formatDollars, roleClass} from "./utils.js";
const formatPercent = (n) => n.toFixed(1) + "%";
const averages = Income.incomes.map(([mbti, {incomes}]) => ({
  mbti,
  value: incomes.value
}));
const toRows = (list) => list.map(([mbti, _n, value]) => ({mbti, value}));
const brackets = [1, 2, 3, 4, 5, 6, 7];
const highest = Math.max(...Income.averageIncomes.map((row) => Math.max(...brackets.map((b) => row[b]))));
const AgeTable = () => /* @__PURE__ */ React.createElement("div", {
  className: "table-scroll",
  tabIndex: 0,
  role: "region",
  "aria-label": "Average income by age"
}, /* @__PURE__ */ React.createElement("table", {
  className: "age-table"
}, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", {
  scope: "col"
}, "Type"), brackets.map((b) => /* @__PURE__ */ React.createElement("th", {
  scope: "col",
  key: b
}, Income.averageIncomesLabels[b])))), /* @__PURE__ */ React.createElement("tbody", null, Income.averageIncomes.map((row) => /* @__PURE__ */ React.createElement("tr", {
  key: row[0],
  className: roleClass(row[0])
}, /* @__PURE__ */ React.createElement("th", {
  scope: "row"
}, /* @__PURE__ */ React.createElement(Link, {
  to: `/${row[0]}/detail`
}, T.MBTI[row[0]])), brackets.map((b) => /* @__PURE__ */ React.createElement("td", {
  key: b
}, formatDollars(row[b]), /* @__PURE__ */ React.createElement("span", {
  className: "cell-bar",
  style: {width: `${row[b] / highest * 100}%`}
}))))))));
export default () => /* @__PURE__ */ React.createElement("div", {
  className: "page"
}, /* @__PURE__ */ React.createElement("h1", null, "Income for the different MBTI types"), /* @__PURE__ */ React.createElement("p", null, "Source:", " ", /* @__PURE__ */ React.createElement("a", {
  href: "https://www.truity.com/sites/default/files/fillpdf/personalityandincomereport2019.pdf"
}, "Truity, Personality and Income Report 2019")), /* @__PURE__ */ React.createElement("p", {
  className: "note"
}, "Highly debated: treat these figures as curiosities, not predictions about any person."), /* @__PURE__ */ React.createElement(RoleKey, null), /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", null, "Average income by personality"), /* @__PURE__ */ React.createElement("p", null, "Respondents age 21+"), /* @__PURE__ */ React.createElement(BarList, {
  rows: averages,
  format: formatDollars
})), /* @__PURE__ */ React.createElement("div", {
  className: "two-up"
}, /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", null, "Earning $150k or more"), /* @__PURE__ */ React.createElement("p", null, "Percentage of each type, respondents age 30–59"), /* @__PURE__ */ React.createElement(BarList, {
  rows: toRows(Income.incomeAbove150k),
  format: formatPercent
})), /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", null, "Earning less than $15k"), /* @__PURE__ */ React.createElement("p", null, "Percentage of each type, respondents age 21+"), /* @__PURE__ */ React.createElement(BarList, {
  rows: toRows(Income.incomeUnder15k),
  format: formatPercent
}))), /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", null, "Income by age bracket"), /* @__PURE__ */ React.createElement(AgeTable, null)));
