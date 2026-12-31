import * as Z from "../lib/zodiac/main";
import * as T from "../lib/zodiac/type";

/** Every attribute of a sign, shared by the wheel and the table. */
export const facts: { label: string; get: (z: T.ZodiacSign) => string }[] = [
  { label: "Sun sign dates", get: Z.toDate },
  {
    label: "Ecliptic longitude",
    get: (z) => Z.formatDegrees(Z.toDegrees(z)),
  },
  { label: "House", get: (z) => String(Z.toHouse(z)) },
  {
    label: "Polarity",
    get: (z) => (Z.toPolarity(z) ? "Positive" : "Negative"),
  },
  { label: "Modality", get: (z) => T.Modality[Z.toModality(z)] },
  {
    label: "Triplicity",
    get: (z) => T.ZodiacElement[Z.zodiacSignToElement(z)],
  },
  { label: "Northern season", get: (z) => T.Season[Z.toSeason(z)] },
  {
    label: "Southern season",
    get: (z) => T.Season[(Z.toSeason(z) + 2) % 4],
  },
  { label: "Opposite", get: (z) => T.ZodiacSign[Z.toOpposite(z)] },
  {
    label: "Twins",
    get: (z) =>
      Z.toTwins(z)
        .map((t) => T.ZodiacSign[t])
        .join(", "),
  },
  { label: "Planet", get: (z) => T.Planet[Z.zodiacToPlanet(z)] },
];

export const elementClass = (z: T.ZodiacSign): string =>
  `element-${Z.zodiacSignToElement(z)}`;
