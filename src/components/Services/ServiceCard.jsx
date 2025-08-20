import { PiArrowSquareRightLight, PiArrowSquareUpRightLight } from "react-icons/pi";
import { useNavigate } from "react-router-dom";

const ServiceCard = ({ title, image, tag, slug, className = "", titleSize = "" }) => {
  const navigate = useNavigate();

  return (
    <div
      className={`relative group overflow-hidden shadow-md cursor-pointer w-full ${className}`}
      onClick={() => slug && navigate(`/services/${slug}`)}
    >
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-[250px] sm:h-[300px] md:h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/60"></div>

      {/* 🔹 Red Hover Overlay (Image only) */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#ff0000]/90 via-[#ff0000]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Content (always visible) */}
      <div className="absolute inset-0 p-4 flex flex-col justify-end">
        {tag && (
          <span className="bg-[#ff0000] text-white text-xs px-2 py-1 font-bold mb-2 inline-block w-fit">
            {tag}
          </span>
        )}

        <div className="flex items-center justify-between">
          <h4 className={`text-white font-bold mr-2 ${titleSize || "text-lg"}`}>
            {title}
          </h4>

          <div className="relative w-8 h-8">
            <div className="w-full h-full flex items-center justify-center">
              <PiArrowSquareUpRightLight className="text-[#ff0000] text-5xl sm:text-6xl md:text-7xl" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <PiArrowSquareRightLight className="text-[#ff0000] text-5xl sm:text-6xl md:text-7xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default ServiceCard;