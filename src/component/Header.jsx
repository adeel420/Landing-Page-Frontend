import React, { useState } from "react";
import { FaPhoneAlt, FaSearch, FaBars, FaTimes } from "react-icons/fa";
import { MdFacebook, MdLock } from "react-icons/md";
import { TiSocialTwitter } from "react-icons/ti";
import { AiFillInstagram } from "react-icons/ai";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import { FaRegEnvelope } from "react-icons/fa";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-black lg:bg-black/40 text-white">
      {/* TOP BAR */}
      <div className=" md:flex items-center justify-between px-12 py-2 text-sm">
        <div className="hidden md:block md:flex items-center gap-6">
          <span className="flex items-center gap-2">
            <FaPhoneAlt /> +92 321 410 6223
          </span>
          <span className="flex items-center gap-2">
            <FaRegEnvelope /> info@pakistantravelplaces.com
          </span>
        </div>

        <div className="block flex items-center justify-center md:justify-none gap-4">
          <MdFacebook />
          <TiSocialTwitter />
          <AiFillInstagram />
          <span className="flex items-center gap-2 font-semibold ml-4">
            <MdLock /> Login
          </span>
        </div>
      </div>

      {/* MAIN NAV */}
      <div className="flex items-center justify-between px-6 md:px-12 py-4">
        {/* LOGO */}
        <img src={assets.logo} alt="logo" className="w-[220px] md:w-[300px]" />

        {/* DESKTOP MENU */}
        <nav className="hidden lg:flex items-center gap-8 font-medium">
          <Link to="/">Home</Link>
          <Link to="/">Destinations</Link>
          <Link to="/">Packages</Link>
          <Link to="/">Honeymoon Tours</Link>
          <Link to="/">Blogs</Link>
          <Link to="/">About Us</Link>
          <Link to="/">Contact</Link>
          <FaSearch />
        </nav>

        {/* MOBILE MENU ICON */}
        <div className="flex items-center gap-3 ">
          <span className="flex block lg:hidden items-center gap-2 ml-auto">
            <MdLock /> Login
          </span>

          <Link to={"/"} className="lg:hidden ">
            <FaSearch />
          </Link>
          <button
            className="lg:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="lg:hidden bg-black/90 px-6 py-6 space-y-4">
          <Link to="/" className="block">
            Home
          </Link>
          <Link to="/" className="block">
            Destinations
          </Link>
          <Link to="/" className="block">
            Packages
          </Link>
          <Link to="/" className="block">
            Honeymoon Tours
          </Link>
          <Link to="/" className="block">
            Blogs
          </Link>
          <Link to="/" className="block">
            About Us
          </Link>
          <Link to="/" className="block">
            Contact
          </Link>

          <div className="flex items-center gap-4 pt-4 border-t border-white/20">
            <MdFacebook />
            <TiSocialTwitter />
            <AiFillInstagram />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
