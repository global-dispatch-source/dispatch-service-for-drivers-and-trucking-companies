import { Link } from "react-router-dom";
import { memo } from "react";
import bgVideo from "../../assets/videos/about-us-bg.mp4"; // Adjust the path as necessary

const AboutUs = () => {
  return (
    <section className="relative w-full text-white bg-black overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-30"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={bgVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Content Overlay */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 py-16 sm:py-20 text-center">
        <div className="space-y-6">
          {/* Title */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            About <span className="text-[#ff0000]">us</span>
          </h2>

          {/* Subtitle */}
          <p className="text-gray-300 text-sm sm:text-base">
            Our Impact in Numbers
          </p>

          {/* Paragraph 1 */}
          <p className="text-white text-base sm:text-lg leading-relaxed">
            <span className="text-[#ff0000] font-semibold">Global</span>{" "}
            <span className="text-blue-500 font-semibold">Dispatch</span> is
            dedicated to supporting truck drivers, owner-operators, and small
            fleets with professional dispatch services. Our team works as an
            extension of your business, so you can focus on the road.
          </p>

          {/* Paragraph 2 */}
          <p className="text-white text-base sm:text-lg leading-relaxed">
            What sets us apart is our personalized approach. We don’t believe in
            one-size-fits-all solutions. Instead, we tailor our services to fit
            your unique needs, truck type, and goals. Whether you’re just
            starting out or scaling your fleet,{" "}
            <span className="text-[#ff0000] font-semibold">Global</span>{" "}
            <span className="text-blue-500 font-semibold">Dispatch</span> is
            here to help you grow.
          </p>

          {/* Button */}
          <Link to="/about-us">
            <button className="mt-6 w-full sm:w-auto bg-[#ff0000] hover:bg-blue-600 text-white px-6 py-3 text-sm sm:text-base font-semibold shadow-md transition-transform duration-200 hover:scale-[1.02]">
              Learn more about us →
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

// ✅ Wrap with memo for optimization
export default memo(AboutUs);