import React from "react";
import componentImg from "../Assets/Component 2.png";
import wishListImg from "../Assets/Wishlist.svg";
import cartImg from "../Assets/Cart1 with buy.svg";
import { NavLink } from "react-router-dom";

const NavBar = () => {
  const links = ["Home", "Contact", "About", "Sign Up"];
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        {/* Top Banner */}
        <div className="w-full h-12 text-[14px] flex items-center justify-center bg-black text-white text-center font-normal ">
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
          <a
            href="#"
            className=" text-[14px] font-normal ml-2 font-bold underline hover:text-red-400 transition-colors duration-300"
          >
            Shop Now
          </a>
        </div>

        {/* Main Navbar */}
        <nav className="w-[1440px] mx-auto bg-white shadow">
          <div className="w-[1170px] mx-auto flex items-center justify-between py-4">
            {/* Left - Logo */}
            <h1 className="text-2xl font-bold text-black">Exclusive</h1>

            {/* Middle - Nav links */}
            <ul className="flex gap-8 text-[16px] font-medium">
              {links.map((item) => (
                <li key={item}>
                  <NavLink
                    to={`/${item == "Home" ? "" : item.toLowerCase()}`}
                    className={({ isActive }) =>
                      `relative ${
                        isActive
                          ? "text-black font-semibold after:content-[''] after:absolute after:left-0 after:-bottom-[2px] after:w-full after:h-[2px] after:bg-gray-700"
                          : "text-gray-600 hover:text-black after:content-[''] after:absolute after:left-0 after:-bottom-[2px] after:w-0 after:h-[2px] after:bg-gray-700 hover:after:w-full after:transition-all after:duration-300"
                      }`
                    }
                  >
                    {item}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Right - Search + Wishlist + Cart */}
            <div className="flex items-center gap-6">
              {/* Search box */}
              <div className="relative w-[200px]">
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  className="placeholder:text-xs border bg-gray-100 border-gray-300 rounded-[4px] pr-7 pl-3 py-1.5 text-xs w-full focus:outline-none focus:border-gray-700"
                />
                <img
                  src={componentImg}
                  alt="Search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 cursor-pointer"
                />
              </div>

              {/* Wishlist & Cart */}
              <img
                src={wishListImg}
                alt="Wishlist"
                className="w-5 h-5 cursor-pointer"
              />
              <img
                src={cartImg}
                alt="Cart"
                className="w-5 h-5 cursor-pointer"
              />
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default NavBar;
