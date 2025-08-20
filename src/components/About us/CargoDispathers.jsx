// components/ServicesSection.jsx
import { memo } from "react";
import {FaPhoneAlt, FaCogs, FaUserTie, FaMapMarkedAlt, FaCheckCircle} from "react-icons/fa";
const services = [
  { title: "End-To-End Service", description: "From freight sourcing and rate negotiation to invoicing and reporting—we’ve got your back", icon: <FaCogs className="text-white text-lg" />  },
  { title: "Dedicated Dispatcher", description: "Your personal dispatcher is available 24/7 to handle problems, paperwork, or route changes.", icon: <FaUserTie className="text-white text-lg" />},
  { title: "You’re In Control", description: "No forced dispatch. You choose the clients, loads, and schedule. We handle the rest.", icon: <FaCheckCircle className="text-white text-lg" />},
  { title: "Nationwide Reach", description: "Whether you're doing regional hauls or nationwide runs, we’re with you every mile.", icon: <FaMapMarkedAlt className="text-white text-lg" /> },
  { title: "Support For All Various Types", description: "Box Trucks to Dry Vans, from Hot Shots to Step Decks—we keep you moving.", icon: <FaPhoneAlt className="text-white text-lg" />},
];

const CargoDispatchers = () => {
  return (
    <section className="py-14 bg-white">
      {/* 🔹 Section Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-left pl-4 sm:pl-10 lg:pl-20 mb-8">
        Cargo Dispatchers Who <br /> Work{" "}
        <span className="text-[#ff0000] mt-2">as Hard as You Do</span>
      </h2>

      <div className="w-[95%] mx-auto px-4 flex flex-col lg:flex-row gap-14 pl-0 sm:pl-6 lg:pl-14">
        {/* 🔹 Left Side - Services Boxes */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative bg-gray-50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-l-4 border-[#ff0000] px-4 py-4 min-h-[40px] text-left ${
                index === 4 ? "sm:col-span-2" : ""
              } flex items-start gap-3`}
            >
              {/* Icon Box */}
              <div
                className="bg-[#ff0000] w-6 h-6 flex items-center justify-center rounded-sm mt-2"
                aria-hidden="true"
              >
                {service.icon}
              </div>

              <div>
                <h4 className="text-sm sm:text-[16px] font-semibold text-black mb-1 mt-2 pr-2">
                  {service.title}
                </h4>
                <p className="text-gray-900 text-sm sm:text-[13px] mt-2 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 🔹 Right Side - Paragraph */}
        <div className="flex-1 text-left space-y-4 text-sm sm:text-[15.5px] text-black leading-relaxed pl-0 sm:pl-6 lg:pl-14">
          <p>
            Turning a truck into a profit engine takes more than{" "}
            <strong>just a driver</strong> and <strong>a destination</strong>.
          </p>
          <p>
            You need smart logistics, strong negotiation, and 24/7 support.
            That’s where <strong>we come in.</strong>
          </p>
          <p>
            We line up <strong>top-paying loads, optimize routes</strong>, and
            handle the <strong>calls, forms</strong>, and{" "}
            <strong>reports</strong> so you don’t have to.
          </p>
          <p>
            Approve what you want to haul and stay in control of your time and
            revenue.
          </p>
          <p>
            Need help with <strong>accounting</strong> or route{" "}
            <strong>planning</strong>?
          </p>
          <p>
            Avoid deadhead miles and lowball offers with the{" "}
            <strong>smoothest dispatch</strong> services for owner operators in
            the U.S
          </p>
        </div>
      </div>
    </section>
  );
};

export default memo(CargoDispatchers);