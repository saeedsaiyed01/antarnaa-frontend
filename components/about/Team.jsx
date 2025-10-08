import React from "react";

const Team = () => {
  const teamData = [
    {
      image: "/images/about/team/2.png",
      name: "Dr. Amritpal Singh Shergill - Chief Advisor",
    },
    {
      image: "/images/about/team/1.png",
      name: "Dr. Dhruv Kumar Menra - Co-founder, CTO",
    },
    {
      image: "/images/about/team/3.png",
      name: "Kushagra Singhal - Co-founder, CEO",
    },
    {
      image: "/images/about/team/4.png",
      name: "Madhvan Menra - Co-founder, COO",
    },
    {
      image: "/images/about/team/5.png",
      name: "Simran Jeet Singh - Co-founder, CMO",
    },
  ];

  return (
    <section className="md:py-16 py-10 px-4 bg-gray-50">
      <div className="container mx-auto text-center">
        <h2 className="heading font-semibold text-green mb-4">Meet Our Team</h2>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Antarnaa Ayurveda is led by a passionate team blending tech innovation
          and Ayurvedic tradition.
        </p>

        <div className="max-w-[100vw] md:max-w-[75vw] lg:max-w-[65vw] xl:max-w-[55vw] mx-auto">
          {/* Top row: first 2 team members */}
          <div className="grid grid-cols-1 md:grid-cols-2 md:flex-row justify-center md:gap-12 md:mb-8">
            {teamData.slice(0, 2).map((member, index) => {
              // Extract name and position
              const [name, position] = member.name.split(" - ");

              return (
                <div key={index} className="items-center mb-8 md:mb-0 w-full">
                  <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 mb-4">
                    <div className=" p-4 pb-0">
                      <div className="w-40 bg-gray-200 h-40 md:w-48 md:h-48 mx-auto rounded-full overflow-hidden border-4 border-white ring-1 ring-green-100 shadow-sm">
                        <img
                          src={member.image}
                          alt={name}
                          className="w-full h-full object-contain object-bottom transform scale-105 translate-y-5 transition-all duration-500 hover:scale-110"
                        />
                      </div>
                    </div>
                    <div className="mt-4 text-center px-2 bg-green-800 py-3">
                      <h3 className="text-xl font-bold text-white">{name}</h3>
                      <p className="text-white font-medium text-sm">
                        {position}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom row: remaining 3 team members */}
          <div className="grid grid-cols-1 md:grid-cols-3 md:flex-row justify-center flex-wrap gap-4 md:gap-8">
            {teamData.slice(2).map((member, index) => {
              // Extract name and position
              const [name, position] = member.name.split(" - ");

              return (
                <div key={index} className="items-center">
                  <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 mb-4">
                    <div className=" p-4 pb-0">
                      <div className="bg-gray-200 w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-white ring-1 ring-green-100 shadow-sm">
                        <img
                          src={member.image}
                          alt={name}
                          className="w-full h-full object-contain transform translate-y-2 transition-all duration-500 hover:scale-105"
                        />
                      </div>
                    </div>
                    <div className="mt-4 text-center px-2 py-3 bg-green-800">
                      <h3 className="text-lg font-bold text-white">{name}</h3>
                      <p className="text-white font-medium text-sm">
                        {position}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
