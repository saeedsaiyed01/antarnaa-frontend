"use client";
import React, { useEffect, useRef, useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Link from "next/link";
import { links } from "@/constants/links";
import BookingPopup from "../BookingPopup/BookingPopup";

const doctorsData = [
  {
    id: 1,
    name: "Dr. Dhruv Kumar",
    exp: 30,
    specialty: "Ayurvedic Nutrition & Diet Planning",
    image: "/images/doctors/dhruv.webp",
  },
  {
    id: 2,
    name: "Dr. Pratibha Taneja",
    exp: 5,
    specialty: "Ayurvedic Nutrition & Diet Planning",
    image: "/images/doctors/pratibha.webp",
  },
  {
    id: 3,
    name: "Dr. Neha Chetal",
    exp: 4,
    specialty: "Ayurvedic Nutrition & Diet Planning",
    image: "/images/doctors/neha.webp",
  },
  {
    id: 4,
    name: "Dr. Amritpal Singh",
    exp: 35,
    specialty: "Ayurvedic Nutrition & Diet Planning",
    image: "/images/doctors/gill.webp",
  },
  {
    id: 5,
    name: "Dr. Loveshikha",
    exp: 8,
    specialty: "Ayurvedic Nutrition & Diet Planning",
    image: "/images/doctors/loveshikha.webp",
  },
  {
    id: 6,
    name: "Dr. Shrey Sharma",
    exp: 14,
    specialty: "Ayurvedic Nutrition & Diet Planning",
    image: "/images/doctors/shrey.webp",
  },
];

const Doctors = () => {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isAnimating, setIsAnimating] = React.useState(false);
  const [isPaused, setIsPaused] = React.useState(false);
  const [showBooking, setShowBooking] = useState(false);
  const handleBookingSubmit = async (formData) => {
    // Here you'd normally call your backend to POST /book/prepare
    // and then open Razorpay checkout if successful
    // For now we just close modal
    setShowBooking(false);
  };
  const sliderRef = useRef(null);
  const total = doctorsData.length;

  // Get indices with wraparound
  const prevIndex = (currentIndex - 1 + total) % total;
  const nextIndex = (currentIndex + 1) % total;
  const secondPrevIndex = (currentIndex - 2 + total) % total;
  const secondNextIndex = (currentIndex + 2) % total;

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % total);
    setTimeout(() => setIsAnimating(false), 500);
  };

  // Auto advance slides every 2 seconds
  // useEffect(() => {
  //   if (isPaused) return;

  //   const interval = setInterval(() => {
  //     if (!isAnimating && !isPaused) {
  //       handleNext();
  //     }
  //   }, 2000);

  //   return () => clearInterval(interval);
  // }, [currentIndex, isAnimating, isPaused]);

  // Pause rotation on user interaction and resume after delay
  const pauseAutoAdvance = () => {
    setIsPaused(true);
    // Resume auto-rotation after 5 seconds of inactivity
    const timeout = setTimeout(() => setIsPaused(false), 5000);
    return () => clearTimeout(timeout);
  };

  // Update the click handlers to pause rotation
  const handlePrevWithPause = () => {
    pauseAutoAdvance();
    handlePrev();
  };

  const handleNextWithPause = () => {
    pauseAutoAdvance();
    handleNext();
  };

  // Add keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        pauseAutoAdvance();
        handlePrev();
      }
      if (e.key === "ArrowRight") {
        pauseAutoAdvance();
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, isAnimating]);

  return (
    <section className="pb-14 md:pb-22 pt-12 bg-white">
      <div className="container mx-auto md:px-6">
        <div className="text-center mb-10 px-4 md:px-12">
          <h2 className="heading font-semibold text-[#112a19]">
            Meet Our <br className="md:hidden" /> Dedicated Experts
          </h2>
          <p className="text-lg mt-4">
            Highly skilled and passionate professionals ready to care for you
          </p>
        </div>

        <div
          ref={sliderRef}
          className="relative flex justify-center items-center w-full py-8 overflow-visible"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setTimeout(() => setIsPaused(false), 5000)}
        >
          <button
            onClick={handlePrevWithPause}
            className="absolute cursor-pointer left-0 md:left-4 lg:left-12 z-30 text-3xl md:text-4xl text-gray-500 hover:text-green-800 transition-all duration-300 hover:scale-110 rounded-full bg-white/70 p-1 md:p-2 backdrop-blur-sm"
            aria-label="Previous doctor"
          >
            <IoIosArrowBack />
          </button>

          <div className="flex items-center justify-center min-h-[350px] md:h-[550px] w-full">
            {/* Previous doctor - mobile version (smaller) */}
            <div
              className="block md:hidden absolute left-12 transform -translate-x-1/2 scale-60 opacity-70 z-10 transition-all duration-500 cursor-pointer"
              onClick={handlePrevWithPause}
            >
              <div className="relative overflow-hidden flex flex-col items-center rounded-xl shadow-md bg-white">
                <img
                  src={doctorsData[prevIndex].image}
                  alt={doctorsData[prevIndex].name}
                  className="w-16 h-16 md:w-64 md:h-64 object-contain rounded-lg"
                />
              </div>
            </div>

            {/* Previous doctor - desktop version */}
            <div
              className="hidden md:block absolute left-1/3 transform -translate-x-[220px] scale-75 opacity-80 hover:opacity-95 transition-all duration-500 cursor-pointer hover:scale-80"
              onClick={handlePrevWithPause}
            >
              <div className="relative overflow-hidden rounded-xl shadow-md bg-gradient-to-t from-green-200/50 to-transparent w-64 h-80">
                <img
                  src={doctorsData[prevIndex].image}
                  alt={doctorsData[prevIndex].name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute bottom-0 left-0 w-full p-3 bg-white/80 backdrop-blur-sm">
                  <h3 className="text-lg font-semibold">
                    {doctorsData[prevIndex].name}
                  </h3>
                </div>
              </div>
            </div>

            {/* Current doctor */}
            <div
              className={`flex flex-col bg-white items-center z-20 transition-all duration-500 w-full max-w-md md:max-w-lg ${
                isAnimating ? "scale-95" : "scale-100"
              }`}
            >
              <div className="relative overflow-hidden rounded-xl w-full h-[400px] md:h-[500px] bg-gradient-to-t from-green-900/60 to-transparent">
                {/* Full screen image */}
                <img
                  src={doctorsData[currentIndex].image}
                  alt={doctorsData[currentIndex].name}
                  className={`w-full h-full object-contain object-top ${
                    currentIndex === 3 && `transform scale-[1.1] object-cover`
                  }`}
                />
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-4/5 p-6 bg-white/85 rounded-2xl shadow-xl backdrop-blur-xs">
                  <div className="text-center">
                    <h3 className="text-2xl md:text-3xl font-semibold text-green">
                      {doctorsData[currentIndex].name}
                    </h3>
                    <div className="flex items-center bottom-2 justify-center gap-2 my-1">
                      <span className="px-3 py-1 bg-green-800 rounded-full text-xs font-medium text-white">
                        {doctorsData[currentIndex].exp} Years of Experience
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Next doctor - desktop version */}
            <div
              className="hidden md:block absolute right-1/3 transform translate-x-[220px] scale-75 opacity-80 hover:opacity-95 transition-all duration-500 cursor-pointer hover:scale-80"
              onClick={handleNextWithPause}
            >
              <div className="relative overflow-hidden rounded-xl shadow-md bg-white bg-gradient-to-t from-green-200/50 to-transparent w-64 h-80">
                <img
                  src={doctorsData[nextIndex].image}
                  alt={doctorsData[nextIndex].name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute bottom-0 left-0 w-full p-3 bg-white/80 backdrop-blur-sm">
                  <h3 className="text-lg font-semibold">
                    {doctorsData[nextIndex].name}
                  </h3>
                </div>
              </div>
            </div>

            {/* Next doctor - mobile version (smaller) */}
            <div
              className="block md:hidden absolute right-12 transform translate-x-1/2 scale-60 opacity-70 z-10 transition-all duration-500 cursor-pointer"
              onClick={handleNextWithPause}
            >
              <div className="relative overflow-hidden flex flex-col items-center rounded-xl shadow-md bg-white">
                <img
                  src={doctorsData[nextIndex].image}
                  alt={doctorsData[nextIndex].name}
                  className="w-16 h-16 md:w-64 md:h-64 object-contain rounded-lg"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleNextWithPause}
            className="absolute cursor-pointer right-0 md:right-4 lg:right-12 z-30 text-3xl md:text-4xl text-gray-500 hover:text-green-800 transition-all duration-300 hover:scale-110 rounded-full bg-white/70 p-1 md:p-2 backdrop-blur-sm"
            aria-label="Next doctor"
          >
            <IoIosArrowForward />
          </button>
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center mt-4 space-x-2">
          {doctorsData.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                pauseAutoAdvance();
                setIsAnimating(true);
                setCurrentIndex(index);
                setTimeout(() => setIsAnimating(false), 500);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-green-700 w-6"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Go to doctor ${index + 1}`}
            />
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => setShowBooking(true)}
            className="inline-block text-lg bg-green-900 hover:bg-green-700 text-white py-2 md:py-3 px-6 font-medium rounded-full transition-colors duration-300"
          >
            Book Consultation
          </button>
        </div>
      </div>
      <BookingPopup
        isOpen={showBooking}
        onClose={() => setShowBooking(false)}
        onSubmit={handleBookingSubmit}
      />
    </section>
  );
};

export default Doctors;
