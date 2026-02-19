import React from "react";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <footer className="md:px-36 text-left w-full bg-gray-900">
      <div className="flex flex-col md:flex-row items-center px-8 md:px-0 
                      justify-center gap-12 md:gap-32 py-12 
                      border-b border-white/10">
        
        {/* Logo & Description */}
        <div className="flex flex-col md:items-start items-center w-full">
          <img
            onClick={() => navigate("/")}
            src={assets.logo}
            alt="Logo"
            className="w-28 bg-white lg:w-32 cursor-pointer 
                       hover:opacity-90 transition-opacity"
          />
          <p className="mt-6 text-center md:text-left text-sm 
                        text-gray-400 leading-relaxed max-w-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit, Ea
            voluptate harum eos placeat repudiand.
          </p>
        </div>

        {/* Company Links */}
        <div className="flex flex-col md:items-start items-center w-full">
          <h2 className="font-semibold mb-5 text-gray-100 tracking-wide">
            Company
          </h2>
          <ul className="flex md:flex-col w-full justify-between 
                         text-sm md:space-y-2 text-gray-400">
            {["Home", "About us", "Contact us", "Privacy Policy"].map(
              (item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="hover:text-blue-400 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="hidden md:flex flex-col items-start w-full">
          <h2 className="font-semibold mb-4 text-gray-100 tracking-wide">
            Subscribe to our newsletter
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>

          <div className="flex items-center gap-3 pt-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-gray-800 border border-white/10 text-gray-300 
                         outline-none w-64 h-9 rounded-md px-3 text-sm
                         placeholder-gray-500
                         focus:border-blue-500 focus:ring-1 
                         focus:ring-blue-500"
            />
            <button
              className="bg-blue-600 w-24 h-9 text-white rounded-md text-sm 
                         hover:bg-blue-700 transition-colors"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <p className="pt-5 text-center text-xs md:text-sm pb-6 text-gray-500">
        &copy; 2026 Edutech. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
