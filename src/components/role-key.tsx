import React from "react";
import * as T from "../lib/type";
import { listRoles } from "../utils";

const RoleKey = () => (
  <ul className="role-key" aria-label="Bar colours by role">
    {listRoles.map((role) => (
      <li key={role} className={`role-${role}`}>
        {T.Role[role]}
      </li>
    ))}
  </ul>
);

export default RoleKey;
