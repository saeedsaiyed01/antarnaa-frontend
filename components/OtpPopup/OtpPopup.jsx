"use client";
import React, { useEffect } from "react";
import { verifyOtp } from "@/lib/api";
import toast from "react-hot-toast";

const Input = ({ label, type, name, value, onChange }) => (
  <div className="flex flex-col mb-4">
    <label className="text-sm font-semibold text-gray-700 mb-1">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 "
    />
  </div>
);

const OtpPopup = ({ isOpen, mobileNumber, onClose, onVerified }) => {
  const [formData, setFormData] = React.useState({
    otp: "",
  });
  const [timeLeft, setTimeLeft] = React.useState(30);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await verifyOtp({ number: mobileNumber, otp: formData.otp });
      toast.success("OTP verified");
      onVerified(); // notify parent to switch to login
      onClose(); // close OTP popup
    } catch (err) {
      toast.error("Invalid OTP");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="relative bg-white bg-opacity-90 p-6 rounded-xl shadow-xl max-w-md w-full mx-4 max-h-screen">
        <button
          className="absolute top-3 right-3 text-xl text-gray-600 hover:text-red-600"
          onClick={onClose}
          aria-label="Close"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-4 text-green-900 text-center">
          Verify OTP
        </h2>

        <p className="text-sm my-2">
          An OTP has been sent to the mobile number ({mobileNumber}){" "}
        </p>
        <form className="max-h-[70vh] overflow-y-auto" onSubmit={handleSubmit}>
          <Input
            label="OTP"
            type="text"
            name="otp"
            value={formData.otp}
            onChange={handleChange}
          />

          <p className="my-2">
            {timeLeft > 0 ? (
              <span>Resend OTP in </span>
            ) : (
              <button
                type="button"
                className="text-sm text-green-700 hover:underline max-w-[50%] md:max-w[75%]"
                onClick={() => setIsSignup(!isSignup)}
              >
                Resend OTP
              </button>
            )}
            {timeLeft > 0 && (
              <span className="text-green-700">0:{timeLeft}</span>
            )}
          </p>
          <button
            type="submit"
            className="px-2 md:px-4 whitespace-nowrap py-2 bg-green-800 text-white rounded-md hover:bg-green-70"
          >
            Verify
          </button>
        </form>
      </div>
    </div>
  );
};

export default OtpPopup;
