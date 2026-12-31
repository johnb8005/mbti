export const links = {
  mbti: { name: "MBTI", link: "/mbti" },
  income: { name: "Income", link: "/income" },
  iq: { name: "IQ", link: "/iq" },
  zodiac: { name: "Zodiac", link: "/zodiac" },
};

// income and IQ are contested, they are only linked from the type pages
export const menus: { name: string; link: string }[] = [
  links.mbti,
  links.zodiac,
];

export default links;
