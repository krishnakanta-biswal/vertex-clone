import React, { useState } from "react";

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <div className="logo-wrapper">

        {/* LOGO */}
        <div className="vertex-logo">

          <svg
            width="34"
            height="38"
            viewBox="0 0 45 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M22.5 2L42 14V36L22.5 48L3 36V14L22.5 2Z"
              stroke="#1E4FFF"
              strokeWidth="3"
            />

            <circle
              cx="22.5"
              cy="25"
              r="9"
              stroke="#19D0C8"
              strokeWidth="3"
            />

            <path
              d="M20 25L22 27L27 21"
              stroke="#F0B11C"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

        </div>

        {/* TEXT */}
        <h1 className="vertex-text">
          Ver<span>Tex</span>
        </h1>

      </div>

      {/* DESKTOP MENU */}

      <div className="desktop-nav">

        <a href="#">Features</a>
        <a href="#">Truth Indices</a>
        <a href="#">For Publishers</a>
        <a href="#">Voice Mode</a>

        <button className="get-started-btn">
          GET STARTED
        </button>

      </div>

      {/* MOBILE MENU BUTTON */}

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* MOBILE MENU */}

      {menuOpen && (
        <div className="mobile-menu">

          <a href="#">Features</a>
          <a href="#">Truth Indices</a>
          <a href="#">For Publishers</a>
          <a href="#">Voice Mode</a>

          <button className="mobile-get-started-btn">
            GET STARTED
          </button>

        </div>
      )}

    </nav>
  );
};

export default Navbar;