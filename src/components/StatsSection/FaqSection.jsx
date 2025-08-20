import { useState, useMemo, memo } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqData = [
  {
    question: "How does Global Dispatch help trucking companies save time?",
    answer:
      "Global Dispatch helps by handling all back-office operations like negotiating rates, paperwork, and finding quality loads.",
  },
  {
    question: "What types of loads can Global Dispatch manage?",
    answer:
      "We handle dry vans, reefers, flatbeds, box trucks, hotshots, and more — across all US regions.",
  },
  {
    question: "How much does it cost to use Global Dispatch services?",
    answer:
      "Our pricing is based on a percentage of the load, with no hidden fees. Contact us for exact details.",
  },
  {
    question: "Can Global Dispatch improve my profitability as a truck driver?",
    answer:
      "Yes! We optimize your routes, find better-paying loads, and reduce downtime so you earn more consistently.",
  },
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const renderedFaqs = useMemo(
    () =>
      faqData.map((item, index) => (
        <div
          key={index}
          className="border-b border-gray-700 pb-4 cursor-pointer"
          onClick={() => toggle(index)}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <span className="text-[#ff0000] mt-1 md:text-2xl text-xl transition-transform duration-300">
                {openIndex === index ? <FaMinus /> : <FaPlus />}
              </span>
              <h3 className="text-lg sm:text-xl md:text-2xl font-medium text-white leading-snug">
                {item.question}
              </h3>
            </div>
          </div>

          <div
            className={`mt-3 ml-7 text-gray-300 text-sm sm:text-base transition-all duration-300 overflow-hidden ${
              openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <p>{item.answer}</p>
          </div>
        </div>
      )),
    [openIndex]
  );

  return (
    <section className="bg-black text-white py-16 px-4 md:px-16">
      <div className="w-[100%] mx-auto">
  <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-10 leading-tight">
    <span className="block">Questions?</span>
    <span className="block">We have answers</span>
  </h2>

  <div className="space-y-4">{renderedFaqs}</div>
</div>

    </section>
  );
};

export default memo(FaqSection);