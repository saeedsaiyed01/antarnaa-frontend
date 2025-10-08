import Team from "@/components/about/Team";
import React from "react";

// Offer data array for "What We Offer" section
const offerData = [
  {
    image: "/images/about/what/1.png",
    title: "Online Ayurvedic Consultations",
    desc: "(with experienced doctors)",
  },
  {
    image: "/images/about/what/2.png",
    title: "Diagnostic Tool",
    desc: "(first in the industry)",
  },
  {
    image: "/images/about/what/3.png",
    title: "Authentic Ayurvedic Medicines",
    desc: "(coming soon)",
  },
  {
    image: "/images/about/what/4.png",
    title: "Luxury Wellness Retreats",
    desc: "(coming soon)",
  },
];

// New team data array for "Meet Our Team" section

const AboutPage = () => {
  return (
    <>
      {/* New first section */}
      <section className="md:mt-0 mt-10 flex bg-gradient-to-r from-transparent to-emerald-50 py-16 px-4 min-h-[72vh] items-center">
        <div className="container mx-auto flex flex-col md:flex-row items-center">
          <div className="md:w-1/2">
            <h1 className="heading md:text-left text-center font-semibold text-green mb-4">
              "Ayurveda, the way it was meant to be."
            </h1>
            <p className="text-lg md:text-left text-center text-green leading-relaxed">
              At Antarnaa Ayurveda, our vision is simple but powerful: to bring
              the healing power of authentic Ayurveda into every home. We are
              not a product-pushing brand—we are a care-first ecosystem,
              blending classical knowledge with modern technology to offer
              holistic Ayurvedic healing.
            </p>
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0 flex justify-center">
            <img
              src="/images/about/1.png"
              alt="Ayurveda"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* New Our Purpose section with title on top */}
      <section className="md:py-12 pt-10">
        <div className="container mx-auto">
          <h2 className="md:hidden heading font-semibold text-green mb-2 text-center md:text-left">
            Our Vision
          </h2>
          {/* <h3 className="md:hidden text-2xl md:text-3xl text-green mt-8 md:text-left text-center">
            Healing Over Hustling
          </h3> */}
          <p className="md:hidden mt-4 mb-6 text-lg md:w-[90%] leading-relaxed md:text-left text-center">
            A space where authentic healing is valued above all, and trust is
            the foundation of every interaction. Rooted in the timeless wisdom
            of Ayurveda, we are committed to accurate diagnosis with our
            exclusive <span className="">diagnosis tool</span>, authentic
            treatment, and ethical care. Every step is dedicated to nurturing
            true well-being with sincerity and integrity, creating an
            environment where individuals feel genuinely supported on their
            journey to health and balance.
          </p>
          <div className="flex jusitfy-between flex-col md:flex-row items-center">
            <div className="md:w-1/2 flex justify-between">
              <img
                src="/images/about/2.png"
                alt="Our Purpose"
                className="object-contain"
              />
            </div>
            <div className="md:w-1/2 flex flex-col mt-8 md:mt-0 gap-4">
              <h2 className="hidden md:flex heading font-semibold text-green md:mb-8 text-center md:text-left  ml-5">
                Our Vision
              </h2>
              <p className="hidden md:flex flex-col text-lg md:w-[90%] ml-6 leading-relaxed md:text-left text-center">
                A space where authentic healing is valued above all, and trust
                is the foundation of every interaction. Rooted in the timeless
                wisdom of Ayurveda, we are committed to accurate diagnosis with
                our exclusive diagnosis tool, authentic treatment, and ethical
                care. Every step is dedicated to nurturing true well-being with
                sincerity and integrity, creating an environment where
                individuals feel genuinely supported on their journey to
                health and balance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* New What We Offer section with data loop and shortened box height on desktop */}
      <section className="md:pb-16 md:pt-6 py-4 pb-12 px-4">
        <div className="container mx-auto">
          <h2 className="heading font-semibold text-green mb-14 text-center">
            What We Offer
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {offerData.map((offer, index) => (
              <div
                key={index}
                className="bg-[#f5f6f5] rounded-xl p-4 md:py-10 w-full md:w-4/5 mx-auto hover:bg-[#C9DCCE] transition-colors"
              >
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="object-contain mx-auto mb-4"
                />
                <h4 className="text-xl font-semibold text-green text-center">
                  {offer.title}
                </h4>
                <p className="text-sm text-green text-center mt-2">
                  {offer.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Trust Rebuilding Section */}
      <section className="md:py-20 py-10 bg-gradient-to-r from-green-100 to-transparent">
        <div className="container mx-auto text-center">
          <p className="text-lg mx-auto max-w-[90%] md:max-w-[85%]">
            We aim to rebuild trust in Ayurveda—not through commercial promises,
            but through genuine, root-cause care. Our goal is to make Ayurveda
            the first choice for families seeking natural & side-effect-free
            healing.
          </p>
        </div>
      </section>

      {/* New Meet Our Team section */}
      <Team />
    </>
  );
};

export default AboutPage;
