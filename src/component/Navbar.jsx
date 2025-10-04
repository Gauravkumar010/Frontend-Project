import React from 'react'
import logo from "../assets/Logo.png"

function Navbar() {
  return (
     <nav className="flex items-center justify-between  px-10 py-4 fixed w-19/20 left-8 top-0 bg-white shadow-md z-50 ">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img 
          src={logo}
          alt="Company Logo" 
          className="h-10 w-35"
        />  
      </div>

      {/* Menu Links */}
      <ul className="flex space-x-8 text-gray-700 font-medium">
        <li className="hover:text-red-500 cursor-pointer">Home</li>
        <li className="hover:text-red-500 cursor-pointer">About Us</li>
        <li className="hover:text-red-500 cursor-pointer">Our Services</li>
        <li className="hover:text-red-500 cursor-pointer">Pricing</li>
        <li className="hover:text-red-500 cursor-pointer">FAQ</li>
      </ul>

      {/* Get A Quote Button */}
      <button className="bg-red-500 text-white px-5 py-2 rounded-full shadow-md hover:bg-red-600">
        Get A Quote
      </button>
    </nav>
  )
}

export default Navbar