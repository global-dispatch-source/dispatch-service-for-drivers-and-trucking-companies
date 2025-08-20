import { Link } from "react-router-dom";
import { IoMdArrowForward } from "react-icons/io";
import { MdOutlineStar } from "react-icons/md";
import ExpertProfile from "../components/Partnership & Team/ExpertProfile";
import TeamMembers from "../components/Partnership & Team/TeamMembers";
import PartnerShipAdd from "../components/Partnership & Team/PartnershipAdd";

const OurTeam = () => {
    return (
        <>
        <div  className="px-4 sm:px-8 lg:px-20 py-12 space-y-12">
            {/* 🔹 Breadcrumb */}
            <div className="text-lg text-black font-semibold flex items-center gap-2">
                <Link to="/" className="hover:underline">
                Home
                </Link>
                <IoMdArrowForward  className="text-black" />
                <span className="text-black font-normal">Meet Our Team</span>
            </div>
            {/* 🔹 Title Section */}
            <div>
                <MdOutlineStar className="text-[#ff0000] text-3xl ml-10 mb-0" />
                <h1 className="text-7xl sm:text-7xl font-bold text-black -mt-2">Meet Our Team</h1>
                <h1 className="text-lg font-normal text-gray-600 mt-4">Our Team of Dispatch and Sales Professionals</h1>
                <div className="border-b border-gray-300 font-bold w-full mt-5"></div>
            </div>
        </div>
        <ExpertProfile />
        <TeamMembers />
        <PartnerShipAdd />
        </>
    )
}

export default OurTeam;