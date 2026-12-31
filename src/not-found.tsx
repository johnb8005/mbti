import React from "react";
import { Link } from "react-router-dom";

export default () => (
  <div className="page">
    <h1>Page not found</h1>
    <p>There is nothing at this address.</p>
    <p>
      <Link className="button" to="/">
        See all sixteen types
      </Link>
    </p>
  </div>
);
