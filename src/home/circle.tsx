import React from "react";
import { Link } from "react-router-dom";
import * as T from "../lib/type";
import { listPersonalities, roleClass } from "../utils";

const center = 220;
const radius = 184;

// i and i + 8 differ only in their first letter and sit opposite each other
const toPoint = (mbti: T.MBTI) => {
  const angle = ((mbti % 8) * Math.PI) / 8 + (mbti < 8 ? Math.PI : 0);
  return {
    x: center + radius * Math.cos(angle),
    y: center + radius * Math.sin(angle),
  };
};

const Circle = ({ matches }: { matches: (mbti: T.MBTI) => boolean }) => (
  <figure className="circle">
    <svg viewBox="0 0 440 440">
      {listPersonalities.slice(0, 8).map((mbti) => {
        const a = toPoint(mbti);
        const b = toPoint(mbti + 8);
        return (
          <line key={mbti} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
        );
      })}
      {listPersonalities.map((mbti) => {
        const { x, y } = toPoint(mbti);
        return (
          <Link
            key={mbti}
            to={`/${mbti}/detail`}
            className={`${roleClass(mbti)} ${matches(mbti) ? "" : "is-dimmed"}`}
            aria-label={`${T.MBTI[mbti]}, ${T.Personality[mbti]}`}
          >
            <circle cx={x} cy={y} r={31} />
            <text x={x} y={y} dy="0.35em" textAnchor="middle">
              {T.MBTI[mbti]}
            </text>
          </Link>
        );
      })}
    </svg>
    <figcaption>
      Types facing each other share every letter but the first.
    </figcaption>
  </figure>
);

export default Circle;
