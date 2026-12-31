import React from "react";

import BarList from "./components/bar-list";
import RoleKey from "./components/role-key";
import * as Iq from "./lib/iq";

const rows = Iq.iqsDist.map(([mbti, _n, gifted, norm]) => ({
  mbti,
  value: gifted / norm,
}));

export default () => (
  <div className="page">
    <h1>IQ for the different MBTI types</h1>
    <p>
      Source:{" "}
      <a href="https://www.quora.com/Whats-the-relationship-between-an-MBTI-and-IQ">
        What’s the relationship between an MBTI and IQ, Quora
      </a>
    </p>
    <p className="note">
      Highly debated: treat these figures as curiosities, not predictions about
      any person.
    </p>
    <RoleKey />
    <section>
      <h2>Gifted/norm ratio</h2>
      <p>
        Each type’s share of the gifted group divided by its share of the norm
        group. The line marks 1, where both shares are equal.
      </p>
      <BarList rows={rows} format={(n) => n.toFixed(2)} reference={1} />
    </section>
  </div>
);
