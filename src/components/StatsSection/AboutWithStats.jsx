import { memo, useMemo } from "react";
import CountUp from "react-countup";

// ✅ Static stats data
const stats = [
  { label: "YEARS OF EXPERIENCE", value: 10, suffix: "+" },
  { label: "LBS DISPATCHED", value: 1, suffix: "b+" },
  { label: "AVERAGE GROSS REVENUE", value: 7.5, suffix: "k", prefix: "$" },
  { label: "LOADS BOOKED", value: 3, suffix: "b+" },
];

const AboutWithStats = () => {
  // ✅ Memoize mapped stats JSX
  const renderStats = useMemo(
    () =>
      stats.map(({ label, value, suffix, prefix }, index) => (
        <div key={index} className="text-left">
          <h3 className="text-4xl sm:text-5xl md:text-[96px] font-bold leading-none">
            {prefix && <span className="text-[#ff0000]">{prefix}</span>}
            <span className="text-black">
              <CountUp
                end={value}
                duration={2}
                decimals={value % 1 !== 0 ? 1 : 0}
                enableScrollSpy
              />
            </span>
            <span className="text-[#ff0000]">{suffix}</span>
          </h3>
          <p className="text-gray-400 font-bold uppercase text-lg sm:text-xl md:text-2xl mt-3 tracking-wide">
            {label}
          </p>
        </div>
      )),
    []
  );

  return (
    <div className="px-4 sm:px-8 lg:px-20 py-12 bg-white mt-20 ml-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start">
        {/* Left side text */}
        <div className="space-y-6 text-gray-1000 mt-3 text-base sm:text-lg md:text-xl leading-relaxed">
          <p>
            We give special attention and priority to all the drivers we are
            working with. To ensure that you get the highest paying loads, we
            provide every customer with a dedicated dispatcher and 24/7
            support. You have the right to change your dispatcher and choose
            another specialist if you’re not satisfied with them.
          </p>

          <p>
            <span className="text-[red] font-semibold">Global</span>{" "}
            <span className="text-[blue] font-semibold">Dispatch</span> services
            include rate negotiation and all the conversation with the brokers
            and shippers. We make every effort to get the best freight by the
            highest price for our clients. Though, there is no forced dispatch:
            drivers may decline any loads if they want to.
          </p>

          <p>
            Our head office is located in Wilmington, DE, although we dispatch
            drivers from all across the US.
          </p>
        </div>

        {/* Right side stats */}
        <div className="grid grid-cols-2 gap-x-10 sm:gap-x-20 gap-y-12 sm:gap-y-16">
          {renderStats}
        </div>
      </div>
    </div>
  );
};

// ✅ Memoize to prevent unnecessary re-renders
export default memo(AboutWithStats);