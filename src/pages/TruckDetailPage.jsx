import CustomerReviews from "../components/About us/CustomerReviews";
import KeyFeatures from "../components/About us/KeyFeatures";
import TruckingAccountingSteps from "../components/About us/TruckingAccountingSteps";
import PartnerShipAdd from "../components/Partnership & Team/PartnershipAdd";
import TruckDetails from "../components/TruckDetails/TruckDetails";


const TruckDetailPage = () => {
  return (
    <>
      <TruckDetails />
      <KeyFeatures />
      <TruckingAccountingSteps />
      <div className="w-[90%] mx-auto">
        <CustomerReviews />
      </div>
      <PartnerShipAdd />
    </>
  );
};

export default TruckDetailPage;