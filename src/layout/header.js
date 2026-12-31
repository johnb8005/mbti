import React from "../../_snowpack/pkg/react.js";
import {Link, NavLink} from "../../_snowpack/pkg/react-router-dom.js";
import {links, menus} from "../link.js";
export default () => /* @__PURE__ */ React.createElement("header", {
  className: "site-header"
}, /* @__PURE__ */ React.createElement(Link, {
  to: "/",
  className: "wordmark"
}, "MBTI"), /* @__PURE__ */ React.createElement("nav", null, menus.map((menu) => /* @__PURE__ */ React.createElement(NavLink, {
  key: menu.link,
  to: menu.link,
  isActive: (match, location) => !!match || menu.link === links.mbti.link && (location.pathname === "/" || location.pathname.endsWith("/detail"))
}, menu.link === links.mbti.link ? "Types" : menu.name))));
