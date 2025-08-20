import { MdOutlineStar } from "react-icons/md";
import { IoMdArrowForward } from "react-icons/io";

const FourStepProcess = () => {
  return (
    <div className="px-4 sm:px-8 lg:px-20 py-12 space-y-12">
      {/* 🔹 Breadcrumb */}
      <div className="text-lg text-black font-semibold flex items-center gap-2">
        Home
        <IoMdArrowForward className="text-black" />
        <span className="text-black font-normal">How to start</span>
      </div>

      {/* 🔹 Title Section */}
      <div>
        <MdOutlineStar className="text-[#ff0000] text-3xl ml-0 sm:ml-10 mb-0" />
        <h1 className="text-5xl sm:text-7xl font-bold text-black -mt-2">How to start</h1>
        <h1 className="text-base font-normal text-gray-600 mt-2">
          Drive to success with
          <span className="text-[red] font-semibold"> Global</span>
          <span className="text-[blue] font-semibold"> Dispatch</span>
        </h1>
        <div className="border-b border-grey-900 font-bold w-full mt-2"></div>
      </div>

      <div className="bg-white py-2">
        {/* Top Bar */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 mb-10">
          <span className="bg-[red] text-white px-3 py-2 text-sm font-bold">
            4 step
          </span>
          <IoMdArrowForward className="text-[red]" />
          <span className="bg-[red] text-white px-3 py-2 text-sm font-bold">
            60 min
          </span>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Step 1 */}
          <div className="border border-gray-300 border-b-[0px] border-t-[8px] border-t-[red] p-4 flex flex-col">
            <h3 className="text-[red] text-4xl font-bold mb-2">Step #1</h3>
            <div className="border-b border-gray-300 mb-4"></div>
            <p className="text-neutral-900 font-normal mb-3">If you:</p>
            <ul className="list-disc list-inside marker:text-[red] space-y-2 mb-4">
              <li>Have an <span className="font-bold">MC number</span> for at least three months</li>
              <li>Have an <span className="font-bold">equipment</span> we work with</li>
              <li>Ready to travel <span className="font-bold">interstate</span></li>
            </ul>
            <p>Get right to <span className="font-bold">Step 2!</span></p>
            <div className="border-b border-gray-300 mb-4 mt-4"></div>
            <p className="text-gray-500 text-sm">
              Unfortunately, we can’t start our cooperation right now if you don’t meet all the criteria.
              Do not hesitate to reach out once you are ready.
            </p>
          </div>

          {/* Step 2 */}
          <div className="border border-gray-300 border-b-[0px] border-t-[8px] border-t-[red] p-4">
            <h3 className="text-[red] text-3xl font-bold mb-2">Step #2</h3>
            <div className="border-b border-gray-300 mb-4"></div>
            <p className="mb-4">Apply form:</p>
            <input type="text" placeholder="Your Name" className="w-full border border-gray-300 p-2 mb-3" />
            <input type="email" placeholder="Your Email" className="w-full border border-gray-300 p-2 mb-3" />
            <input type="tel" placeholder="+1 (___) ___-____" className="w-full border border-gray-300 p-2 mb-4" />

            <label className="flex items-start gap-2 text-sm mb-2">
              <input type="checkbox" />
              I agree to receive email updates, offers, and notifications.
            </label>
            <label className="flex items-start gap-2 text-sm mb-4">
              <input type="checkbox" />
              By checking this box, you agree to receive text messages for conversational purposes.
            </label>
            <button className="bg-red-500 text-white w-full py-2 font-bold hover:bg-red-700">
              Get a free setup
            </button>
            <p className="mt-4 text-sm mb-4">
              or by phone call: <a href="tel:+13025202398" className="underline">+1 (912) 802-3416</a>
            </p>
          </div>

          {/* Step 3 */}
          <div className="border border-gray-300 border-b-[0px] border-t-[8px] border-t-[red] p-4">
            <h3 className="text-[red] text-3xl font-bold mb-2">Step #3</h3>
            <div className="border-b border-gray-300 mb-4"></div>
            <p className="mb-4">Prepare the necessary documents:</p>
            <ul className="list-disc list-inside marker:text-[red] space-y-3">
              <li>W9 form (Request for Taxpayer Identification Number and Certification)</li>
              <li>Insurance (certificate with liability cargo policies with us listed as a certificate holder)</li>
              <li>MC Certificate</li>
            </ul>
          </div>

          {/* Step 4 */}
          <div className="border border-gray-300 border-b-[0px] border-t-[8px] border-t-[red] p-4">
            <h3 className="text-[red] text-3xl font-bold mb-2">Step #4</h3>
            <div className="border-b border-gray-300 mb-4"></div>
            <p className="mb-4">Sign the dispatch agreement.</p>
            <p className="mb-4">It is the basis for our services that comes along with limited PoA.</p>
            <p className="mb-4">It gives us a right to represent the customer’s company on its behalf among different people</p>
            <hr className="my-4" />
            <p className="text-[red] font-bold">We are all set. Let’s get to work!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FourStepProcess;