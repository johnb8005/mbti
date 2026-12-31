import React from "react";
import { Link } from "react-router-dom";
import * as T from "../lib/type";
import * as U from "../lib/utils";
import * as Income from "../lib/income";
import * as Iq from "../lib/iq";

import { Shape } from "../components/glyph";
import TypeTile from "../components/type-tile";
import { letterPairs } from "../home/picker";
import {
  formatDollars,
  functionNames,
  roleClass,
  toImgPath,
} from "../utils";

const Avatar = ({ mbtiId }: { mbtiId: T.MBTI }) => {
  const [isMissing, setMissing] = React.useState<boolean>(false);

  if (isMissing) {
    return null;
  }

  return (
    <figure className="avatar">
      <img
        src={toImgPath(mbtiId)}
        alt={`The ${T.Personality[mbtiId]}`}
        onError={() => setMissing(true)}
      />
      <figcaption>
        Image from <a href="https://16personalities.com">16Personalities.com</a>
      </figcaption>
    </figure>
  );
};

const Content = ({ mbtiId }: { mbtiId: T.MBTI }) => {
  const cps = U.toComponent(mbtiId);
  const code: string = T.MBTI[mbtiId];

  const income = Income.incomes.find(([m]) => m === mbtiId);
  const iq = Iq.iqsDist.find(([m]) => m === mbtiId);

  const functions: [string, T.CognitiveFunction][] = [
    ["Dominant", U.toDominant(cps)],
    ["Auxiliary", U.toAuxiliary(cps)],
    ["Tertiary", U.toTertiary(cps)],
    ["Inferior", U.toInferior(cps)],
  ];

  return (
    <article className={roleClass(mbtiId)}>
      <header className="type-header">
        <div className="page">
          <div>
            <h1>
              <span className="type-code">{code}</span>{" "}
              <span className="type-name">{T.Personality[mbtiId]}</span>
            </h1>
            <p className="type-role">Role: {T.Role[U.getRole(cps)]}</p>
            <ul className="type-letters">
              {cps.map((value: number, i: number) => (
                <li key={i}>
                  <Shape position={i} value={value} />
                  {letterPairs[i].names[value]}
                </li>
              ))}
            </ul>
          </div>
          <Avatar mbtiId={mbtiId} />
        </div>
      </header>

      <div className="page type-body">
        <section>
          <h2>Cognitive functions</h2>
          <ol className="stack">
            {functions.map(([label, fn]) => (
              <li key={label}>
                <span className="stack-code">{T.CognitiveFunction[fn]}</span>
                <span>
                  <strong>{label}</strong>
                  <br />
                  {functionNames[fn]}
                </span>
              </li>
            ))}
          </ol>
          <p>
            <a href="https://en.wikipedia.org/wiki/Jungian_cognitive_functions#Isabel_Myers">
              Type dynamics on Wikipedia
            </a>
          </p>
        </section>

        <section>
          <h2>Romantic partners</h2>
          <div className="partners">
            {U.findRomanticPartners(cps).map((x) => {
              const partner = U.fromComponent(x);
              return <TypeTile key={partner} mbti={partner} />;
            })}
          </div>
        </section>

        <details className="debated">
          <summary>Income and IQ (highly debated)</summary>
          <p>
            These links to personality type are contested. Treat the figures as
            curiosities, not predictions.
          </p>
          <div className="debated-figures">
            <div>
              <h3>Income potential</h3>
              {income && (
                <p>
                  <strong className="figure">
                    {formatDollars(income[1].incomes.value)}
                  </strong>
                  average income, age 21+
                </p>
              )}
              <p>
                <Link to="/income">Compare income across types</Link>
              </p>
            </div>
            <div>
              <h3>IQ</h3>
              {iq && (
                <p>
                  <strong className="figure">{(iq[2] / iq[3]).toFixed(2)}</strong>
                  gifted/norm ratio
                </p>
              )}
              <p>
                <Link to="/iq">Compare IQ across types</Link>
              </p>
            </div>
          </div>
        </details>

        <section className="read-more">
          <h2>More on {code}</h2>
          <ul>
            <li>
              <a
                href={`https://www.16personalities.com/${code.toLowerCase()}-personality`}
              >
                16Personalities.com
              </a>
            </li>
            <li>
              <a
                href={`https://personalityjunkie.com/the-${code.toLowerCase()}/`}
              >
                The Personality Junkie
              </a>
            </li>
            <li>
              <a href={U.listToPersonalityDB(mbtiId)}>The Personality DB</a>
            </li>
          </ul>
          <p>
            <Link className="button" to="/">
              Back to all types
            </Link>
          </p>
        </section>
      </div>
    </article>
  );
};

export default Content;
