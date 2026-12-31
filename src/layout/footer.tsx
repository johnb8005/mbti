import React from "react";
import { Sha } from "../gh-utils";

export default () => (
  <footer className="site-footer">
    <p>
      All character images are the property of{" "}
      <a href="https://16personalities.com">16personalities</a>
    </p>
    <p>
      Version <Sha />
    </p>
  </footer>
);
