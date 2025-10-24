import React from "react";
import "./Header.css";
import Nav from "./Nav/Nav";

const Header = () => {
  return (
    <div>
      <header>
        <div className="container">
          Header
          <Nav />
        </div>
      </header>
    </div>
  );
};

export default Header;
