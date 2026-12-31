import React from "react";
import { useLocation } from "react-router-dom";

import Footer from "./footer";
import Header from "./header";

const Layout = ({ children }: { children: any }) => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="site">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
};
export default Layout;
