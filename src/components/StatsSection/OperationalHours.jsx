import { useMemo, memo } from "react";

const timings = [
  { day: "Monday", time: "7AM – 5PM", closed: false },
  { day: "Tuesday", time: "7AM – 5PM", closed: false },
  { day: "Wednesday", time: "7AM – 5PM", closed: false },
  { day: "Thursday", time: "7AM – 5PM", closed: false },
  { day: "Friday", time: "7AM – 5PM", closed: false },
  { day: "Saturday", time: "Closed", closed: true },
  { day: "Sunday", time: "Closed", closed: true },
];

const OperationalHours = () => {
  // ✅ Memoized rows
  const renderedTimings = useMemo(
    () =>
      timings.map(({ day, time, closed }, i) => (
        <div
          key={i}
          className={`flex justify-between px-4 py-5 ${
            i % 2 === 0 ? "bg-gray-100" : "bg-white"
          }`}
        >
          <span>{day}</span>
          <span
            className={
              closed ? "text-[red] font-semibold" : "text-blue-600 font-semibold"
            }
          >
            {time}
          </span>
        </div>
      )),
    [] // timings never changes → no need to recalc
  );

  return (
    <section className="w-[90%] mx-auto py-4 grid grid-cols-1 md:grid-cols-2 gap-16">
      {/* Left: Timings */}
      <div>
        <h3 className="font-semibold text-lg mb-4">
          Operational hours (EST Time):
        </h3>
        <div className="space-y-0 font-semibold">{renderedTimings}</div>
      </div>

      {/* Right: Info Text */}
      <div className="space-y-6 mt-10">
        <p>
          <span className="text-[red] font-bold">■ Ask your question:</span>{" "}
          Our specialists will dispel any doubts and provide all the necessary
          information for the best solution to your needs
        </p>
        <p>
          <span className="text-[red] font-bold">■</span> Fill out the short
          form below, and we will prepare a personalized load plan tailored to
          your specific requirements
        </p>
        <p>
          <span className="text-[red] font-bold">■ Quick response:</span>{" "}
          Expect a call from our logistician soon. We will ensure clear
          communication at all stages of cooperation
        </p>
      </div>
    </section>
  );
};

// ✅ Prevent re-render if props don’t change
export default memo(OperationalHours);