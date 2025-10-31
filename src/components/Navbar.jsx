import React, { useState } from "react";
import { Link as ScrollLink } from "react-scroll";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { to: "hero", label: "Home" },
    { to: "about", label: "About" },
    { to: "skills", label: "Skills" },
    { to: "projects", label: "Projects" },
    { to: "education", label: "Education" },
    // { to: "certificates", label: "Certificates" },
    { to: "contact", label: "Contact" },
  ];

  return (
    <nav className="fixed w-full z-50 backdrop-blur-md bg-white/30 shadow-lg">
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center h-16">
        {/* Logo */}
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-teal-400 to-purple-600 bg-clip-text text-transparent cursor-pointer tracking-wide">
          MyPortfolio
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {menuItems.map((item) => (
            <ScrollLink
              key={item.to}
              to={item.to}
              smooth={true}
              duration={600}
              spy={true}
              offset={-70}
              className="relative cursor-pointer text-gray-800 font-medium hover:text-purple-600 transition"
            >
              <span className="group">
                {item.label}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-teal-400 to-purple-600 transition-all group-hover:w-full"></span>
              </span>
            </ScrollLink>
          ))}
        </div>

        {/* Hamburger for Mobile */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="focus:outline-none text-gray-700"
            aria-label="Toggle Menu"
          >
            {menuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-md shadow-lg absolute w-full top-16 left-0 py-4">
          {menuItems.map((item) => (
            <ScrollLink
              key={item.to}
              to={item.to}
              smooth={true}
              duration={600}
              offset={-70}
              className="block px-6 py-3 text-gray-800 font-medium hover:bg-gradient-to-r hover:from-teal-400 hover:to-purple-500 hover:text-white transition-all cursor-pointer"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </ScrollLink>
          ))}
        </div>
      )}
    </nav>
  );
}
