import { Outlet } from "react-router-dom";
import ScrollToTop from "../components/ScrollToTop";
import Header from "../components/LayoutSection/Header";
import Footer from "../components/LayoutSection/Footer";
import Favicon from "../components/Favicon"; // import the favicon component
import website_logo from "../assets/website_logo.png";
const MainLayout = () => {
  return (
    <div>
      {/* Set favicon for the entire app */}
      <Favicon url={website_logo} />
      <ScrollToTop />
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default MainLayout;