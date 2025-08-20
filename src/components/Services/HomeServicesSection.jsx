import { Link } from "react-router-dom";
import FeaturedServiceCard from "./FeaturedServiceCard";
import ServiceCard from "./ServiceCard";
import IFTA_Img from "../../assets/ifta.png";
import Accounts_Img from "../../assets/accounting.png";
import Docs_Img from "../../assets/document.png";
import Paperwork_Img from "../../assets/paperwork.png";
import CompactServicesCard from "./CompactServicesCard";

const services = [
  { title: "IFTA Reporting", image: IFTA_Img, slug: "ifta-reporting" },
  { title: "Truckers Accounting", image: Accounts_Img, slug: "trucking-accounting" },
  { title: "Document Dispatch Services", image: Docs_Img, tag: "NEW", slug: "document-dispatch" },
  { title: "Trucking Paperwork Services", image: Paperwork_Img, slug: "trucking-paperwork" },
];

const ServicesSection = () => {
  return (
    <section className="bg-black text-white px-4 md:px-8 lg:px-16 py-16">
  <div className="w-full max-w-md sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-[1700px] mx-auto">
    {/* Heading */}
    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
      <span className="block">Discover</span>
      <span className="block text-[#ff0000]">our services</span>
    </h2>

    {/* Description */}
    <div className="mt-4 flex flex-col md:flex-row justify-between text-gray-500 text-base sm:text-lg">
      <p className="lg:w-1/2">
        Negotiating dispatch rates and drowning in paperwork can be exhausting, But running a trucking business shouldn't feel like this. At dispatching, we take all the weights off your shoulders while ensuring you access the most valuable loads.
      </p>
      <p className="md:w-1/3 mt-4 md:mt-0">
        Explore expert dispatch services for owner-operators from as low as 5% of the gross — customized to your business goals.
      </p>
    </div>

    {/* Main Section */}
    <div className="mt-10 flex flex-col lg:flex-row gap-6">
      {/* Featured Wide Card */}
      <div className="w-full lg:w-[50%]">
        <FeaturedServiceCard />
      </div>

      {/* 4 Cards Grid */}
      <div className="w-full lg:w-[48%] grid grid-cols-1 sm:grid-cols-2 grid-rows-4 sm:grid-rows-2 gap-4">
        {services.map((service, idx) => (
          <Link key={idx} to={`/services/${service.slug}`} className="block">
            <ServiceCard {...service} className="h-[200px]" />
          </Link>
        ))}
      </div>
    </div>

    {/* Other Services */}
    <div className="mt-2 pl-0 sm:pl-4">
      <CompactServicesCard />
    </div>
  </div>
</section>

  );
};

export default ServicesSection;