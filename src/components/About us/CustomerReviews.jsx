import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import semi_logo from "../../assets/logo.png";
import google_icon from "../../assets/google_icon.png";
import google_logo from "../../assets/google_logo.jpg";
import reviewer1 from "../../assets/reviewer1.png";
import reviewer2 from "../../assets/reviewer2.png";
import reviewer3 from "../../assets/reviewer3.png";
import reviewer4 from "../../assets/reviewer4.png";
import reviewer5 from "../../assets/reviewer5.png";
import reviewer6 from "../../assets/reviewer6.png";
import reviewer7 from "../../assets/reviewer7.png";

// Reviews data
const reviews = [
  { id: 1, name: "Eddie Cole", date: "7 months ago", text: "", stars: 5, avatar: reviewer1 },
  { id: 2, name: "Harjot Kaur", date: "7 months ago", text: "This dispatch company is by far the best I've been associated with in my 50 years of being an independent owner operator. Respect is the number one thing I've noticed between dispatch and truckers! My dispatcher Jake Sanchez has been very professional even though he is young he gets the job done and with my utmost respect! He knows my likes and dislikes which makes booking loads go very efficiently! I'm proud to be associated with this company and would highly recommend this to others looking for a great dispatch company!", stars: 5, avatar: reviewer2 },
  { id: 3, name: "C T", date: "9 months ago", text: "Great service! They always find the best loads.", stars: 5, avatar: reviewer3 },
  { id: 4, name: "Marta D.", date: "5 months ago", text: "Global Dispatch is hands down 5 stars!! Have only been working with Colin for 2 days and never dreamed my owner would find someone like him to be my dispatcher. I cannot say enough good about this company! It is not just about the loads, he cares about me and my owner goals! Do not hesitate to give him a shot!", stars: 5, avatar: reviewer4 },
  { id: 5, name: "James L.", date: "6 months ago", text: "I would have to say my dispatcher Andrew does a fine job from finding loads with getting the best rate possible and submitting bols for payment. He listens to what is needed and goes after it. Also reminds me of actions needed on my part. Very pleased with teamwork and not just another truck.", stars: 4, avatar: reviewer5 },
  { id: 6, name: "Anaya K.", date: "4 months ago", text: "Worked with 3 dispatchers before but Global is different. Thanks Max!", stars: 5, avatar: reviewer6 },
  { id: 7, name: "John D.", date: "2 months ago", text: "Colin Faber is Toni Kukoc & I am Scottie Pipen. Together he is the very best team mate when it comes to dispatching loads. He knows the journey that I have been through this year along. He has always had my back when he is away from the office. Best customer service I ever had in my 30 years of trucking. DOUBLE SOLID!!!", stars: 5, avatar: reviewer7 },
];

// Reusable star renderer
const renderStars = (count) =>
  Array(count)
    .fill("★")
    .map((_, i) => (
      <span key={i} className="text-[#f7b519] text-[18px] sm:text-[20px]">
        ★
      </span>
    ));

// Review Card Component
const ReviewCard = ({ review }) => {
  return (
    <div className="bg-gray-50 w-[250px] sm:w-[270px] shadow-md p-3 border border-gray-50 h-[220px] flex flex-col rounded-lg">
      {/* Top Row: Avatar, Name, Date */}
      <div className="flex items-center gap-3 mb-1">
        <img
          src={review.avatar}
          alt={review.name}
          className="w-10 h-10 rounded object-cover"
        />
        <div>
          <p className="text-sm font-medium text-blue-700">{review.name}</p>
          <p className="text-xs text-gray-500">{review.date}</p>
        </div>
        <img src={google_icon} alt="Google icon" className="ml-auto w-5 h-5" />
      </div>

      {/* Stars */}
      <div className="mb-1">{renderStars(review.stars)}</div>

      {/* Review Text */}
      <div className="mt-1 overflow-y-auto text-sm text-black max-h-[120px] pr-1 thin-scrollbar">
        {review.text}
      </div>
    </div>
  );
};

// Main Component
const CustomerReviews = () => {
  return (
    <div className="py-10 bg-white">
      <div className="w-[95%] sm:w-[90%] mx-auto px-2">
        {/* Heading */}
        <h2 className="text-3xl sm:text-5xl font-bold leading-tight text-black text-center sm:text-left">
          <span className="block">Trusted by</span>
          <span className="block text-[#ff0000]">our customers</span>
        </h2>

        <div className="flex flex-col lg:flex-row gap-8 sm:gap-10 items-center lg:items-start mt-8">
          {/* Left Section */}
          <div className="w-full lg:w-[30%] flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="flex items-center gap-3 mt-4 sm:mt-6">
              <img
                src={semi_logo}
                alt="Global Dispatch"
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
              />
              <div>
                <h4 className="text-sm font-semibold">Global Dispatch</h4>
                <div className="flex items-center gap-1 justify-center lg:justify-start">
                  <span className="text-lg font-semibold text-[#f7b519]">4.6</span>
                  {renderStars(5)}
                </div>
                <p className="text-sm text-gray-600">Based on 23 reviews</p>
                <p className="text-sm text-gray-600 flex items-center justify-center lg:justify-start">
                  powered by{" "}
                  <img src={google_logo} alt="Google" className="w-14 h-5 ml-1" />
                </p>
              </div>
            </div>

            <button className="mt-4 px-4 py-2 text-sm bg-blue-600 text-white rounded-full shadow-md flex items-center">
              review us on{" "}
              <img src={google_icon} alt="Google" className="w-4 h-4 ml-1" />
            </button>
          </div>

          {/* Right Section - Slider */}
          <div className="relative w-full lg:w-[70%] mt-6 lg:mt-0">
            <Swiper
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 1.2 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              spaceBetween={15}
              navigation={{
                nextEl: ".custom-next",
                prevEl: ".custom-prev",
              }}
              pagination={{ clickable: true }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              modules={[Navigation, Pagination, Autoplay]}
              className="mySwiper"
            >
              {reviews.map((review) => (
                <SwiperSlide key={review.id}>
                  <ReviewCard review={review} />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom navigation buttons */}
            <div className="custom-prev absolute -left-6 sm:-left-10 top-1/2 transform -translate-y-1/2 z-50 w-8 h-8 sm:w-12 sm:h-12 text-gray-600 text-3xl sm:text-4xl font-normal flex items-center justify-center hover:bg-blue-700 hover:text-white rounded-full cursor-pointer">
              ‹
            </div>
            <div className="custom-next absolute -right-6 sm:-right-10 top-1/2 transform -translate-y-1/2 z-50 w-8 h-8 sm:w-12 sm:h-12 text-gray-600 text-3xl sm:text-4xl font-normal flex items-center justify-center hover:bg-blue-700 hover:text-white rounded-full cursor-pointer">
              ›
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerReviews;