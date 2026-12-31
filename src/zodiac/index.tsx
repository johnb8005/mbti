import React from "react";

import * as Z from "../lib/zodiac/main";
import { Planet, ZodiacSign } from "../lib/zodiac/type";
import { elementClass, facts } from "./facts";
import SolarSystem from "./solar-system";
import Table from "./table";

const today = (): ZodiacSign => {
  const now = new Date();
  return Z.fromDate(now.getMonth() + 1, now.getDate());
};

const describeRuler = (z: ZodiacSign): string => {
  const planet = Z.zodiacToPlanet(z);
  const isSunOrMoon = planet === Planet.Sun || planet === Planet.Moon;
  const name = (isSunOrMoon ? "The " : "") + Planet[planet];
  const others = Z.list.filter(
    (x) => x !== z && Z.zodiacToPlanet(x) === planet
  );

  return others.length === 0
    ? `${name} rules this sign.`
    : `${name} rules this sign and ${others
        .map((x) => ZodiacSign[x])
        .join(", ")}.`;
};

export default () => {
  const [current] = React.useState<ZodiacSign>(today);
  const [selected, setSelected] = React.useState<ZodiacSign>(current);

  return (
    <div className="page">
      <h1>Zodiac</h1>
      <p>
        Choose a sign to move Earth to where it is on those dates. The line runs
        from Earth through the Sun to the sign.
      </p>
      <div className="zodiac">
        <SolarSystem selected={selected} onSelect={setSelected} />
        <section className={elementClass(selected)} aria-live="polite">
          <h2 className="sign-name">
            {Z.toUnicode(selected)} {ZodiacSign[selected]}
          </h2>
          <p>
            Seen from Earth, the Sun is in {ZodiacSign[selected]}
            {selected === current ? " today" : ""}. {describeRuler(selected)}
          </p>
          <dl className="facts">
            {facts.map(({ label, get }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{get(selected)}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <p className="note">
        Not to scale, and only Earth’s position follows the dates. The ring
        shows the zodiac signs, which no longer line up with the constellations
        of the same names.
      </p>
      <h2 className="table-title">All twelve signs</h2>
      <Table />
    </div>
  );
};
