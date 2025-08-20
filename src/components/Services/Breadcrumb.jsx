import { Link } from "react-router-dom";
import { IoMdArrowForward } from "react-icons/io";

const Breadcrumb = ({ currentTitle }) => {
  return (
    <nav
      className="text-base sm:text-lg font-semibold text-black mb-8 sm:mb-16"
      aria-label="Breadcrumb"
    >
      <ol className="list-none p-0 inline-flex flex-wrap items-center space-x-2 sm:space-x-2.5">
        <li className="flex items-center">
          <Link to="/" className="hover:underline">Home</Link>
          <IoMdArrowForward className="mx-1 sm:mx-2 text-black" />
        </li>
        <li className="flex items-center">
          <Link to="/services" className="hover:underline">Services</Link>
          <IoMdArrowForward className="mx-1 sm:mx-2 text-black" />
        </li>
        <li aria-current="page" className="text-gray-600 font-normal">
          {currentTitle}
        </li>
      </ol>
    </nav>
  );
};

export default Breadcrumb;