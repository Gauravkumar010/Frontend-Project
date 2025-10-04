import React, { useState } from 'react'
import logo from "../assets/Logo.png"

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full top-0 left-0 bg-white shadow-md z-50 px-6 md:px-10 py-4 flex items-center justify-between">
      
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img src={logo} alt="Company Logo" className="h-10 w-auto" />
      </div>

      {/* Menu Links (Desktop) */}
      <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
        <li className="hover:text-red-500 cursor-pointer">Home</li>
        <li className="hover:text-red-500 cursor-pointer">About Us</li>
        <li className="hover:text-red-500 cursor-pointer">Our Services</li>
        <li className="hover:text-red-500 cursor-pointer">Pricing</li>
        <li className="hover:text-red-500 cursor-pointer">FAQ</li>
      </ul>

      {/* Get A Quote Button */}
      <div className="hidden md:block">
        <button className="bg-red-500 text-white px-5 py-2 rounded-full shadow-md hover:bg-red-600">
          Get A Quote
        </button>
      </div>

      {/* Hamburger Menu (Mobile) */}
      <div className="md:hidden flex items-center">
        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 focus:outline-none">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md md:hidden">
          <ul className="flex flex-col space-y-4 p-6 text-gray-700 font-medium">
            <li className="hover:text-red-500 cursor-pointer">Home</li>
            <li className="hover:text-red-500 cursor-pointer">About Us</li>
            <li className="hover:text-red-500 cursor-pointer">Our Services</li>
            <li className="hover:text-red-500 cursor-pointer">Pricing</li>
            <li className="hover:text-red-500 cursor-pointer">FAQ</li>
            <li>
              <button className="w-full bg-red-500 text-white px-5 py-2 rounded-full shadow-md hover:bg-red-600">
                Get A Quote
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
