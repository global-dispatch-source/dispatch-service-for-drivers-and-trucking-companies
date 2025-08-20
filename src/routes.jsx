import { createHashRouter } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import ErrorPage from "./pages/ErrorPage";
import Home from "./pages/HomePage";
import Services from "./pages/ServicesPage";
import Trucks from "./pages/TrucksPage";
import TruckDetailPage from "./pages/TruckDetailPage";
import ServiceDetails from "./pages/ServiceDetailPage";
import HowToStart from "./pages/HowToStartPage";
import Aboutus from "./pages/AboutUsPage";
import OurTeam from "./pages/TeamPage";
import Blogs from "./pages/BlogPage";
import BlogDetailsPage from "./pages/BlogDetailsPage";
import ContactUs from "./pages/ContactUsPage";

const router = createHashRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "services", element: <Services /> },
      { path: "services/:slug", element: <ServiceDetails /> },
      { path: "trucks", element: <Trucks /> },
      { path: "trucks/:slug", element: <TruckDetailPage /> },
      { path: "how-to-start", element: <HowToStart /> },
      { path: "about-us", element: <Aboutus /> },
      { path: "team", element: <OurTeam /> },
      { path: "blog", element: <Blogs/> },
      { path: "blog/:slug", element: <BlogDetailsPage /> },
      { path: "contact-us", element: <ContactUs /> },
    ],
  },
]);

export default router;