import { useEffect, useState, useMemo, memo } from "react";
import { Link } from "react-router-dom";
import truckBg from "../../assets/truck-bg.jpg";
import truckImg from "../../assets/truckImg.png";
import { FaPhoneVolume } from "react-icons/fa6";


const HeroSection = () => {
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollOffset(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const translateY = useMemo(() => scrollOffset * 0.2, [scrollOffset]);

  return (
    <section
      className="relative h-screen bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: `url(${truckBg})`,
        backgroundAttachment: "fixed",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black opacity-60"></div>

      {/* Content */}
      <div
        className="relative z-10 px-4 sm:px-6 md:px-20 text-white max-w-4xl transition-transform duration-300 ease-out"
        style={{ transform: `translateY(-${translateY}px)` }}
      >
        <div className="bg-black/50 px-3 sm:px-4 py-2 mt-20 sm:mt-28 inline-block mb-3 sm:mb-6 rounded text-xs sm:text-sm">
          <span className="text-red-500 font-bold text-[10px] sm:text-sm">
            🚛 3 000 000+ LOADS BOOKED | 1 BILLION LBS DISPATCHED
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 md:mt-28 sm:mt-20 sm:mb-4 leading-tight">
          Automate your <span className="text-red-600">truck</span> business
        </h1>

        <p className="text-gray-300 text-sm sm:text-lg mb-4 sm:mb-6 md:mb-10 md:mt-6">
          Reliable truck dispatch services for owner-operators and fleets — maximize profits,
          minimize stress, drive success.
        </p>

        <Link
          to="/services"
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 sm:px-6 sm:py-3 font-semibold inline-block text-sm sm:text-base"
        >
          Explore now
        </Link>

        <div className="mt-6 sm:mt-6 flex items-center gap-2 sm:gap-3 text-sm sm:text-base">
          <div className="text-yellow-400 text-lg sm:text-xl">★★★★★</div>
          <div className="text-gray-300">
            Rated 4.6+ stars by 1000+ customers
          </div>
        </div>
      </div>

      {/* Truck Image */}
      <img
        src={truckImg}
        alt="Truck"
        className="absolute right-4 sm:right-10 bottom-16 sm:bottom-28 h-[50%] sm:h-[70%] object-contain z-10 hidden md:block transition-transform duration-300 ease-out"
        style={{ transform: `translateY(-${translateY}px)` }}
      />

     {/* Call Button (moved here) */}
<div className="absolute mt-16 left-14 sm:left-16 md:left-20 z-10">
  <button className="bg-blue-600 sm:p-4 rounded-full shadow-lg text-sm sm:text-base animate-bounce flex items-center justify-center">
    <FaPhoneVolume className="text-[red] text-1xl sm:text-2xl" />
  </button>
</div>


    </section>
  );
};

export default memo(HeroSection);