"use client";
import BookingPopup from "@/components/BookingPopup/BookingPopup";
import React, { useState } from "react";
import Link from "next/link";
import { links } from "@/constants/links";

const Hero = () => {
  const [showBooking, setShowBooking] = useState(false);

  const handleBookingSubmit = async (formData) => {
    // Here you'd normally call your backend to POST /book/prepare
    // and then open Razorpay checkout if successful
    // For now we just close modal
    setShowBooking(false);
  };

  console.log("Detected Timezone:", Intl.DateTimeFormat().resolvedOptions().timeZone);

  return (
    <section className=" relative md:h-[100vh] w-full overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="mt-14 md:mt-0 w-full h-[42vh] object-cover md:absolute md:top-0 md:left-0 md:h-full"
      >
        <source src="/videos/home-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div
        className="mb-12 flex flex-col items-center md:items-baseline bg-white/80 rounded-4xl
                   px-2 mx-4 md:mx-0 md:px-14 md:py-14 md:max-w-[48vw]
                   mt-4 pt-12 md:mt-0 md:absolute md:top-[44vh] md:left-1/12 md:transform md:-translate-y-1/2"
      >
        <h1 className="text-center md:text-left heading font-semibold text-green">
          Consult Top Ayurvedic Doctors, Anytime, Anywhere
        </h1>
        <p className="text-center md:text-left text-lg md:text-xl text-black mt-6 mb-8 md:my-8">
          Get personalized care from certified specialists via secure video{" "}
          calls right from the <br className="md:hidden" /> comfort of your
          home.
        </p>
        <button
          onClick={() => setShowBooking(true)}
          className="inline-block text-lg bg-green-900 hover:bg-green-700 text-white py-2 md:py-3 px-6 font-medium rounded-full transition-colors duration-300"
        >
          Book Consultation @
          <span className="font-bold text-green-300">
            {['Asia/Kolkata', 'Asia/Calcutta'].includes(Intl.DateTimeFormat().resolvedOptions().timeZone) ? "₹499" : "$39"}
          </span>
        </button>
      </div>
      <BookingPopup
        isOpen={showBooking}
        onClose={() => setShowBooking(false)}
        onSubmit={handleBookingSubmit}
      />
    </section>
  );
};

export default Hero;
