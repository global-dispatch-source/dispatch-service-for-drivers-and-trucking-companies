import { useRef, useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { MdArrowForward, MdArrowBack } from "react-icons/md";
import { memo } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import timelineData from "./timelineData";

function TimelineSlider() {
  const swiperRef = useRef(null);

  // Memoize slides
  const slides = useMemo(
    () =>
      timelineData.map((item, index) => (
        <SwiperSlide key={index}>
          <div className="pl-1 border-l-[2px] border-transparent relative">
            <div className="ml-2 mt-9">
              <h2 className="text-6xl md:text-6xl sm:text-4xl font-bold text-gray-900 mb-14">
                {item.year}
              </h2>
              <h3 className="text-[1.3rem] md:text-[1.3rem] sm:text-[1.1rem] font-bold text-blue-500 uppercase">
                {item.title}
              </h3>
              <p className="mt-3 text-black text-base leading-tight">
                <span className="text-[red] font-semibold">Global</span>{" "}
                <span className="text-blue-600 font-semibold">Dispatch</span>{" "}
                {item.description}
              </p>
            </div>
          </div>
        </SwiperSlide>
      )),
    []
  );

  return (
    <div className="relative w-full sm:w-[95%] md:w-[90%] lg:w-[85%] xl:w-[90%] max-w-[1900px] mx-auto py-12 px-4 sm:px-2 mb-4 mt-20">
      {/* Fixed red vertical border */}
      <div className="absolute top-0 left-0 h-[calc(60%+1rem)] sm:h-[calc(70%+1rem)] md:h-[calc(80%+1rem)] w-[2px] bg-[red]"></div>

      {/* Navigation buttons */}
      <div className="absolute top-0 left-10 flex gap-2 z-20 md:left-6 sm:left-2">
        <button
          className="bg-[red] text-white hover:bg-gray-300 p-2"
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <MdArrowBack size={34} className="sm:text-[22px]" />
        </button>
        <button
          className="bg-[red] text-white hover:bg-gray-300 p-2"
          onClick={() => swiperRef.current?.slideNext()}
        >
          <MdArrowForward size={34} className="sm:text-[22px]" />
        </button>
      </div>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={10}
        slidesPerView={3} // ✅ Desktop default remains unchanged
        breakpoints={{
          320: { slidesPerView: 1, spaceBetween: 8 }, // Mobile only
          640: { slidesPerView: 2, spaceBetween: 10 }, // Small tablets
          1024: { slidesPerView: 3, spaceBetween: 10 }, // Desktop breakpoint matches default
        }}
        pagination={{
          clickable: true,
          el: ".custom-pagination",
        }}
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
        }}
        className="pb-8"
      >
        {slides}
      </Swiper>

      {/* Custom pagination */}
      <div className="custom-pagination flex justify-center mt-4"></div>

      <style>{`
        .custom-pagination .swiper-pagination-bullet {
            width: 14px;
            height: 14px;
            background: #fca5a5;
            opacity: 0.9;
            border-radius: 0;
            transition: background 0.3s ease;
        }
        .custom-pagination .swiper-pagination-bullet-active {
            background: red;
            opacity: 1;
        }
      `}</style>
    </div>
  );
}

export default memo(TimelineSlider);