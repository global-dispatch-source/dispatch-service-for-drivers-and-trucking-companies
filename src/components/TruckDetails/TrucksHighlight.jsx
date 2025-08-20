import React, { useMemo } from "react";

const TrucksHighlight = ({ Highlight_title, paragraph1, paragraph2, Highlight_Img }) => {
  // ✅ Memoize text content
  const textContent = useMemo(
    () => (
      <div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-black mt-6 mb-6">
          {Highlight_title}{" "}
          <span style={{ color: "red" }}>Global</span>{" "}
          <span className="text-blue-600">Dispatch</span>
        </h2>

        <p className="text-gray-700 text-base mb-4 leading-relaxed">{paragraph1}</p>
        <p className="text-gray-700 text-base leading-relaxed">{paragraph2}</p>
      </div>
    ),
    [Highlight_title, paragraph1, paragraph2] // recompute only if these change
  );

  // ✅ Memoize image
  const imageContent = useMemo(
    () => (
      <div>
        <img
          src={Highlight_Img}
          alt={Highlight_title}
          className="w-full h-[400px] object-cover shadow-lg mt-14"
        />
      </div>
    ),
    [Highlight_Img, Highlight_title] // recompute only if these change
  );

  return (
    <div className="max-w-8xl mx-auto px-2 py-12 grid grid-cols-1 md:grid-cols-2  gap-12 items-center">
      {textContent}
      {imageContent}
    </div>
  );
};

// ✅ Prevents re-renders unless props actually change
export default React.memo(TrucksHighlight);