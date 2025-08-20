import CargoDispathers from "../components/About us/CargoDispathers";
import DispatchAdvantage from "../components/About us/DispatchAdvantage";
import HelpSection from "../components/About us/HelpSection";
import BlogSection from "../components/BlogSection/BlogSection";
import PartnerShipAdd from "../components/Partnership & Team/PartnershipAdd";
import MainTruckSection from "../components/TruckDetails/MainTruckSection";

const Trucks = () => {
  return (
    <div>
      <MainTruckSection />
      <HelpSection />
      <CargoDispathers />
      <DispatchAdvantage />
      <BlogSection />
      <PartnerShipAdd />
    </div>
  );
};

export default Trucks;