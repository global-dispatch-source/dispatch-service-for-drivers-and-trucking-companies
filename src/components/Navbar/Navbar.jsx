// src/components/Navbar.jsx
import { useState, useCallback, memo } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import navItems from "./navItems";

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // ✅ Memoize handler so it doesn't change on every render
  const handleDropdownToggle = useCallback(
    (name) => {
      setDropdownOpen((prev) => (prev === name ? null : name));
    },
    [] // no dependencies, stable function
  );

  return (
    <nav className="bg-white z-50 relative">
      <div className="max-w-screen-xl mx-auto px-4 py-4 flex justify-between items-center">
        <DesktopNav
          navItems={navItems}
          dropdownOpen={dropdownOpen}
          handleDropdownToggle={handleDropdownToggle}
        />

        {/* Mobile menu toggle button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="text-gray-700 text-sm"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* MobileNav only mounts when open */}
      {mobileMenuOpen && (
        <MobileNav
          navItems={navItems}
          dropdownOpen={dropdownOpen}
          handleDropdownToggle={handleDropdownToggle}
        />
      )}
    </nav>
  );
};

// ✅ Wrap with React.memo to avoid parent re-renders bubbling down unnecessarily
export default memo(Navbar);