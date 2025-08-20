import { GiCheckMark } from "react-icons/gi";

export default function ServiceIncludes({ title, includes }) {
  return (
    <div className="mt-16 px-4 sm:px-6 lg:px-0">
      {/* Heading */}
      <h2 className="text-center text-4xl sm:text-5xl md:text-5xl font-bold mb-8 leading-snug">
        {title.split(" ").slice(0, 3).join(" ")} <br />
        {title.split(" ").slice(3).join(" ")}
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-9xl mx-auto">
        {includes.map((item, index) => (
          <div
            key={index}
            className="border-t border-t-gray-300 border-r border-r-gray-300 border-b border-b-gray-300 bg-white p-4 sm:p-6 mt-2 flex flex-col justify-start"
            style={{ borderLeft: "4px solid red" }}
          >
            {/* Title with Icon */}
            <div className="flex items-center gap-2">
              <GiCheckMark style={{ color: "red", fontSize: "1rem" }} />
              <h3
                className="font-bold text-lg sm:text-xl break-words"
                style={{ color: "red" }}
              >
                {item.heading}
              </h3>
            </div>

            {/* Divider */}
            <hr className="my-1 border-gray-300 mt-3" />

            {/* Description */}
            <p className="text-gray-700 text-sm sm:text-base mt-2 break-words">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}