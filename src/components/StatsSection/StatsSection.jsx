import { memo, useMemo } from "react";
import CountUp from "react-countup";

const stats = [
  { label: "YEARS OF EXPERIENCE", value: 10, suffix: "+" },
  { label: "LBS DISPATCHED", value: 1, suffix: "b+" },
  { label: "AVERAGE GROSS REVENUE", value: 7.5, suffix: "k", prefix: "$" },
  { label: "LOADS BOOKED", value: 30, suffix: "k+" },
];

// ✅ Extracted & memoized stat card
const StatCard = memo(({ label, value, suffix, prefix }) => (
  <div className="bg-[#f8f9fc] py-8 px-4 sm:py-10 sm:px-6 text-left">
    <p className="text-sm sm:text-[16px] font-bold text-gray-400 tracking-wide uppercase">
      {label}
    </p>
    <h3 className="text-[40px] sm:text-[60px] md:text-[80px] font-bold text-black leading-none">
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
  </div>
));

const StatsSection = () => {
  const renderedStats = useMemo(
    () => stats.map((stat, i) => <StatCard key={i} {...stat} />),
    []
  );

  return (
    <div className="bg-white py-12 sm:py-14 px-4 sm:px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-7xl mx-auto">
        {renderedStats}
      </div>
    </div>
  );
};

export default memo(StatsSection);