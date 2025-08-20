import { Link } from "react-router-dom";
import { MdArrowOutward } from "react-icons/md";
import factoringIcon from "../../assets/factoringIcon.png";
import dotIcon from "../../assets/dotIcon.png";
import rateIcon from "../../assets/rateIcon.png";
import formationIcon from "../../assets/formationIcon.png";
import docsIcon from "../../assets/docsIcon.png";
import invoiceIcon from "../../assets/invoiceIcon.png";
import accountingIcon from "../../assets/accountingIcon.png";

const services = [
  {
    title: "Freight Factoring",
    subtitle: "Dispatch Service",
    icon: factoringIcon,
    slug: "freight-factoring",
  },
  {
    title: "DOT Compliance Services",
    subtitle: "Dispatch Service",
    icon: dotIcon,
    slug: "dot-compliance",
  },
  {
    title: "Freight Rate Negotiation Services",
    icon: rateIcon,
    slug: "freight-rate-negotiation",
  },
  {
    title: "Company Formation",
    subtitle: "Dispatch Service",
    icon: formationIcon,
    slug: "company-formation",
  },
  {
    title: "Document Dispatch Service",
    subtitle: "Dispatch Service",
    icon: docsIcon,
    slug: "document-dispatch",
  },
  {
    title: "Trucking Invoice Service",
    subtitle: "Dispatch Service",
    icon: invoiceIcon,
    slug: "trucking-invoice",
  },
  {
    title: "Trucking Accounting",
    subtitle: "Dispatch Service",
    icon: accountingIcon,
    slug: "trucking-accounting",
  },
];

const CompactServicesCard = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-4">
      {services.map((service, idx) => (
        <Link
          key={idx}
          to={`/services/${service.slug}`}
          className="flex items-start gap-3 sm:gap-4 text-white group cursor-pointer"
        >
          <div className="bg-[#ff0000] w-10 h-10 flex items-center justify-center rounded-sm sm:w-10 sm:h-10">
            <img
              src={service.icon}
              alt={service.title}
              className="w-6 h-6 sm:w-7 sm:h-7 object-contain"
            />
          </div>
          <div>
            <h4 className="font-semibold text-sm sm:text-base leading-snug transition-colors duration-200 group-hover:text-[#ff0000]">
              {service.title}
            </h4>
            {service.subtitle && (
              <p className="text-xs sm:text-sm text-gray-300">{service.subtitle}</p>
            )}
          </div>
        </Link>
      ))}
      {/* All Services Link */}
      <div className="flex justify-end items-center pr-20 mt-3">
        <Link
          to="/services"
          className="text-white text-lg font-semibold underline flex items-center gap-2 hover:text-[#ff0000]"
        >
          All Services
          <MdArrowOutward className="animate-bounce" size={20} />
        </Link>
      </div>
    </div>
  );
};

export default CompactServicesCard;