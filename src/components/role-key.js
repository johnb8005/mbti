import React from "../../_snowpack/pkg/react.js";
import * as T from "../lib/type.js";
import {listRoles} from "../utils.js";
const RoleKey = () => /* @__PURE__ */ React.createElement("ul", {
  className: "role-key",
  "aria-label": "Bar colours by role"
}, listRoles.map((role) => /* @__PURE__ */ React.createElement("li", {
  key: role,
  className: `role-${role}`
}, T.Role[role])));
export default RoleKey;
