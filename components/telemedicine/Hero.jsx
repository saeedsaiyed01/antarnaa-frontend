import React from "react";

const Hero = ({ onBookClick }) => {
  return (
    <section className="pb-2 relative md:h-[100vh] w-full overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="mt-14 md:mt-0 w-full h-[42vh] object-cover md:absolute md:top-0 md:left-0 md:h-full"
      >
        <source src="/videos/telemedicine-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="mb-12 flex flex-col items-center md:items-baseline bg-white/80 rounded-4xl px-2 mx-4 md:mx-0 md:px-14 md:py-14 md:max-w-[48vw] mt-2 pt-12 md:mt-0 md:absolute md:top-[44vh] md:right-1/12 md:transform md:-translate-y-1/2">
        <h1 className="text-center md:text-left heading font-semibold text-green">
          Connect with Leading Ayurvedic Doctors — Anytime, Anywhere
        </h1>
        <p className="text-center md:text-left text-lg md:text-xl text-black mt-6 mb-8 md:my-8">
          Receive personalized care from certified Ayurvedic specialists through
          secure <br className="md:hidden" /> video{" "}
           calls, all from the{" "}
          <br className="md:hidden" /> comfort of your home.
        </p>
        <button
          onClick={onBookClick}
          className="inline-block text-lg bg-green-900 hover:bg-green-700 text-white py-2 md:py-3 px-6 font-medium rounded-full transition-colors duration-300"
        >
          Book Consultation @ <span className="font-bold text-green-300">₹499</span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
