import React from "react";
import { Link } from "react-router-dom";

import BarList, { BarRow } from "./components/bar-list";
import RoleKey from "./components/role-key";
import * as Income from "./lib/income";
import * as T from "./lib/type";
import { formatDollars, roleClass } from "./utils";

const formatPercent = (n: number) => n.toFixed(1) + "%";

const averages: BarRow[] = Income.incomes.map(([mbti, { incomes }]) => ({
  mbti,
  value: incomes.value,
}));

const toRows = (list: number[][]): BarRow[] =>
  list.map(([mbti, _n, value]) => ({ mbti, value }));

// under 18 up to 60+
const brackets = [1, 2, 3, 4, 5, 6, 7];

const highest = Math.max(
  ...Income.averageIncomes.map((row) =>
    Math.max(...brackets.map((b) => row[b]))
  )
);

const AgeTable = () => (
  <div className="table-scroll" tabIndex={0} role="region" aria-label="Average income by age">
    <table className="age-table">
      <thead>
        <tr>
          <th scope="col">Type</th>
          {brackets.map((b) => (
            <th scope="col" key={b}>
              {Income.averageIncomesLabels[b]}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Income.averageIncomes.map((row) => (
          <tr key={row[0]} className={roleClass(row[0])}>
            <th scope="row">
              <Link to={`/${row[0]}/detail`}>{T.MBTI[row[0]]}</Link>
            </th>
            {brackets.map((b) => (
              <td key={b}>
                {formatDollars(row[b])}
                <span
                  className="cell-bar"
                  style={{ width: `${(row[b] / highest) * 100}%` }}
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default () => (
  <div className="page">
    <h1>Income for the different MBTI types</h1>
    <p>
      Source:{" "}
      <a href="https://www.truity.com/sites/default/files/fillpdf/personalityandincomereport2019.pdf">
        Truity, Personality and Income Report 2019
      </a>
    </p>
    <p className="note">
      Highly debated: treat these figures as curiosities, not predictions about
      any person.
    </p>
    <RoleKey />

    <section>
      <h2>Average income by personality</h2>
      <p>Respondents age 21+</p>
      <BarList rows={averages} format={formatDollars} />
    </section>

    <div className="two-up">
      <section>
        <h2>Earning $150k or more</h2>
        <p>Percentage of each type, respondents age 30–59</p>
        <BarList rows={toRows(Income.incomeAbove150k)} format={formatPercent} />
      </section>
      <section>
        <h2>Earning less than $15k</h2>
        <p>Percentage of each type, respondents age 21+</p>
        <BarList rows={toRows(Income.incomeUnder15k)} format={formatPercent} />
      </section>
    </div>

    <section>
      <h2>Income by age bracket</h2>
      <AgeTable />
    </section>
  </div>
);
