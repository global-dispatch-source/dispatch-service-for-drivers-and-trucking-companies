import { memo } from "react";
import teamMembers from "./MembersData";

const TeamMembers = () => {
  return (
    <section className="px-4 py-10 sm:px-6 md:px-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {teamMembers.map(({ image, name, role, description }, index) => (
          <article
            key={index}
            className="flex flex-col bg-white overflow-hidden rounded-md shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <img
              src={image}
              alt={name}
              className="w-full h-[300px] sm:h-[350px] md:h-[400px] object-cover"
              loading="lazy"
            />
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="text-xl font-bold">{name}</h3>
              <p className="text-red-600 font-semibold">{role}</p>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                {description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default memo(TeamMembers);