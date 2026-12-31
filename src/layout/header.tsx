import React from "react";
import { Link, NavLink } from "react-router-dom";
import { links, menus } from "../link";

export default () => (
  <header className="site-header">
    <Link to="/" className="wordmark">
      MBTI
    </Link>
    <nav>
      {menus.map((menu) => (
        <NavLink
          key={menu.link}
          to={menu.link}
          isActive={(match, location) =>
            !!match ||
            (menu.link === links.mbti.link &&
              (location.pathname === "/" ||
                location.pathname.endsWith("/detail")))
          }
        >
          {menu.link === links.mbti.link ? "Types" : menu.name}
        </NavLink>
      ))}
    </nav>
  </header>
);
