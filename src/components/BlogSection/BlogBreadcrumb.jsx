import { Link } from "react-router-dom";
import { IoMdArrowForward } from "react-icons/io";

const BlogBreadcrumb = ({ currentTitle }) => {
  return (
    <nav className="text-lg font-semibold text-black mb-16" aria-label="Breadcrumb">
      <ol className="list-none p-0 flex flex-wrap items-center gap-x-2 gap-y-1">
        <li className="flex items-center">
          <Link to="/" className="hover:underline">Home</Link>
          <IoMdArrowForward className="mx-2 text-black" />
        </li>
        <li className="flex items-center">
          <Link to="/blog" className="hover:underline">Blogs</Link>
          <IoMdArrowForward className="mx-2 text-black" />
        </li>
        <li aria-current="page" className="text-gray-600 font-normal ">
          {currentTitle}
        </li>
      </ol>
    </nav>
  );
};

export default BlogBreadcrumb;