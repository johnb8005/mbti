import * as T from "./lib/type";
import * as U from "./lib/utils";

export const toImgPath = (mbtiId: T.MBTI) => {
  const n =
    T.MBTI[mbtiId].toLowerCase() + "-" + T.Personality[mbtiId].toLowerCase();
  return `https://static.neris-assets.com/images/personality-types/avatars/${n}.svg`;
};

export const listPersonalities: T.MBTI[] = Object.values(T.MBTI)
  .filter((x) => typeof x !== "string")
  .map((x) => x as T.MBTI);

export const listRoles: T.Role[] = Object.values(T.Role)
  .filter((x) => typeof x !== "string")
  .map((x) => x as T.Role);

export const listCognitiveFunctions: T.CognitiveFunction[] = Object.values(
  T.CognitiveFunction
)
  .filter((x) => typeof x !== "string")
  .map((x) => x as T.CognitiveFunction);

export const roleClass = (mbti: T.MBTI): string =>
  `role-${U.getRole(U.toComponent(mbti))}`;

export const functionNames: { [k in T.CognitiveFunction]: string } = {
  [T.CognitiveFunction.Ni]: "Introverted intuition",
  [T.CognitiveFunction.Ne]: "Extraverted intuition",
  [T.CognitiveFunction.Si]: "Introverted sensing",
  [T.CognitiveFunction.Se]: "Extraverted sensing",
  [T.CognitiveFunction.Ti]: "Introverted thinking",
  [T.CognitiveFunction.Te]: "Extraverted thinking",
  [T.CognitiveFunction.Fi]: "Introverted feeling",
  [T.CognitiveFunction.Fe]: "Extraverted feeling",
};

export const formatDollars = (n: number): string =>
  "$" + n.toLocaleString("en-US");
