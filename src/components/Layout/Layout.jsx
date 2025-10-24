import React from "react";
import Header from "../Header/Header";
import { Outlet } from "react-router-dom";
Outlet;

const Layout = () => {
  return (
    <div>
      <div className="container">
        <Header />
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
