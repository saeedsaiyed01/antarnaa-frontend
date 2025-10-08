import React from "react";
import {
  FaMicrophone,
  FaVideo,
  FaPhoneSlash,
  FaUser,
  FaLeaf,
  FaRocket,
  FaInfoCircle,
} from "react-icons/fa";

const Hero = () => {
  return (
    <section className="relative min-h-[75vh] flex items-center bg-gradient-to-br from-green-50 to-white overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-yellow-100 opacity-60"></div>
      <div className="absolute bottom-20 left-40 w-40 h-40 rounded-full bg-green-100 opacity-70"></div>
      <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full border-8 border-yellow-300 opacity-20"></div>

      <div className="container mx-auto px-6 lg:px-12 py-12 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        {/* Left Column - Text Content */}
        <div className="lg:w-1/2 z-10">
          <div className="inline-block bg-yellow-200 px-4 py-1 rounded-full mb-4 shadow-sm">
            <div className="flex items-center">
              <FaLeaf className="text-green-700 mr-2" />
              <span className="font-semibold text-green">
                Holistic Wellness
              </span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-green mb-6 leading-tight">
            Your Health,{" "}
            <span className="relative">
              Our Priority
              <span className="absolute bottom-1 left-0 w-full h-3 bg-yellow-300 -z-10 opacity-60"></span>
            </span>
          </h1>

          <p className="text-xl font-medium text-gray-800 mb-10 max-w-xl">
            At Antarnaa, we connect you with certified Ayurvedic practitioners
            who craft personalized journeys to holistic wellness through
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-6 mb-10">
            <button className="border-green border-2 cursor-pointer group px-8 py-4 bg-green text-white hover:text-green font-bold rounded-full shadow-lg hover:bg-white transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl relative overflow-hidden text-lg">
              <span className="relative z-10 flex items-center">
                <FaRocket className="mr-2" size={20} /> Get Started
              </span>
            </button>
            <button className="cursor-pointer px-8 py-4 bg-white text-green hover:text-white hover:bg-green border-2 border-green font-bold rounded-full shadow-md transition-all duration-300 transform hover:-translate-y-1 text-lg">
              <span className="flex items-center">
                <FaInfoCircle className="mr-2" size={20} /> Learn More
              </span>
            </button>
          </div>
        </div>

        {/* Right Column - Visual Element */}
        <div className="lg:w-1/2 relative z-10">
          <div className="relative bg-white rounded-xl shadow-2xl p-8 border-l-4 border-yellow-400 transform hover:scale-105 transition-transform duration-500">
            {/* Yellow accent corner */}
            <div className="absolute -top-3 -right-3 w-20 h-20 bg-yellow-300 rounded-lg -z-10 transform rotate-12"></div>

            {/* Card Content */}
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-green mb-2">
                Connect with Experts
              </h3>
              <p className="text-gray-600">
                Your personalized consultation is just a click away
              </p>
            </div>

            {/* Calling Interface */}
            <div className="flex flex-col space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg border border-green-100">
                <div className="bg-green-100 p-3 rounded-full">
                  <FaUser className="text-green" size={34} />
                </div>
                <div>
                  <span className="text-xl font-bold text-gray-900">
                    Dr. Ayurveda
                  </span>
                  <p className="text-green-700">Calling...</p>
                </div>
              </div>

              <div className="flex justify-evenly pt-2">
                <div className="bg-green-200 p-4 rounded-full cursor-pointer hover:bg-green-300 transition-colors">
                  <FaMicrophone className="text-green" size={24} />
                </div>
                <div className="bg-green-200 p-4 rounded-full cursor-pointer hover:bg-green-300 transition-colors">
                  <FaVideo className="text-green" size={24} />
                </div>
                <div className="bg-red-200 p-4 rounded-full cursor-pointer hover:bg-red-300 transition-colors">
                  <FaPhoneSlash className="text-red-700" size={24} />
                </div>
              </div>

              <div className="text-center mt-2">
                <span className="text-sm text-gray-500">Duration: 05:24</span>
              </div>
            </div>
          </div>

          {/* Yellow accent circle */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full border-8 border-yellow-300 opacity-40 -z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
