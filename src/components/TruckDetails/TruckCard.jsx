import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { MdArrowOutward } from "react-icons/md";

const TruckCard = ({ title, image, tag, slug, className = "", titleSize = "" }) => {
  const navigate = useNavigate();

  // ✅ Memoized navigation function
  const handleCardClick = useCallback(() => {
    if (slug) navigate(`/trucks/${slug}`);
  }, [slug, navigate]);

  const handleButtonClick = useCallback(
    (e) => {
      e.stopPropagation();
      if (slug) navigate(`/trucks/${slug}`);
    },
    [slug, navigate]
  );

  return (
    <div
      className={`relative group overflow-hidden shadow-md cursor-pointer w-full ${className}`}
      onClick={handleCardClick}
    >
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-48 sm:h-[430px] md:h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60 p-2 sm:p-4 flex flex-col justify-end">
        {tag && (
          <span className="bg-[#ff0000] text-white text-xs sm:text-sm px-2 sm:px-3 py-1 font-bold mb-2 inline-block w-fit">
            {tag}
          </span>
        )}

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
          {/* Title */}
          <h4 className={`text-white font-bold ${titleSize || "text-lg sm:text-xl"}`}>
            {title}
          </h4>

          {/* Learn More Button */}
          <button
            onClick={handleButtonClick}
            className="flex items-center gap-1 sm:gap-2 bg-[#ff0000] text-white px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm font-semibold hover:bg-blue-800 transition-colors"
          >
            Learn More
            <MdArrowOutward className="text-[16px] sm:text-lg" />
          </button>
        </div>
      </div>
    </div>
  );
};

// ✅ Wrap in React.memo
export default React.memo(TruckCard);