// src/components/DesktopNav.jsx
import { Link } from "react-router-dom";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { memo, useMemo } from "react";
import NavbarDropdown from "./NavbarDropdown";

const DesktopNav = ({ navItems, dropdownOpen, handleDropdownToggle }) => {
  // ✅ Memoize the mapped navigation list
  const renderedNavItems = useMemo(
    () =>
      navItems.map((item) =>
        item.dropdown ? (
          <div
            key={item.name}
            className="relative group"
            onMouseEnter={() => handleDropdownToggle(item.name)}
            onMouseLeave={() => handleDropdownToggle(null)}
          >
            <Link
              to={item.path || "#"}
              className="flex items-center gap-2 text-gray-800 hover:text-red-600 text-md font-semibold"
              onClick={(e) => {
                if (!item.path) e.preventDefault(); // Prevent navigation if no path
              }}
            >
              {item.name}
              {dropdownOpen === item.name ? (
                <FaChevronUp className="text-xs" />
              ) : (
                <FaChevronDown className="text-xs" />
              )}
            </Link>

            {dropdownOpen === item.name && (
              <NavbarDropdown items={item.dropdown} />
            )}
          </div>
        ) : (
          <Link
            key={item.name}
            to={item.path}
            className="text-gray-800 hover:text-red-600 text-md font-semibold"
          >
            {item.name}
          </Link>
        )
      ),
    [navItems, dropdownOpen, handleDropdownToggle] // ✅ Dependencies
  );

  return <div className="hidden md:flex space-x-6">{renderedNavItems}</div>;
};

// ✅ Memoized export
export default memo(DesktopNav);