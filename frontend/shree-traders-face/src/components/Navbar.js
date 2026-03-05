import React from "react";
import "../styles/layout.css";

function Navbar({ user }) {

  return (

    <div className="navbar">

      <div className="page-title">
        Business Dashboard
      </div>

      <div className="user-box">
        👤 {user?.username}
      </div>

    </div>

  );

}

export default Navbar;