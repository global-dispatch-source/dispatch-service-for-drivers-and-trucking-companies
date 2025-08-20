// src/components/PartnershipSlider.jsx
import { memo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

import TQLImg from "../../assets/tql.png";
import RXImg from "../../assets/rxo.png";
import LANDSTARImg from "../../assets/landstar.png";
import CHRImg from "../../assets/robinson.png";
import COYOTEImg from "../../assets/coyote.png";

const brokers = [
  { src: TQLImg, alt: "TQL" },
  { src: RXImg, alt: "RXO" },
  { src: CHRImg, alt: "C.H.Robinson", scale: "scale-150" },
  { src: LANDSTARImg, alt: "Landstar" },
  { src: COYOTEImg, alt: "Coyote" },
  // duplicates
  { src: TQLImg, alt: "TQL duplicate" },
  { src: RXImg, alt: "RXO duplicate" },
  { src: CHRImg, alt: "C.H.Robinson duplicate", scale: "scale-150" },
  { src: LANDSTARImg, alt: "Landstar duplicate" },
  { src: COYOTEImg, alt: "Coyote duplicate" },
];

// Memoized card
const BrokerLogo = memo(({ src, alt, scale }) => (
  <div className="flex items-center justify-center">
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`w-24 h-14 object-contain ${scale || ""} responsive-scale`}
    />
  </div>
));

const PartnershipSlider = () => {
  return (
    <section className="bg-black/100 py-6">
      <Swiper
        modules={[Autoplay]}
        loop
        autoplay={{ delay: 0, disableOnInteraction: false }}
        speed={4000}
        breakpoints={{
          320: { slidesPerView: 2, spaceBetween: 8 },
          640: { slidesPerView: 4, spaceBetween: 10 },
          1024: { slidesPerView: 6, spaceBetween: 12 },
          1280: { slidesPerView: 8, spaceBetween: 12 },
        }}
        className="w-full px-4"
      >
        {brokers.map((broker, i) => (
          <SwiperSlide key={`${broker.alt}-${i}`}>
            <BrokerLogo {...broker} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Additional CSS for mobile scaling */}
      <style>
        {`
          @media (max-width: 640px) {
            .responsive-scale.scale-150 {
              scale: 1.2; /* slightly smaller on mobile */
            }
          }
        `}
      </style>
    </section>
  );
};

export default memo(PartnershipSlider);