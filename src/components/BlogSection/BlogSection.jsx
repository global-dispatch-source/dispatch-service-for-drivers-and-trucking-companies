import { Link } from "react-router-dom";
import blogImg1 from "../../assets/blog1.png";
import blogImg2 from "../../assets/blog2.png";
import blogImg6 from "../../assets/blog6.png";
import blogImg7 from "../../assets/blog7.png";
import BlogGrid from "./BlogGrid";

const blogPosts = [
  { date: "July 31, 2025", slug: "how-truck-dispatch-services-help-owner-operators-succeed", title: "How Truck Dispatch Services Help Owner-Operators Succeed", category: "News", image: blogImg1 },
  { date: "July 24, 2025", slug: "in-house-vs-outsourced-dispatch-whats-best-for-you", title: "In-House vs. Outsourced Dispatch: What’s Best for You?", category: "News", image: blogImg2 },
  { date: "February 3, 2025", slug: "scaling-from-owner-operator-to-fleet-owner-what-to-know", title: "Scaling from Owner-Operator to Fleet Owner: What to Know", category: "News", image: blogImg6, },
  { date: "January 30, 2025", slug: "fake-loads-and-freight-fraud-how-truck-drivers-can-stay-safe", title: "Fake Loads and Freight Fraud: How Truck Drivers Can Stay Safe", category: "Trucking", image: blogImg7, },
];

export default function BlogSection() {
  return (
    <section className="w-full bg-white py-16 px-4 sm:px-12 md:px-20 lg:px-30 xl:px-46">
      <div className="max-w-8xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl sm:text-5xl font-bold">
              Our <span className="text-[#ff0000]">blogs</span>
            </h2>
            <p className="text-gray-500 mt-2 text-sm sm:text-base">See our latest news & Insights</p>
          </div>
          <Link
            to="/blog"
            className="bg-[#ff0000] hover:bg-blue-500 text-white font-semibold py-2 px-3 sm:py-3 sm:px-4 inline-block whitespace-nowrap"
          >
            All News & Insights ➜
          </Link>
        </div>

        {/* Blog Grid */}
        <BlogGrid posts={blogPosts.slice(0, 4)} />
      </div>
    </section>
  );
}