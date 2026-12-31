import React from "react";
import { Link } from "react-router-dom";

import * as T from "../lib/type";
import * as U from "../lib/utils";
import TypeTile from "../components/type-tile";
import {
  functionNames,
  listCognitiveFunctions,
  listPersonalities,
  listRoles,
} from "../utils";
import Circle from "./circle";
import Picker, { emptySelection, Selection } from "./picker";
import Resources from "./resources";

const views = ["Role", "Cognitive function", "Circle"];

export default () => {
  const [view, setView] = React.useState<number>(0);
  const [selection, setSelection] = React.useState<Selection>(emptySelection);

  const matches = (mbti: T.MBTI): boolean =>
    U.toComponent(mbti).every(
      (v, i) => selection[i] === undefined || selection[i] === v
    );

  const matching = listPersonalities.filter(matches);
  const hasSelection = matching.length < listPersonalities.length;

  const tiles = (filter: (cps: T.MBTIComponent) => boolean) =>
    listPersonalities
      .filter((x) => filter(U.toComponent(x)))
      .map((x) => <TypeTile key={x} mbti={x} isDimmed={!matches(x)} />);

  return (
    <>
      <div className="home">
        <section className="intro">
          <h1>Four letters, sixteen types</h1>
          <p>
            Pick a letter from each pair to find a type, or open any tile.
          </p>
          <Picker selection={selection} onChange={setSelection} />
          <p className="result" aria-live="polite">
            {matching.length === 1 ? (
              <Link className="button" to={`/${matching[0]}/detail`}>
                Open {T.MBTI[matching[0]]}, the {T.Personality[matching[0]]}
              </Link>
            ) : (
              <span>
                {hasSelection
                  ? `${matching.length} types match`
                  : "All 16 types shown"}
              </span>
            )}
            {hasSelection && (
              <button
                type="button"
                className="text-button"
                onClick={() => setSelection(emptySelection)}
              >
                Clear letters
              </button>
            )}
          </p>
        </section>

        <section className="board" aria-label="The sixteen types">
          <div className="views" role="group" aria-label="Arrange types by">
            {views.map((name, i) => (
              <button
                key={name}
                type="button"
                aria-pressed={i === view}
                onClick={() => setView(i)}
              >
                {name}
              </button>
            ))}
          </div>

          {view === 0 && (
            <div className="columns">
              {listRoles.map((role) => (
                <div key={role} className={`column role-${role}`}>
                  <h2>{T.Role[role]}</h2>
                  {tiles((cps) => U.getRole(cps) === role)}
                </div>
              ))}
            </div>
          )}

          {view === 1 && (
            <div className="columns">
              {listCognitiveFunctions.map((fn) => (
                <div key={fn} className="column">
                  <h2 title={functionNames[fn]}>{T.CognitiveFunction[fn]}</h2>
                  {tiles((cps) => U.toDominant(cps) === fn)}
                </div>
              ))}
            </div>
          )}

          {view === 2 && <Circle matches={matches} />}
        </section>
      </div>
      <Resources />
    </>
  );
};
