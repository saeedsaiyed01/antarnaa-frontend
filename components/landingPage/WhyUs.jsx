"use client";
import React, { useState } from "react";
import {
  FaClock,
  FaUserMd,
  FaHeart,
  FaDollarSign,
  FaLock,
} from "react-icons/fa";
import styles from "./WhyUs.module.css";
import Link from "next/link";
import { links } from "@/constants/links";
import BookingPopup from "../BookingPopup/BookingPopup";

const highlights = [
  {
    icon: <FaClock size={30} />,
    title: "General Wellness",
    description:
      "Comprehensive Ayurvedic health assessments to detect imbalances early and restore overall well-being naturally.",
    iconBg: "bg-green-800",
    textColor: "text-green-800",
    image: "/images/whyus/general.png",
  },
  {
    icon: <FaUserMd size={30} />,
    title: "Skin & Hair",
    description:
      "Ayurvedic treatments for skin and hair concerns, including acne, eczema, pigmentation, and chronic hair fall—using natural herbs and holistic healing.",
    iconBg: "bg-green-800",
    textColor: "text-green-800",
    image: "/images/whyus/skin.png",
  },
  {
    icon: <FaHeart size={30} />,
    title: "Sexual Wellness",
    description:
      "Revitalize your intimate health with personalized Ayurvedic treatments for hormonal balance, stamina, and overall well-being.",
    iconBg: "bg-green-800",
    textColor: "text-green-800",
    image: "/images/whyus/sexual.png",
  },
  {
    icon: <FaDollarSign size={30} />,
    title: "Diabetes and Lifestyle Disorders",
    description:
      "Manage and control diabetes naturally with Ayurvedic herbs, diet, and lifestyle guidance for long-term wellness.",
    iconBg: "bg-green-800",
    textColor: "text-green-800",
    image: "/images/whyus/diabetes.png",
  },
  {
    icon: <FaLock size={30} />,
    title: "Women's Health",
    description:
      "Holistic Ayurvedic care for menstrual health, PCOS, pregnancy, and menopause management.",
    iconBg: "bg-green-800",
    textColor: "text-green-800",
    image: "/images/whyus/womens.png",
  },
  {
    title: "Bone & Joint",
    description:
      "Holistic Ayurvedic care for menstrual health, PCOS, pregnancy, and menopause management.",
    iconBg: "bg-green-800",
    textColor: "text-green-800",
    image: "/images/whyus/bone.png",
  },
  {
    title: "Gut, Breath and Nutrition Care",
    description:
      "Holistic Ayurvedic care for menstrual health, PCOS, pregnancy, and menopause management.",
    iconBg: "bg-green-800",
    textColor: "text-green-800",
    image: "/images/whyus/gut.png",
  },
];

const WhyUs = () => {
  const [showBooking, setShowBooking] = useState(false);

  const handleBookingSubmit = async (formData) => {
    // Here you'd normally call your backend to POST /book/prepare
    // and then open Razorpay checkout if successful
    // For now we just close modal
    setShowBooking(false);
  };
  return (
    <section className="py-12 md:pt-18 bg-gradient-to-b from-green-50 to-white">
      <div className="container mx-auto px-6">
        <h2 className="font-semibold heading text-center text-green mb-8 md:leading-14">
          Holistic Ayurvedic Care <br /> for You & Your Family
        </h2>
        <p className="text-lg text-center max-w-xl mx-auto mb-8">
          From precise diagnosis to personalized healing, we combine ancient
          wisdom with modern solutions to restore balance and well-being.
        </p>
      </div>

      <div className="mb-10 text-center">
        <button
          onClick={() => setShowBooking(true)}
          className="inline-block text-lg bg-green-900 hover:bg-green-700 text-white py-2 md:py-3 px-6 font-medium rounded-full transition-colors duration-300"
        >
          Book Consultation
        </button>
      </div>
      {/* Marquee Container for Highlights */}
      <div className="overflow-hidden relative">
        <div
          className={`flex gap-4 ${styles.animateMarquee}`} // removed gap-4 for continuous roll
          style={{ whiteSpace: "nowrap" }}
        >
          {highlights.concat(highlights).map((item, index) => (
            <div
              key={index}
              className="relative w-72 h-72 rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl flex-shrink-0"
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-white text-md font-bold">{item.title}</h3>
              </div>
            </div>
          ))}
          {highlights.concat(highlights).map((item, index) => (
            <div
              key={index}
              className="relative w-72 h-72 rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl flex-shrink-0"
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-white text-xl font-bold">{item.title}</h3>
              </div>
            </div>
          ))}
          {highlights.concat(highlights).map((item, index) => (
            <div
              key={index}
              className="relative w-72 h-72 rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl flex-shrink-0"
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-white text-xl font-bold">{item.title}</h3>
              </div>
            </div>
          ))}
          {highlights.concat(highlights).map((item, index) => (
            <div
              key={index}
              className="relative w-72 h-72 rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl flex-shrink-0"
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-white text-xl font-bold">{item.title}</h3>
              </div>
            </div>
          ))}
          {highlights.concat(highlights).map((item, index) => (
            <div
              key={index}
              className="relative w-72 h-72 rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl flex-shrink-0"
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-white text-xl font-bold">{item.title}</h3>
              </div>
            </div>
          ))}
          {highlights.concat(highlights).map((item, index) => (
            <div
              key={index}
              className="relative w-72 h-72 rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl flex-shrink-0"
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-white text-xl font-bold">{item.title}</h3>
              </div>
            </div>
          ))}
          {highlights.concat(highlights).map((item, index) => (
            <div
              key={index}
              className="relative w-72 h-72 rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl flex-shrink-0"
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-white text-xl font-bold">{item.title}</h3>
              </div>
            </div>
          ))}
          {highlights.concat(highlights).map((item, index) => (
            <div
              key={index}
              className="relative w-72 h-72 rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl flex-shrink-0"
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-white text-xl font-bold">{item.title}</h3>
              </div>
            </div>
          ))}
          {highlights.concat(highlights).map((item, index) => (
            <div
              key={index}
              className="relative w-72 h-72 rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl flex-shrink-0"
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-white text-xl font-bold">{item.title}</h3>
              </div>
            </div>
          ))}
          {highlights.concat(highlights).map((item, index) => (
            <div
              key={index}
              className="relative w-72 h-72 rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl flex-shrink-0"
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-white text-xl font-bold">{item.title}</h3>
              </div>
            </div>
          ))}
          {highlights.concat(highlights).map((item, index) => (
            <div
              key={index}
              className="relative w-72 h-72 rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl flex-shrink-0"
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-white text-xl font-bold">{item.title}</h3>
              </div>
            </div>
          ))}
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

export default WhyUs;
