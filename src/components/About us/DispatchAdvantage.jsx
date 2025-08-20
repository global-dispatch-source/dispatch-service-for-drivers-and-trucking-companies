import { memo } from "react";
import {
  FaRoute,
  FaHandshake,
  FaBrain,
  FaChartLine,
  FaUserShield,
  FaTruck,
} from "react-icons/fa";

const advantages = [
  {
    icon: <FaRoute size={28} aria-hidden="true" />,
    title: "Efficient Route Planning with Advance DATs",
    description: "We optimize dispatching to boost your profit.",
  },
  {
    icon: <FaHandshake size={28} aria-hidden="true" />,
    title: "Dedicated Runs with Major Brokers",
    description: "Access high-volume freight from brokers in the industry.",
  },
  {
    icon: <FaBrain size={28} aria-hidden="true" />,
    title: "Automation & Exclusive AI-Driven Tools",
    description: "Faster dispatching. Less downtime. Smarter work.",
  },
  {
    icon: <FaChartLine size={28} aria-hidden="true" />,
    title: "Freight Rate Forecasting & Market Insights",
    description: "Stay ahead with real-time rate trends and predictive analytics.",
  },
  {
    icon: <FaUserShield size={28} aria-hidden="true" />,
    title: "End-to-End Personalized Support",
    description: "Get tailored help from setup to success with 24/7 assistance.",
  },
  {
    icon: <FaTruck size={28} aria-hidden="true" />,
    title: "Fleet Growth & Reliability",
    description: "Scale your business with consistent loads and trusted routes.",
  },
];

const DispatchAdvantage = () => {
  return (
    <section className="w-[90%] mx-auto px-4 py-12">
      <div className="grid md:grid-cols-6 gap-10 items-start">
        {/* Left side: grid of cards */}
        <div className="md:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 border-l-4 border-[#ff0000] p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-[#ff0000] mb-3">{item.icon}</div>
              <h3 className="font-semibold text-[15px] sm:text-base mb-2 text-gray-900">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-[13.5px] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Right side: Text */}
        <div className="md:col-span-2 mt-8 md:mt-0">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-snug">
            The Global <span className="text-[#ff0000]">Advantage</span>
          </h2>
          <p className="text-gray-500 mt-3 text-sm sm:text-base">
            Discover what sets us apart
          </p>
          <p className="mt-8 text-gray-700 text-sm sm:text-base leading-relaxed">
            <span className="font-bold text-[#ff0000]">Global Dispatch</span>{" "}
            goes beyond dispatching. From negotiating rates to handling
            paperwork, our team is dedicated to helping owner-operators and
            small fleets grow with confidence and ease.
          </p>
          <p className="mt-6 text-gray-700 text-sm sm:text-base leading-relaxed">
            <strong>Full Loads, Both Ways:</strong> Don’t waste miles driving
            empty! We arrange return freight to keep your truck loaded, ensuring
            higher profits and lower costs on every trip.
          </p>
        </div>
      </div>
    </section>
  );
};

export default memo(DispatchAdvantage);