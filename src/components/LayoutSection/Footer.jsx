import {FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebookF, FaGoogle, FaLinkedinIn, FaYoutube, FaArrowUp } from "react-icons/fa";
import footer_img from "../../assets/footer_img.png";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-10 px-4 sm:px-6 md:px-12 lg:px-16 relative">
      <div className="w-full max-w-md sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left - Logo & Contact */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex flex-col w-fit mb-8 lg:mb-20">
            <img src={footer_img} alt="footer_img" className="w-[90%] h-20" />
          </div>

          {/* Contact Info */}
          <div className="space-y-3 text-sm text-gray-500 font-semibold">
            <div className="flex items-center gap-4">
              <div className="w-5 h-5 flex items-center justify-center bg-[#ff0000] text-white">
                <FaPhoneAlt size={12} />
              </div>
              <span>+1 (912) 802-3416</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-5 h-5 flex items-center justify-center bg-[#ff0000] text-white">
                <FaEnvelope size={12} />
              </div>
              <span>sophieevans347@gmail.com</span>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-5 h-5 flex items-center justify-center bg-[#ff0000] text-white mt-1">
                <FaMapMarkerAlt size={12} />
              </div>
              <span>
                3524 Silverside, Wilmington,
                <br />DE 19810, United States
              </span>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-5 h-5 flex items-center justify-center bg-[#ff0000] text-white mt-1">
                <FaClock size={12} />
              </div>
              <span>
                Monday - Friday: 7AM - 5PM  
                <br /> Saturday - Sunday: Closed
              </span>
            </div>
          </div>
        </div>

        {/* Center - Links */}
        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          {/* Company */}
          <div>
            <h4 className="uppercase text-gray-400 font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/about-us">About us</Link></li>
              <li><Link to="/contact-us">Contact us</Link></li>
              <li><Link to="/blog">Our Blog</Link></li>
              <li><Link to="/team">Our Team</Link></li>
              <li><Link to="/trucks">Trucks Types</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-1 sm:col-span-1 lg:col-span-2">
            <h4 className="uppercase text-gray-400 font-semibold mb-4">Services</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
              <Link to="/dispatching-services">Dispatching – Trucking Services</Link>
              <Link to="/trucking-documents-management">Trucking Documents & Management Services</Link>
              <Link to="/truckers-accounting">Truckers Accounting</Link>
              <Link to="/freight-rate-negotiation">Freight Rate Negotiation Services</Link>
              <Link to="/dot-compliance">DOT Compliance Services</Link>
              <Link to="/ifta-reporting">IFTA Reporting</Link>
              <Link to="/document-dispatch">Document Dispatch Services</Link>
              <Link to="/trucking-invoice">Trucking Invoice Service</Link>
              <Link to="/company-formation">Company Formation Services</Link>
              <Link to="/freight-factoring">Freight Factoring</Link>
              <Link to="/trucking-paperwork">Trucking Paperwork Services</Link>
              <Link to="/trucking-accounting">Trucking Accounting</Link>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h4 className="uppercase text-gray-400 font-semibold mb-4">FAQ</h4>
            <ul className="space-y-2">
              <li><Link to="/contact-us">Sign up</Link></li>
              <li><Link to="/how-to-start">How to start</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
  <div className="border-t border-gray-700 mt-10 py-4 flex flex-col md:flex-row justify-between items-center text-sm relative w-full max-w-md sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-[1800px] mx-auto">
    <div className="flex gap-4 text-gray-400 mb-2 md:mb-0 flex-wrap justify-center md:justify-start">
      <Link to="/privacy-policy">Privacy Policy</Link>
      <Link to="/terms-of-service">Terms of Service</Link>
    </div>

    <div className="text-gray-500 text-center md:text-left mb-2 md:mb-0">
      Copyright © 2025 Global Dispatch
    </div>

    {/* Social Icons */}
    <div className="flex gap-2 justify-center md:justify-end mb-2 md:mb-0">
      <Link to="#" className="bg-[#ff0000] p-2 w-8 h-8 flex items-center justify-center">
        <FaFacebookF />
      </Link>
      <Link to="#" className="bg-[#ff0000] p-2 w-8 h-8 flex items-center justify-center">
        <FaGoogle />
      </Link>
      <Link to="#" className="bg-[#ff0000] p-2 w-8 h-8 flex items-center justify-center">
        <FaLinkedinIn />
      </Link>
      <Link to="#" className="bg-[#ff0000] p-2 w-8 h-8 flex items-center justify-center">
        <FaYoutube />
      </Link>
    </div>
  </div>
</footer>
  );
};

export default Footer;