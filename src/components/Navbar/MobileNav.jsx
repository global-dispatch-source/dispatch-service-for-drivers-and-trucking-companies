// src/components/MobileNav.jsx
import { Link } from "react-router-dom";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { memo, useMemo } from "react";

const MobileNav = ({ navItems, dropdownOpen, handleDropdownToggle }) => {
  // ✅ Memoize the mapped nav items
  const renderedNavItems = useMemo(
    () =>
      navItems.map((item) =>
        item.dropdown ? (
          <div key={item.name} className="mb-2">
            <button
              onClick={() => handleDropdownToggle(item.name)}
              className="flex justify-between items-center w-full text-gray-800 font-semibold py-2"
            >
              {item.name}
              {dropdownOpen === item.name ? <FaChevronUp /> : <FaChevronDown />}
            </button>

            {dropdownOpen === item.name && (
              <div className="pl-4">
                {item.dropdown.map((subItem) => (
                  <Link
                    key={subItem.name}
                    to={subItem.path}
                    className="flex items-center gap-2 py-1 text-sm text-gray-700 hover:text-red-600"
                  >
                    <span className="w-2 h-2 bg-red-600 rounded-sm ml-1"></span>
                    {subItem.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ) : (
          <Link
            key={item.name}
            to={item.path}
            className="block text-gray-800 text-sm font-semibold py-2"
          >
            {item.name}
          </Link>
        )
      ),
    [navItems, dropdownOpen, handleDropdownToggle] // ✅ dependencies
  );

  return <div className="sm:hidden px-4 pb-4">{renderedNavItems}</div>;
};

// ✅ Wrap in memo
export default memo(MobileNav);