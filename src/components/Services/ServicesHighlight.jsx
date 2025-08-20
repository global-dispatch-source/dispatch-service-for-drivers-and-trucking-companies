const ServicesHighlight = ({ Highlight_title, paragraph1, paragraph2, Highlight_Img }) => {
  return (
    <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-0 py-16 sm:py-20 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
      {/* Text Content */}
      <div className="mt-4 md:mt-0">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-4 sm:mb-6">
          {Highlight_title}{" "}
          <span style={{ color: "red" }}>Global</span>{" "}
          <span className="text-blue-600">Dispatch</span>
        </h2>

        <p className="text-gray-700 text-sm sm:text-base mb-3 sm:mb-4 leading-relaxed">
          {paragraph1}
        </p>

        <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
          {paragraph2}
        </p>
      </div>

      {/* Image */}
      <div className="mt-8 md:mt-0">
        <img
          src={Highlight_Img}
          alt={Highlight_title}
          className="w-full h-[350px] sm:h-[400px] md:h-[450px] object-cover shadow-lg"
        />
      </div>
    </div>
  );
};

export default ServicesHighlight;