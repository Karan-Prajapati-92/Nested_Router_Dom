import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between px-8 py-4 bg-cyan-900 text-white">
      {/* Logo */}
      <h2 className="text-2xl font-bold">
        Karan
      </h2>

      {/* Navigation Links */}
      <div className="flex gap-8">
        <Link
          to="/"
          className="text-xl font-bold hover:text-yellow-300 transition"
        >
          Home
        </Link>

        <Link
          to="/about"
          className="text-xl font-bold hover:text-yellow-300 transition"
        >
          About
        </Link>

        <Link
          to="/product"
          className="text-xl font-bold hover:text-yellow-300 transition"
        >
          Product
        </Link>
      </div>
    </div>
  );
};

export default Navbar;