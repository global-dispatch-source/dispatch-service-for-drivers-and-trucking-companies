import { useEffect, useState, useCallback, memo } from "react";
import Navbar from "../Navbar/Navbar";
import logo_name from "../../assets/logo_name.png";
import Logo from "./logo";
import { FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    if (window.scrollY > lastScrollY && window.scrollY > 80) {
      setShowHeader(false);
    } else {
      setShowHeader(true);
    }
    setLastScrollY(window.scrollY);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <div
      className={`w-full shadow-lg bg-white sticky top-0 z-50 transition-transform duration-300 ${
        showHeader ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <header className="w-[90%] mx-auto py-3 flex flex-col md:flex-row md:items-center md:justify-between">
        {/* Logo + Title */}
        <div className="flex items-center justify-between md:justify-start gap-2">
          <div className="flex items-center gap-2">
            <Logo />
            <p className="leading-tight">
              <img
                src={logo_name}
                alt="LogoName"
                className="w-[70px] sm:w-[90px] h-auto"
              />
            </p>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-2xl text-black ml-auto"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Navbar */}
        <div
          className={`w-full md:w-auto mt-2 md:mt-0 transition-all duration-300 md:flex ${
            mobileMenuOpen ? "block" : "hidden"
          }`}
        >
          <Navbar mobile />
        </div>

        {/* Contact Button */}
        <div className="mt-2 md:mt-0">
          <button className="bg-[#e30613] text-white px-3 py-2 font-semibold hover:bg-red-700 w-full md:w-auto">
            +1 (912) 802-3416
          </button>
        </div>
      </header>
    </div>
  );
};

export default memo(Header);