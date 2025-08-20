import { Link } from "react-router-dom";
import { useEffect, useState, memo } from "react";

const NavDropdown = ({ items }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div
      className={`absolute left-0 top-full mt-3 mb-4 w-full sm:w-[300px] bg-white border rounded-md shadow-lg z-50 py-2 transition-all duration-300 ease-out transform
        ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}
      `}
    >
      {items.map((subItem) => (
        <Link
          key={subItem.name}
          to={subItem.path}
          className="flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-2 text-sm sm:text-sm text-gray-800 font-semibold hover:bg-red-50 hover:text-red-600 transition-colors duration-200"
        >
          {/* little square bullet */}
          <span className="w-2 h-2 bg-red-600 rounded-sm"></span>
          {subItem.name}
        </Link>
      ))}
    </div>
  );
};

export default memo(NavDropdown);