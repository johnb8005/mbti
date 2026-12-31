import React from "react";

const ghUrl = "https://github.com/johnb8005/mbti";
const sha = import.meta.env.SNOWPACK_PUBLIC_GIT_SHA || "arandomsha";
const ghUrlSha = `${ghUrl}/commit/${sha}`;

export const SourceCodeLink = () => {
  return (
    <a href={ghUrl}>Source code</a>
  );
};

export const Sha = () => <a href={ghUrlSha}>{sha.slice(0, 7)}</a>;
