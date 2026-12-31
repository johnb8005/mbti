import React from "react";
import { Shape } from "../components/glyph";
import * as T from "../lib/type";

/** One entry per letter position; undefined means "either". */
export type Selection = (number | undefined)[];

export const emptySelection: Selection = [
  undefined,
  undefined,
  undefined,
  undefined,
];

export const letterPairs: { letters: any; names: [string, string] }[] = [
  { letters: T.Attitude, names: ["Extraversion", "Introversion"] },
  { letters: T.Function1, names: ["Intuition", "Sensing"] },
  { letters: T.Function2, names: ["Feeling", "Thinking"] },
  { letters: T.LifeStyle, names: ["Judging", "Perceiving"] },
];

const Picker = ({
  selection,
  onChange,
}: {
  selection: Selection;
  onChange: (s: Selection) => void;
}) => {
  const toggle = (position: number, value: number) =>
    onChange(
      selection.map((v, i) =>
        i !== position ? v : v === value ? undefined : value
      )
    );

  return (
    <div className="picker">
      {letterPairs.map(({ letters, names }, position) => (
        <div
          key={position}
          className="pair"
          role="group"
          aria-label={names.join(" or ")}
        >
          {names.map((name, value) => (
            <button
              key={value}
              type="button"
              aria-pressed={selection[position] === value}
              onClick={() => toggle(position, value)}
            >
              <Shape position={position} value={value} />
              <span className="pair-letter">{letters[value]}</span>
              <span className="pair-name">{name}</span>
            </button>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Picker;
