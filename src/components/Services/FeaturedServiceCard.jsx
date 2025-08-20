import promo_Img from "../../assets/promo_Img.png";
import { MdArrowOutward } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const FeaturedServiceCard = ({ slug = "dispatching-services" }) => {
  const navigate = useNavigate();

  return (
    <div
      className="relative h-[430px] mb-2 w-full overflow-hidden shadow-lg cursor-pointer group"
      onClick={() => navigate(`/services/${slug}`)}
    >
      {/* Image */}
      <img
        src={promo_Img}
        alt="Dispatching"
        className="w-full h-[430px] object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Red Overlay on Hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#ff0000]/100 via-[#ff0000]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Badges */}
      <div className="absolute top-4 left-4 flex gap-2 z-10 flex-wrap">
        <span className="bg-[#ff0000] text-white text-xs px-3 py-2 font-bold">NEW</span>
        <span className="bg-[#ff0000] text-white text-xs px-3 py-2 font-bold">PROMOTION</span>
      </div>

      {/* Text & Button */}
      <div className="absolute inset-0 p-4 sm:p-6 flex flex-col justify-end gap-2 z-10">
        <h3 className="text-2xl sm:text-4xl font-bold text-white leading-snug">Dispatching –</h3>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between flex-wrap gap-2">
          <h3 className="text-2xl sm:text-4xl font-bold text-white leading-snug">Trucking Services</h3>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/services/${slug}`);
            }}
            className="bg-[#ff0000] text-white text-xs sm:text-sm px-3 sm:px-4 py-2 font-bold hover:bg-white hover:text-[#ff0000] transition"
          >
            From 8% of gross <MdArrowOutward size={18} className="inline ml-1 sm:ml-1.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedServiceCard;