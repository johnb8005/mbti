import * as T from "./lib/type.js";
import * as U from "./lib/utils.js";
export const toImgPath = (mbtiId) => {
  const n = T.MBTI[mbtiId].toLowerCase() + "-" + T.Personality[mbtiId].toLowerCase();
  return `https://static.neris-assets.com/images/personality-types/avatars/${n}.svg`;
};
export const listPersonalities = Object.values(T.MBTI).filter((x) => typeof x !== "string").map((x) => x);
export const listRoles = Object.values(T.Role).filter((x) => typeof x !== "string").map((x) => x);
export const listCognitiveFunctions = Object.values(T.CognitiveFunction).filter((x) => typeof x !== "string").map((x) => x);
export const roleClass = (mbti) => `role-${U.getRole(U.toComponent(mbti))}`;
export const functionNames = {
  [T.CognitiveFunction.Ni]: "Introverted intuition",
  [T.CognitiveFunction.Ne]: "Extraverted intuition",
  [T.CognitiveFunction.Si]: "Introverted sensing",
  [T.CognitiveFunction.Se]: "Extraverted sensing",
  [T.CognitiveFunction.Ti]: "Introverted thinking",
  [T.CognitiveFunction.Te]: "Extraverted thinking",
  [T.CognitiveFunction.Fi]: "Introverted feeling",
  [T.CognitiveFunction.Fe]: "Extraverted feeling"
};
export const formatDollars = (n) => "$" + n.toLocaleString("en-US");
