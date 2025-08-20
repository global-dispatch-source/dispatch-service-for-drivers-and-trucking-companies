import { Link } from "react-router-dom";
import ServiceCard from "./ServiceCard";
import services from "./Services";

const OtherServices = () => {
  return (
    <section className="w-full max-w-md sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-[1800px] mx-auto mt-12 px-3 sm:px-6">
      {/* Section Title */}
      <div className="flex items-center gap-2 mb-4 sm:mb-6">
        <div className="w-3 h-3 bg-[#ff0000] rounded-sm"></div>
        <span className="text-xl sm:text-2xl font-bold text-black">OTHER</span>
        <span className="text-xl sm:text-2xl font-bold text-[#ff0000]"> SERVICES</span>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
        {services.map((service, index) => (
          <Link to={`/services/${service.slug}`} key={index}>
            <ServiceCard
              title={service.title}
              image={service.image}
              className="h-56 sm:h-64"
              titleSize="text-[18px] sm:text-[20px]"
            />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default OtherServices;
