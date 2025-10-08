"use client";

import React, { useState, useRef, useEffect } from "react";
import { services } from "@/constants/services";
import { preparePayment, confirmBooking, getPercentageOfReferral, handleReferralCodeCount } from "@/lib/api";
import toast from "react-hot-toast";
import dayjs from "dayjs";
import LoginSignupPopup from "../LoginSignupPopup/LoginSignupPopup";
import useAuthStore from "@/store/authStore";
import { useDebounce } from 'use-debounce';

const BookingPopup = ({ isOpen, onClose }) => {
  const { token, isLoggedIn } = useAuthStore();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    age: "",
    gender: "",
    date: "",
    time: "",
    speciality: "",
    chiefComplaint: "",
  });
  const [referralCode, setReferralCode] = useState("");
  const [referralPercentage, setReferralPercentage] = useState(0);
  const [error, setError] = useState("");

  const [debouncedReferralCode] = useDebounce(referralCode, 500);

  const today = dayjs().format("YYYY-MM-DD");
  const maxDate = dayjs().add(7, "day").format("YYYY-MM-DD");
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const slotContainerRef = useRef(null);
  const [availableSlots, setAvailableSlots] = useState([]);

  useEffect(() => {
    if (!isOpen) return;

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [isOpen]);

  const generateTimeSlots = (fetchedSlots) => {
    const slots = [];
    if (fetchedSlots && Array.isArray(fetchedSlots)) {
      fetchedSlots.forEach((slot) => {
        const hour = parseInt(slot.split(":")[0], 10);
        slots.push(`${hour}:00 - ${hour + 1}:00`);
      });
    }
    return slots;
  };

  const fetchTimeSlots = async () => {
      const API_BASE = process.env.NEXT_PUBLIC_API_BASE;
      const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    // console.log("Fetching time slots with API", API_BASE);
    try {
      console.log("Token:", token);
      const response = await fetch(`${API_BASE}/auth/time-slots?timezone=${encodeURIComponent(userTimezone)}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (response.ok) {
        console.log("Fetched slots:", data.slots);
        const formattedSlots = generateTimeSlots(data.slots);
        setAvailableSlots(formattedSlots);
      } else {
        throw new Error(data.error || "Failed to fetch time slots");
      }
    } catch (error) {
      console.error("Error fetching time slots:", error);
      toast.error("Failed to fetch time slots");
    }
  };

  useEffect(() => {
    if (isOpen && isLoggedIn) {
      console.log("Fetching time slots...");
      fetchTimeSlots();
    }
  }, [isOpen, isLoggedIn]);

  useEffect(() => {
    if (!isOpen) {
      setAvailableSlots([]); // Reset slots when popup is closed
    }
  }, [isOpen]);

  const scrollSlots = (dir) => {
    if (!slotContainerRef.current) return;
    const scrollAmount = 150;
    slotContainerRef.current.scrollBy({
      left: dir === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleReferralCodeChange = (e) => {
    setReferralCode(e.target.value);
  };

  useEffect(() => {
    const validateReferralCode = async (code) => {
      if (code.length === 0) {
        setError("");
        setReferralPercentage(0);
        return;
      }

      const { discountPercentage, error } = await getPercentageOfReferral(code);
      if (error) {
        setReferralPercentage(0);
        setError(error); // Set error message if the referral code is invalid
      } else {
        setReferralPercentage(discountPercentage);
        setError(""); // Clear the error message if the referral code is valid
      }
    };

    if (debouncedReferralCode) {
      validateReferralCode(debouncedReferralCode);
    } else {
      setReferralPercentage(0);
      setError("");
    }
  }, [debouncedReferralCode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!isLoggedIn) return toast.error("Please login to proceed.");

      const baseAmount = ["Asia/Kolkata", "Asia/Calcutta"].includes(Intl.DateTimeFormat().resolvedOptions().timeZone) ? 49900 : 600; // ₹499 or $600
      console.log("Detected Timezone:", Intl.DateTimeFormat().resolvedOptions().timeZone);
      console.log("Base Amount:", baseAmount);
      const currency = ["Asia/Kolkata", "Asia/Calcutta"].includes(Intl.DateTimeFormat().resolvedOptions().timeZone) ? "INR" : "USD";
      const discountedAmount = baseAmount - (baseAmount * referralPercentage) / 100;
      const order = await preparePayment(discountedAmount, token);

      const options = {
        key: process.env.NEXT_PUBLIC_RZP_KEY,
        amount: order.amount,
        currency: currency,
        name: "Antarnaa",
        description: "Ayurvedic Consultation",
        order_id: order.id,
        handler: async (response) => {
          try {
            const verifyPayload = {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              details: formData,
            };
            await confirmBooking(verifyPayload, token);
            toast.success(`Booking confirmed! Price: ${currency === "INR" ? "₹" : "$"}${discountedAmount}`);
            onClose();
          } catch {
            toast.error("Payment verification failed");
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.number,
        },
        theme: { color: "#22c55e" },
      };
      if (referralCode) {
        await handleReferralCodeCount(referralCode, token);
      }
      new window.Razorpay(options).open();
    } catch {
      toast.error("Payment setup failed");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="relative bg-white p-6 md:p-8 rounded-xl w-full max-w-3xl mx-4 shadow-2xl overflow-y-auto max-h-[90vh]">
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-xl text-gray-600 hover:text-red-600"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-6 text-green-800 text-center">
          {isLoggedIn ? "Book Your Consultation" : "Login Required"}
        </h2>

        {!isLoggedIn ? (
          <>
            <LoginSignupPopup
              isOpen={true}
              onClose={() => {
                setShowLoginPopup(false);
                onClose(); // optional: close booking popup too
              }}
            />
          </>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { label: "Name", name: "name", type: "text" },
              { label: "Email", name: "email", type: "email" },
              { label: "Phone Number", name: "number", type: "tel" },
              { label: "Age", name: "age", type: "number" },
              { label: "Gender", name: "gender", type: "text" },
              {
                label: "Booking Date",
                name: "date",
                type: "date",
                min: today,
                max: maxDate,
                required: true,
              },
            ].map(({ label, name, type, min, max, required }) => (
              <div key={name}>
                <label
                  className="block text-sm font-medium text-gray-700 mb-1"
                  required
                >
                  {label}
                </label>

                {name === "gender" ? (
                  <select
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-600 focus:outline-none"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer not to say">Prefer Not to say</option>
                  </select>
                ) : name === "number" ? (
                  <div className="flex">
                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-600 text-sm">
                      +91
                    </span>
                    <input
                      type="tel"
                      name={name}
                      value={formData[name]}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-r-md focus:ring-2 focus:ring-green-600 focus:outline-none"
                      inputMode="numeric"
                      maxLength={10}
                      pattern="[0-9]{10}"
                    />
                  </div>
                ) : (
                  <input
                    type={type}
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    min={min}
                    max={max}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-600 focus:outline-none"
                  />
                )}
              </div>
            ))}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Speciality
              </label>
              <select
                name="speciality"
                value={formData.speciality}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-600 focus:outline-none"
              >
                <option value="">Select Speciality</option>
                {services.map((s) => (
                  <option key={s.speciality} value={s.speciality}>
                    {s.speciality}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Chief Complaint{" "}
                <span className="text-xs text-gray-500">(optional)</span>
              </label>
              <textarea
                name="chiefComplaint"
                value={formData.chiefComplaint}
                onChange={handleChange}
                rows={3}
                placeholder="e.g. fatigue, skin issue, stress"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-600 focus:outline-none"
              />
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Booking Time
              </label>

              {/* Scroll arrows */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    slotContainerRef.current?.scrollBy({
                      left: -200,
                      behavior: "smooth",
                    })
                  }
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  ←
                </button>

                <div
                  ref={slotContainerRef}
                  className="flex overflow-hidden gap-2 py-2 px-1 scroll-smooth no-scrollbar"
                >
                  {availableSlots.map((slot) => {
                    const startTime = slot.split(" - ")[0]; // e.g. "10:00"
                    const [hours, minutes] = startTime.split(":").map(Number);

                    const now = new Date();
                    const selectedDate = formData.date
                      ? dayjs(formData.date)
                      : dayjs(); // Date selected in the form
                    const slotDate = new Date(selectedDate); // Copy to modify time

                    slotDate.setHours(hours);
                    slotDate.setMinutes(minutes);
                    slotDate.setSeconds(0);
                    slotDate.setMilliseconds(0);

                    let disabled = false;

                    const isToday = dayjs(selectedDate).isSame(now, "day");
                    if (isToday) {
                      const twoHoursLater = new Date(
                        now.getTime() + 2 * 60 * 60 * 1000
                      ); // now + 2 hours
                      disabled = slotDate < twoHoursLater;
                    } else {
                      // On other days, no need to restrict
                      disabled = false;
                    }

                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() =>
                          !disabled && setFormData({ ...formData, time: slot })
                        }
                        disabled={disabled}
                        className={`px-4 py-2 rounded-md border min-w-fit ${
                          formData.time === slot
                            ? "bg-green-700 text-white"
                            : disabled
                            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    slotContainerRef.current?.scrollBy({
                      left: 200,
                      behavior: "smooth",
                    })
                  }
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  →
                </button>
              </div>
            </div>

            <p className="text-xs text-gray-500">
              Note: The consultation duration is 30 minutes within a 60-minute
              call window.
            </p>

            {/* Referral Code Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Referral Code (optional)
              </label>
              <input
                type="text"
                value={referralCode}
                onChange={handleReferralCodeChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-600 focus:outline-none"
                placeholder="Enter referral code"
              />
              {referralPercentage > 0 && (
                <p className="text-sm text-green-700 mt-2">
                  You will get a {referralPercentage}% discount!
                </p>
              )}
              {error && <p className="text-sm text-red-700 mt-2">{error}</p>}
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-green-700 text-white rounded-md hover:bg-green-800"
              >
                Proceed to Pay
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default BookingPopup;
