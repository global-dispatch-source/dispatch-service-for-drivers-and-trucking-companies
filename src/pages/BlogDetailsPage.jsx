import BlogDetails from "../components/BlogSection/BlogDetails";
import BlogSection from "../components/BlogSection/BlogSection";
import PartnerShipAdd from "../components/Partnership & Team/PartnershipAdd";

const BlogDetailsPage = () => {
    return (
        <>
        <BlogDetails />
        <div className="w-[90%] mx-auto">
            <BlogSection />
        </div>
        <PartnerShipAdd />
        </>
    );
}

export default BlogDetailsPage;