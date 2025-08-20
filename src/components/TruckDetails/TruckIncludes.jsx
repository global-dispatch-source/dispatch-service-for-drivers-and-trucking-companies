import React, { useMemo } from "react";
import { GiCheckMark } from "react-icons/gi";

function TruckIncludes({ title, includes }) {
  // ✅ Memoize the mapped list of includes
  const renderedIncludes = useMemo(
    () =>
      includes.map((item, index) => (
        <div
          key={index}
          className="border-t border-t-gray-300 border-r border-r-gray-300 border-b border-b-gray-300 bg-white p-4 sm:p-5 md:p-4 mt-2 flex flex-col justify-start"
          style={{ borderLeft: "3px solid red" }}
        >
          {/* Title with Icon */}
          <div className="flex items-center gap-2">
            <GiCheckMark style={{ color: "red", fontSize: "1rem" }} className="sm:text-[1.125rem] md:text-[1.125rem]" />
            <h3
              className="font-bold text-lg sm:text-xl md:text-xl"
              style={{ color: "red" }}
            >
              {item.heading}
            </h3>
          </div>

          {/* Divider */}
          <hr className="my-1 border-gray-300 mt-3" />

          {/* Description */}
          <p className="text-gray-700 text-sm sm:text-base md:text-sm mt-2">
            {item.description}
          </p>
        </div>
      )),
    [includes] // 🔑 Recompute only when `includes` changes
  );

  // ✅ Memoize title splitting logic
  const [firstLine, secondLine] = useMemo(() => {
    const words = title.split(" ");
    return [words.slice(0, 3).join(" "), words.slice(3).join(" ")];
  }, [title]);

  return (
    <div className="mt-16 px-4 sm:px-6 md:px-0">
      {/* Heading */}
      <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-bold mb-8 leading-snug">
        {firstLine} <br />
        {secondLine}
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-2 max-w-8xl mx-auto">
        {renderedIncludes}
      </div>
    </div>
  );
}

// ✅ Prevents re-render unless props change
export default React.memo(TruckIncludes);