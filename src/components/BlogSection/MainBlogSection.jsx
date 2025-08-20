import { Link } from "react-router-dom";
import { MdOutlineStar } from "react-icons/md";
import { IoMdArrowForward } from "react-icons/io";
import BlogGrid from "./BlogGrid";
import blogs from "./allBlogPosts";

const MainBlogSection = () => {
  return (
    <>
      <div className="px-4 sm:px-8 lg:px-20 py-12 space-y-8 sm:space-y-12">
        {/* 🔹 Breadcrumb */}
        <div className="text-lg text-black font-semibold flex items-center gap-2 flex-wrap">
          <Link to="/" className="hover:underline">Home</Link>
          <IoMdArrowForward className="text-black" />
          <span className="text-black font-normal">Blog</span>
        </div>

        {/* 🔹 Title & Button Section */}
        <div className="flex justify-between items-start flex-wrap gap-4">
          {/* Left: Title */}
          <div className="w-full sm:w-auto">
            <MdOutlineStar className="text-[#ff0000] text-3xl mb-1" />
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-black -mt-2 leading-tight">
              Blogs
            </h1>
            <h1 className="text-sm sm:text-base font-normal text-gray-600 mt-2">
              See our latest news and Insights
            </h1>
          </div>

          {/* Right: Button */}
          <div className="w-full sm:w-auto flex justify-start sm:justify-end mt-4 sm:mt-0">
            <button className="bg-[#ff0000] hover:bg-blue-500 text-white font-semibold py-2 sm:py-3 px-4 sm:px-4 inline-block text-sm sm:text-base w-full sm:w-auto">
              All News & Insights ➜
            </button>
          </div>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="px-4 sm:px-8 lg:px-20 py-0">
        <BlogGrid posts={blogs} />
      </div>
    </>
  );
};

export default MainBlogSection;