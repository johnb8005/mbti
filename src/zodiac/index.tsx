import React from "react";

import { ZodiacSign } from "../lib/zodiac/type";
import { elementClass, facts } from "./facts";
import Table from "./table";
import Wheel from "./wheel";

export default () => {
  const [selected, setSelected] = React.useState<ZodiacSign>(ZodiacSign.Aries);

  return (
    <div className="page">
      <h1>Zodiac</h1>
      <p>Choose a sign on the wheel to see its attributes.</p>
      <div className="zodiac">
        <Wheel selected={selected} onSelect={setSelected} />
        <section className={elementClass(selected)} aria-live="polite">
          <h2 className="sign-name">{ZodiacSign[selected]}</h2>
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
      <h2>All twelve signs</h2>
      <Table />
    </div>
  );
};
