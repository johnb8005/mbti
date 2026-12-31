import React from "react";

import * as Z from "../lib/zodiac/main";
import * as T from "../lib/zodiac/type";
import { elementClass, facts } from "./facts";

export default () => (
  <div className="table-scroll" tabIndex={0} role="region" aria-label="All twelve signs">
    <table className="zodiac-table">
      <thead>
        <tr>
          <th scope="col">Name</th>
          {facts.map(({ label }) => (
            <th scope="col" key={label}>
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Z.list.map((z) => (
          <tr key={z} className={elementClass(z)}>
            <th scope="row">
              <span className="sign">{Z.toUnicode(z)}</span>
              {T.ZodiacSign[z]}
            </th>
            {facts.map(({ label, get }) => (
              <td key={label}>{get(z)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
