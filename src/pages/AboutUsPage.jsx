import AboutUs from "../components/About us/AboutUs";
import AboutUsDetails from "../components/About us/AboutUsDetails";
import PartnerShipAdd from "../components/Partnership & Team/PartnershipAdd";
import Transparency from "../components/Partnership & Team/Transparency";
import TimelineSlider from "../components/Sliders/TimelineSlider";
import AboutWithStats from "../components/StatsSection/AboutWithStats";

const Aboutus = () => {
    return (
        <>
        <AboutUsDetails />
        <AboutUs />
        <AboutWithStats />
        <Transparency />
        <TimelineSlider />
        <PartnerShipAdd />
        </>
    );
};

export default Aboutus;