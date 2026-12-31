import React from "react";
import { useParams } from "react-router-dom";
import * as T from "../lib/type";

import NotFound from "../not-found";
import Content from "./content";

const isMbti = (mbti: number): mbti is T.MBTI => {
  if (!Number.isInteger(mbti)) {
    return false;
  }

  if (mbti < 0 || mbti > 15) {
    return false;
  }

  return true;
};

export default () => {
  const { mbti } = useParams<{ mbti?: string }>();

  const nMbti = Number(mbti);

  if (!isMbti(nMbti)) {
    return <NotFound />;
  }

  return <Content key={nMbti} mbtiId={nMbti} />;
};
