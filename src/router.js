import * as __SNOWPACK_ENV__ from '../_snowpack/env.js';

import React from "../_snowpack/pkg/react.js";
import {Route, Switch} from "../_snowpack/pkg/react-router-dom.js";
import {BrowserRouter as Router} from "../_snowpack/pkg/react-router-dom.js";
import Home from "./home/index.js";
import Detail from "./detail/index.js";
import Layout from "./layout/index.js";
import NotFound from "./not-found.js";
import {links} from "./link.js";
import Zodiac from "./zodiac/index.js";
import Income from "./income.js";
import Iq from "./iq.js";
const basename = __SNOWPACK_ENV__.SNOWPACK_PUBLIC_URL;
export default () => {
  return /* @__PURE__ */ React.createElement(Router, {
    basename
  }, /* @__PURE__ */ React.createElement(Layout, null, /* @__PURE__ */ React.createElement(Switch, null, /* @__PURE__ */ React.createElement(Route, {
    exact: true,
    path: "/",
    component: Home
  }), /* @__PURE__ */ React.createElement(Route, {
    exact: true,
    path: links.mbti.link,
    component: Home
  }), /* @__PURE__ */ React.createElement(Route, {
    path: "/:mbti/detail",
    component: Detail
  }), /* @__PURE__ */ React.createElement(Route, {
    path: links.income.link,
    component: Income
  }), /* @__PURE__ */ React.createElement(Route, {
    path: links.iq.link,
    component: Iq
  }), /* @__PURE__ */ React.createElement(Route, {
    path: links.zodiac.link,
    component: Zodiac
  }), /* @__PURE__ */ React.createElement(Route, {
    component: NotFound
  }))));
};
