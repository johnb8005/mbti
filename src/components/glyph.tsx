import React from "react";
import * as T from "../lib/type";
import * as U from "../lib/utils";

/**
 * Every type is four either/or letters, so every type can be drawn as four
 * either/or shapes. `shapes[position][value]` follows the enums in lib/type,
 * each shape is drawn in a 50x50 box.
 */
const shapes: [JSX.Element, JSX.Element][] = [
  [
    // E: a full disc, I: a ring around a small core
    <circle cx={25} cy={25} r={19} />,
    <path
      fillRule="evenodd"
      d="M25 6a19 19 0 1 0 0 38a19 19 0 1 0 0-38zm0 7a12 12 0 1 1 0 24a12 12 0 1 1 0-24zm0 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10z"
    />,
  ],
  [
    // N: a peak, S: a block
    <path d="M25 7L45 43H5z" />,
    <path d="M8 8h34v34H8z" />,
  ],
  [
    // F: a leaf, T: a plus
    <path d="M7 7h16a20 20 0 0 1 20 20v16H27A20 20 0 0 1 7 23z" />,
    <path d="M18 6h14v12h12v14H32v12H18V32H6V18h12z" />,
  ],
  [
    // J: even bars, P: a loose wave
    <path d="M7 8h36v8H7zM7 21h36v8H7zM7 34h36v8H7z" />,
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth={8}
      d="M5 17c7-11 13-11 20 0s13 11 20 0M5 36c7-11 13-11 20 0s13 11 20 0"
    />,
  ],
];

export const Shape = ({
  position,
  value,
}: {
  position: number;
  value: number;
}) => (
  <svg className="shape" viewBox="0 0 50 50" fill="currentColor" aria-hidden>
    {shapes[position][value]}
  </svg>
);

const Glyph = ({ mbti }: { mbti: T.MBTI }) => (
  <svg className="glyph" viewBox="0 0 100 100" aria-hidden>
    {U.toComponent(mbti).map((value, i) => {
      const inverted = i === 1 || i === 2;
      return (
        <g
          key={i}
          transform={`translate(${(i % 2) * 50} ${Math.floor(i / 2) * 50})`}
          className={inverted ? "quad quad-inverted" : "quad"}
          fill="currentColor"
        >
          <rect width={50} height={50} className="quad-ground" />
          {shapes[i][value]}
        </g>
      );
    })}
  </svg>
);

export default Glyph;
