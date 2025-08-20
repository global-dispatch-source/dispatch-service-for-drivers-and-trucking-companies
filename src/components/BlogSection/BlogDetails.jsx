// src/pages/ServiceDetailPage.jsx
import { useParams } from "react-router-dom";
import { MdOutlineStar } from "react-icons/md";
import BlogBreadcrumb from "./BlogBreadcrumb.jsx";
import blogs from "./allBlogPosts.js";
import Global_logo from "../../assets/Global_logo.png";

const BlogDetails = () => {
  const { slug } = useParams(); 
  const blog = blogs.find((s) => s.slug === slug);

  if (!blog) 
    return <p className="text-center text-[#e30613] text-xl mt-10">Blog not found.</p>;

  return (
    <>
      {/* Breadcrumb & Title */}
      <div className="px-4 py-6 max-w-full sm:max-w-3xl md:max-w-5xl lg:max-w-[1700px] mx-auto">
        <BlogBreadcrumb currentTitle={blog.title} />
        <div>
          <MdOutlineStar style={{ color: "red" }} className="text-3xl ml-0 sm:ml-10 mb-0" />
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-2">
            {blog.title}
          </h1>
        </div>
      </div>

      <div className="max-w-full sm:max-w-3xl md:max-w-5xl lg:max-w-[1700px] mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Side */}
        <div className="lg:col-span-4">
          {/* Category + Date */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="bg-[red] text-white px-3 py-1 text-sm font-normal w-max">
              {blog.category}
            </span>
            <span className="text-gray-500 text-xs">Updated {blog.date}</span>
          </div>

          {/* Logo + Meta */}
          <div className="flex items-center space-x-2 mb-4">
            <img src={Global_logo} alt="Logo" className="w-12 h-12 sm:w-16 sm:h-16 object-contain" />
            <div>
              <h2 className="text-md font-semibold">Global Dispatch</h2>
              <p className="text-xs text-gray-500">{blog.date} • 5 min read</p>
            </div>
          </div>

          {/* Table of Contents */}
          <div className="w-full sm:max-w-[300px] mt-4 sticky top-20">
            <h3 className="text-2xl sm:text-3xl font-semibold mt-10 mb-4">Table of Contents</h3>
            <ul className="list-disc list-outside marker:text-[red] pl-4 sm:pl-6 space-y-2 sm:space-y-4 text-gray-500 text-sm sm:text-base">
              {blog.tableOfContents.map((item, idx) => (
                <li key={idx} className="hover:text-black cursor-pointer leading-tight">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Side */}
        <div className="lg:col-span-8 space-y-6 sm:space-y-8">
          {blog.paragraphs.map((para, idx) => (
            <p key={idx} className="text-black leading-relaxed text-sm sm:text-base">
              {para}
            </p>
          ))}

          {blog.image && (
            <img
              src={blog.image}
              alt="Blog visual"
              className="w-full h-[250px] sm:h-[400px] md:h-[500px] object-cover"
            />
          )}

          {/* Additional Sections */}
          {[1,2,3,4,5].map((num) => (
            blog[`title${num}`] && blog[`paragraphs${num}`] && (
              <div key={num}>
                <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mt-10 mb-4">
                  {blog[`title${num}`]}
                </h3>
                <div className="space-y-4 sm:space-y-6">
                  {blog[`paragraphs${num}`].map((para, idx) => (
                    <p key={idx} className="text-black leading-relaxed text-sm sm:text-base">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </>
  );
};

export default BlogDetails;