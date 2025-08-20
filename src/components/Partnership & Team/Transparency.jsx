import transparency_img from "../../assets/Help_bg_Img.png";

const points = [
  "Dry van",
  "Step deck",
  "Reefer",
  "Flatbed",
  "Hotshot (only 40’ trailers and CDL drivers)"
];

const Transparency = () => {
  return (
    <div className="px-4 sm:px-6 py-6 w-[92%] mx-auto mt-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-start">
        {/* Image */}
        <img
          src={transparency_img}
          alt="Transparency_Img"
          className="w-full h-[250px] sm:h-[300px] md:h-[380px] object-cover"
        />

        {/* Text Content */}
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-black mb-5">
            One of the uncompromising key points for us is transparency
          </h1>
          <p className="text-base sm:text-lg mb-6">
            We have clear pricing with no hidden payments or termination fees. We charge our customers from 5 percent to 10 percent from every load depending on the trailer type they are using:
          </p>
          <ul className="list-disc marker:text-red-600 pl-5 space-y-2 text-base sm:text-lg">
            {points.map((point, idx) => (
              <li key={idx} className="font-semibold text-black">
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Transparency;