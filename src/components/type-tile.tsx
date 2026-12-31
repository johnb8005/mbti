import React from "react";
import { Link } from "react-router-dom";
import * as T from "../lib/type";
import { roleClass } from "../utils";
import Glyph from "./glyph";

const TypeTile = ({
  mbti,
  isDimmed = false,
}: {
  mbti: T.MBTI;
  isDimmed?: boolean;
}) => (
  <Link
    to={`/${mbti}/detail`}
    className={`tile ${roleClass(mbti)} ${isDimmed ? "is-dimmed" : ""}`}
  >
    <Glyph mbti={mbti} />
    <span className="tile-text">
      <span className="tile-code">{T.MBTI[mbti]}</span>
      <span className="tile-name">{T.Personality[mbti]}</span>
    </span>
  </Link>
);

export default TypeTile;
