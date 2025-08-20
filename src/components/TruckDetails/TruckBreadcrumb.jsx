import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { IoMdArrowForward } from "react-icons/io";

const TruckBreadcrumb = ({ currentTitle }) => {
  // ✅ Memoize breadcrumb structure (recomputes only when currentTitle changes)
  const breadcrumbItems = useMemo(() => (
    <ol className="list-none p-0 inline-flex items-center space-x-2">
      <li className="flex items-center">
        <Link to="/" className="hover:underline">Home</Link>
        <IoMdArrowForward className="mx-2 text-black" />
      </li>
      <li className="flex items-center">
        <Link to="/trucks" className="hover:underline">Trucks</Link>
        <IoMdArrowForward className="mx-2 text-black" />
      </li>
      <li aria-current="page" className="text-gray-600 font-normal">
        {currentTitle}
      </li>
    </ol>
  ), [currentTitle]);

  return (
    <nav className="text-lg font-semibold text-black mb-16" aria-label="Breadcrumb">
      {breadcrumbItems}
    </nav>
  );
};

// ✅ Memoize the component itself
export default React.memo(TruckBreadcrumb);