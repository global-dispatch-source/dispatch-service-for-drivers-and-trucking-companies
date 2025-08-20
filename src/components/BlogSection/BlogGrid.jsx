import { Link } from "react-router-dom";
import { memo, useMemo } from "react";

const BlogGrid = ({ posts }) => {
  // ✅ Memoize the mapped JSX
  const renderedPosts = useMemo(() => {
    return posts.map((post, index) => (
      <Link
        to={`/blog/${post.slug}`}
        key={index}
        className="border overflow-hidden block hover:shadow-lg transition"
      >
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-48 sm:h-50 md:h-auto object-cover"
        />
        <div className="p-3 sm:p-4">
          <div className="text-md flex justify-between mb-1 flex-wrap sm:flex-nowrap">
            <span className="text-gray-500 text-sm sm:text-base">
              <span className="text-[#ff0000] font-bold text-lg sm:text-1xl">•</span>{" "}
              {post.date}
            </span>
            <span className="text-blue-600 font-semibold text-sm sm:text-base mt-1 sm:mt-0">
              {post.category}
            </span>
          </div>
          <h3 className="font-semibold text-base sm:text-md mt-2 sm:mt-3 mb-4 sm:mb-6 leading-tight">
            {post.title}
          </h3>
          <span className="text-[#ff0000] text-base sm:text-lg font-semibold flex items-center gap-2">
            <span className="underline underline-offset-4 hover:no-underline font-semibold text-sm sm:text-base">
              Read Article
            </span>
            <span className="font-normal text-sm sm:text-base">➜</span>
          </span>
        </div>
      </Link>
    ));
  }, [posts]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
      {renderedPosts}
    </div>
  );
};

// ✅ Prevent unnecessary re-renders
export default memo(BlogGrid);