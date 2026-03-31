import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartArrowDown } from '@fortawesome/free-solid-svg-icons'

const Navbar = () => {
  return (
    <div className="flex justify-between navbar bg-base-100 shadow-sm max-w-7xl mx-auto">
      <div>
        <h1 className="font-bold text-3xl w-45 h-10 bg-linear-to-r from-[#4F39F6] to-[#9514FA] bg-clip-text text-transparent">
          DigiTools
        </h1>
      </div>
      <div>
        <ul className="flex gap-5 hover:cursor-pointer">
          <li className="hover:text-green-400">Products</li>
          <li className="hover:text-green-400">Features</li>
          <li className="hover:text-green-400">Pricing</li>
          <li className="hover:text-green-400">Testimonials</li>
          <li className="hover:text-green-400">FAQ</li>
        </ul>
      </div>
      <div className="flex items-center gap-4">
        <FontAwesomeIcon icon={faCartArrowDown} />
        <button className="hover:cursor-pointer hover:text-green-600">Login</button>
        <button className="py-2 px-4 text-white rounded-2xl bg-linear-to-r from-[#4F39F6] to-[#9514FA]">Get Started</button>
      </div>
    </div>
  );
};

export default Navbar;
