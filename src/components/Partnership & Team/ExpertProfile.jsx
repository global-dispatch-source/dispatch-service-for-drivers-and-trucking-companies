import { memo, useMemo } from "react";
import CEO_Img from "../../assets/CEO_img.png";

const ExpertProfile = () => {
  const imgClasses = useMemo(
    () => "w-full md:w-[110%] pl-0 md:pl-4 h-[300px] sm:h-[380px] md:h-[440px] object-cover",
    []
  );

  return (
    <div className="flex flex-col md:flex-row gap-8 md:gap-16 px-4 py-8 md:px-16">
      {/* Left side */}
      <div className="md:w-1/4 flex flex-col items-center md:items-start">
        <img src={CEO_Img} alt="Pavel Kobzar" className={imgClasses} />

        {/* Name & CEO */}
        <div className="mt-2 w-full flex flex-col md:flex-row md:justify-between items-center md:items-start px-1">
          <h3 className="text-xl sm:text-2xl font-bold">Pavel Kobzar</h3>
          <p className="text-lg sm:text-2xl font-bold text-[red] mt-1 md:mt-0">CEO</p>
        </div>
      </div>

      {/* Right side */}
      <div className="md:w-3/4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-snug mb-6 sm:mb-10">
          Meet the Experts Working to Ensure Your Success in Trucking
        </h2>
        <p className="mb-4 sm:mb-8 text-black text-base sm:text-lg leading-snug">
          <span className="text-[red] font-semibold">Global </span>
          <span className="text-[blue] font-semibold"> Dispatch</span> brings together extensive industry experience and fresh talent to deliver expertise and a strong commitment to excellence in logistics management.
        </p>
        <p className="mb-4 sm:mb-8 text-black text-base sm:text-lg leading-snug">
          With over 14 years of experience in logistics, Pavlo has built a company that offers a comprehensive range of transportation solutions, managing thousands of loads daily across the United States. His deep understanding of industry needs makes him a driving force behind Global's commitment to success.
        </p>
        <p className="mb-4 sm:mb-8 text-black text-base sm:text-lg leading-snug">
          In addition to his professional achievements, Pavlo was studying at the University of California, Haas School of Business. His academic background, combined with industry knowledge, equips Pavlo with the strategic insight and leadership skills to drive continuous innovation at Global dispatch.
        </p>
      </div>
    </div>
  );
};

export default memo(ExpertProfile);