import React from "../../_snowpack/pkg/react.js";
import {Link} from "../../_snowpack/pkg/react-router-dom.js";
import * as T from "../lib/type.js";
import {roleClass} from "../utils.js";
const BarList = ({
  rows,
  format,
  reference
}) => {
  const max = Math.max(...rows.map((r) => r.value));
  const sorted = [...rows].sort((a, b) => b.value - a.value);
  return /* @__PURE__ */ React.createElement("ol", {
    className: "bars"
  }, sorted.map(({mbti, value}) => /* @__PURE__ */ React.createElement("li", {
    key: mbti,
    className: roleClass(mbti)
  }, /* @__PURE__ */ React.createElement(Link, {
    to: `/${mbti}/detail`
  }, T.MBTI[mbti]), /* @__PURE__ */ React.createElement("span", {
    className: "bar-track"
  }, /* @__PURE__ */ React.createElement("span", {
    className: "bar",
    style: {width: `${value / max * 100}%`}
  }), reference !== void 0 && /* @__PURE__ */ React.createElement("span", {
    className: "bar-reference",
    style: {left: `${reference / max * 100}%`}
  })), /* @__PURE__ */ React.createElement("span", {
    className: "bar-value"
  }, format(value)))));
};
export default BarList;
