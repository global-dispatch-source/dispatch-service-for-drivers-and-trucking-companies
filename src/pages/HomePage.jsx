import AboutUs from "../components/About us/AboutUs";
import BlogSection from "../components/BlogSection/BlogSection";
import CustomerReviews from "../components/About us/CustomerReviews";
import DispatchAdvantage from "../components/About us/DispatchAdvantage";
import FaqSection from "../components/StatsSection/FaqSection";
import HeroSection from "../components/LayoutSection/HeroSection";
import ServicesSection from "../components/Services/HomeServicesSection";
import PartnershipSlider from "../components/Sliders/PartnershipSlider";
import StatsSection from "../components/StatsSection/StatsSection";
import TruckTypeSelector from "../components/TruckDetails/TruckTypeSelector";
import CargoDispatchers from "../components/About us/CargoDispathers";
import HelpSection from "../components/About us/HelpSection";
import PartnerShipAdd from "../components/Partnership & Team/PartnershipAdd";
import CargoPartnership from "../components/Partnership & Team/CargoPartnership";
import Transparency from "../components/Partnership & Team/Transparency";
import TimelineSlider from "../components/Sliders/TimelineSlider";

const Home = () => {
  return (
    <>
    <HeroSection />
    <PartnershipSlider />
    <ServicesSection />
    <TruckTypeSelector />
    <AboutUs />
    <StatsSection />
    <CargoPartnership />
    <CargoDispatchers />
    <DispatchAdvantage />
    <HelpSection />
    <CustomerReviews />
    <Transparency />
    <TimelineSlider />
    <BlogSection />
    <PartnerShipAdd />
    <FaqSection />
    </>
    )
}

export default Home;