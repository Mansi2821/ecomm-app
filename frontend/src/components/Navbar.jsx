import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar({ isLoggedIn, handleLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">ShopEasy</Link>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          <Link to="/items" className="hover:text-yellow-300">Items</Link>
          <Link to="/cart" className="hover:text-yellow-300">Cart</Link>
          {!isLoggedIn ? (
            <>
              <Link to="/login" className="hover:text-yellow-300">Login</Link>
              <Link to="/signup" className="hover:text-yellow-300">Signup</Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          )}
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-blue-500 flex flex-col space-y-2 px-4 py-3">
          <Link to="/items" className="hover:text-yellow-300">Items</Link>
          <Link to="/cart" className="hover:text-yellow-300">Cart</Link>
          {!isLoggedIn ? (
            <>
              <Link to="/login" className="hover:text-yellow-300">Login</Link>
              <Link to="/signup" className="hover:text-yellow-300">Signup</Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
