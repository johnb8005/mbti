import React from "react";
import { Link } from "react-router-dom";
import * as T from "../lib/type";
import { roleClass } from "../utils";

export interface BarRow {
  mbti: T.MBTI;
  value: number;
}

/** One bar per type, highest first, coloured by role. */
const BarList = ({
  rows,
  format,
  reference,
}: {
  rows: BarRow[];
  format: (n: number) => string;
  reference?: number;
}) => {
  const max = Math.max(...rows.map((r) => r.value));
  const sorted = [...rows].sort((a, b) => b.value - a.value);

  return (
    <ol className="bars">
      {sorted.map(({ mbti, value }) => (
        <li key={mbti} className={roleClass(mbti)}>
          <Link to={`/${mbti}/detail`}>{T.MBTI[mbti]}</Link>
          <span className="bar-track">
            <span className="bar" style={{ width: `${(value / max) * 100}%` }} />
            {reference !== undefined && (
              <span
                className="bar-reference"
                style={{ left: `${(reference / max) * 100}%` }}
              />
            )}
          </span>
          <span className="bar-value">{format(value)}</span>
        </li>
      ))}
    </ol>
  );
};

export default BarList;
