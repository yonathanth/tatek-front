"use client";
import React, { useState } from "react";

import Image from "next/image";
import logo from "../../public/images/logo (3).svg";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";


const Header: React.FC = () => {
  
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="bg-transparent p-2 md:p-0 text-white flex items-center justify-between px-8 md:px-20 mx-auto absolute top-0 left-0 right-0 z-10 font-jost">
      <div className="sm:w-auto w-auto h-14 sm:h-24 flex items-center justify-center">
        <Link href="/">
          <h1 className="text-2xl sm:text-3xl font-black uppercase italic tracking-tighter text-customBlue">
            TATEK GYM
          </h1>
        </Link>
      </div>

      {/* Mobile Menu Icon */}
      <div className="relative flex lg:hidden z-20">
        <button
          onClick={toggleMenu}
          className="focus:outline-none flex items-center justify-center w-10 h-10"
        >
          {menuOpen ? (
            // X icon when menu is open
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            // Hamburger icon when menu is closed
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav
        className={`lg:flex ${
          menuOpen ? "block" : "hidden"
        } absolute md:static bg-[#000000ce] md:bg-transparent w-full md:w-auto top-0 right-0 md:right-auto z-10`}
      >
        <ul className="pt-20 flex flex-col items-center md:flex-row text-base space-y-4 md:space-y-0 md:space-x-10 lg:space-x-14 p-6 md:p-0 ml-auto md:ml-0">
          <li className="cursor-pointer relative group">
            <Link href="/">{"Home"}</Link>
            <span className="absolute left-1/2 bottom-0 transform -translate-x-1/2 h-[2px] w-0 bg-customBlue transition-all duration-300 group-hover:w-8"></span>
          </li>
          <li className="cursor-pointer relative group">
            <Link href="/about">{"About Us"}</Link>
            <span className="absolute left-1/2 bottom-0 transform -translate-x-1/2 h-[2px] w-0 bg-customBlue transition-all duration-300 group-hover:w-8"></span>
          </li>
          <li className="cursor-pointer relative group">
            <Link href="/services">{"Services"}</Link>
            <span className="absolute left-1/2 bottom-0 transform -translate-x-1/2 h-[2px] w-0 bg-customBlue transition-all duration-300 group-hover:w-8"></span>
          </li>
          {/* <li className="cursor-pointer relative group">
            <Link href="/Shop">{"Shop"}</Link>
            <span className="absolute left-1/2 bottom-0 transform -translate-x-1/2 h-[2px] w-0 bg-customBlue transition-all duration-300 group-hover:w-8"></span>
          </li> */}
          <li className="cursor-pointer relative group">
            <Link href="/contact">{"Contact"}</Link>
            <span className="absolute left-1/2 bottom-0 transform -translate-x-1/2 h-[2px] w-0 bg-customBlue transition-all duration-300 group-hover:w-8"></span>
          </li>
          <li className="lg:hidden cursor-pointer relative group">
            {/* <LanguageSwitcher /> */}
          </li>
          {/* Sign-up Button in Mobile Menu */}
          <li className="mt-4 md:hidden">
            <Link href="/register">
              <button className="bg-customBlue text-black w-full py-2 px-4 rounded font-bold hover:bg-[#b8e600] transition-colors">
                {"SignUp"}
              </button>
            </Link>
          </li>
        </ul>
      </nav>

      {/* Sign-up Button for Desktop */}
      <div className="hidden lg:flex gap-4">
        <Link href="/register">
          <button className="bg-customBlue text-black py-2 px-6 rounded font-bold hover:bg-[#b8e600] transition-colors">
            {"SignUp"}
          </button>
        </Link>
      </div>
    </header>
  );
};

export default Header;
