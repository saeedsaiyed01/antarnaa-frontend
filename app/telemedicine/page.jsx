"use client";
import { useState, useEffect } from "react";
import { services } from "@/constants/services";
import Hero from "@/components/telemedicine/Hero";
import VisitOurBlog from "@/components/telemedicine/VisitOurBlog";
import BookingPopup from "@/components/BookingPopup/BookingPopup"; // ✅ Adjust path if needed
import { links } from "@/constants/links";
import styles from "./tele.module.css";

const steps = [
  { image: "/images/telemed/how/1.png", text: "Select a speciality" },
  { image: "/images/telemed/how/2.png", text: "Schedule an Appointment" },
  {
    image: "/images/telemed/how/3.png",
    text: "Consult with a doctor live from any device",
  },
  {
    image: "/images/telemed/how/4.png",
    text: "Medicines delivered at your door step",
  },
];

const page = () => {
  const [showBooking, setShowBooking] = useState(false);

  const handleBookingSubmit = async (formData) => {
    // Here you'd normally call your backend to POST /book/prepare
    // and then open Razorpay checkout if successful
    // For now we just close modal
    setShowBooking(false);
  };

  return (
    <>
      <Hero onBookClick={() => setShowBooking(true)} />

      <BookingPopup
        isOpen={showBooking}
        onClose={() => setShowBooking(false)}
        onSubmit={handleBookingSubmit}
      />

      <section className={`md:py-16 pt-12 bg-white ${styles.mobileGradient}`}>
        <div className="container mx-auto px-4">
          <h1 className="heading mb-8 md:mb-8 text-center text-green font-semibold">
            How It Works?
          </h1>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 justify-around items-center">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center">
                <img
                  src={step.image}
                  alt={`Step ${index + 1}`}
                  className="md:w-24 md:h-24 h-20 w-20 object-contain mb-2"
                />
                <p className="text-center text-green max-w-40">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section className="pt-16 pb-8 md:py-16 md:pt-6 bg-gradient-to-t from-emerald-50 to-transparent">
        <div className="container">
          <h1 className="heading mb-2 text-center text-green font-semibold">
            Select a Doctor's Specialty
          </h1>
          <p className="text-green text-lg text-center mb-8">
            Browse through a range of Ayurvedic specialties to begin your
            healing journey.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="rounded-2xl cursor-pointer bg-gray p-8 flex flex-col group items-center justify-center text-center transform transition duration-300 hover:bg-green hover:text-offwhite"
              >
                <div className="mb-4 text-green-700 group-hover:text-green-500">
                  {service.icon}
                </div>
                <h3 className="font-bold text-2xl text-green group-hover:text-offwhite mb-2">
                  {service.speciality}
                </h3>
                <p className="text-green group-hover:text-offwhite">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8 md:hidden py-4 md:py-0">
            <button
              onClick={() => setShowBooking(true)}
              className="inline-block text-lg bg-green-900 hover:bg-green-700 text-white py-2 md:py-3 px-6 font-medium rounded-full transition-colors duration-300"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Blog */}
      <VisitOurBlog />

      {/* CTA with booking trigger */}
      <section className="md:py-20 py-14 bg-gradient-to-r from-green-50 to-transparent">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0">
            <h2 className="md:text-5xl text-3xl text-center md:text-left font-semibold text-green">
              Still ignoring your <br className="md:hidden" /> health{" "}
              <br className="hidden md:flex" /> concerns?
            </h2>
            <p className="mt-4 md:text-lg text-center md:text-left text-md text-green">
              Consult India’s top Ayurvedic <br className="md:hidden" /> doctors
              online today.
            </p>
          </div>
          <div className="pt-6 md:pt-0">
            <button
              onClick={() => setShowBooking(true)}
              className="inline-block text-lg bg-green-900 hover:bg-green-700 text-white py-2 md:py-3 px-6 font-medium rounded-full transition-colors duration-300"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default page;
