const steps = [
  {
    title: (
      <>
        Sign-Up Easy As <span className="text-red-600 font-bold">1,2,3:</span>
      </>
    ),
    description:
      "Provide us with your MC authority number, insurance, and W9.",
  },
  {
    title: <>Get Your Own Dispatcher:</>,
    description:
      "Next, we assign to you the accountant that matches your request and your needs.",
  },
  {
    title: <>You're All Set:</>,
    description: "Get personalized accounting offers and many more from us.",
  },
];

const TruckingAccountingSteps = () => {
  return (
    <section className="py-16 bg-white">
      <div className="w-[80%] md:w-[80%] mx-auto flex flex-col md:flex-row items-start gap-6 px-4">
        {/* Left Section */}
        <div className="md:w-2/3">
          <h2 className="text-5xl font-bold leading-tight mt-6">
            <span className="text-[red]">Steps to</span>{" "}
            <span className="text-black">Receiving</span> <br />
            <span className="text-black">Trucker Accounting</span> <br />
            <span className="text-[blue]">Services</span>
          </h2>
          <p className="mt-4 text-black">
            <span className="text-[red] font-semibold">Drive &amp; earn:</span>{" "}
            hit the road as we take proper care of the rest.
          </p>
        </div>

        {/* Right Section - Steps */}
        <div className="mt-8 flex flex-col gap-4 w-full md:w-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row items-start border border-l-[red] border-gray-300 bg-gray-50 p-4"
              style={{
                height: "auto", // adjust height for mobile
                minWidth: "auto", // allow shrinking on mobile
              }}
            >
              {/* Left side title */}
              <div className="text-[14px] font-semibold md:flex-[0.3] mb-1 md:mb-0">
                {step.title}
              </div>

              {/* Divider */}
              <div className="hidden md:block mx-4 w-px bg-gray-300 h-3/4"></div>

              {/* Right side description */}
              <div className="text-[14px] text-gray-700 md:flex-[0.7]">
                {step.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TruckingAccountingSteps;