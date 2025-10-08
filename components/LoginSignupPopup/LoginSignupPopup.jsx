"use client";

import React, { useState, useEffect } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import OtpPopup from "@/components/OtpPopup/OtpPopup";
import ForgotPasswordPopup from "@/components/ForgotPasswordPopup/ForgotPassword";
import { loginUser, signupUser } from "@/lib/api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import useAuthStore from "@/store/authStore";

const Input = ({
  label,
  type,
  name,
  value,
  onChange,
  isError,
  showToggle,
  isVisible,
  onToggle,
}) => (
  <div className="flex flex-col mb-4 relative">
    <label className="text-sm font-semibold text-gray-700 mb-1">{label}</label>
    <input
      type={showToggle ? (isVisible ? "text" : "password") : type}
      name={name}
      value={value}
      onChange={onChange}
      className={`px-4 py-2 border rounded-lg focus:outline-none ${
        isError
          ? "border-red-500 focus:border-red-500"
          : "border-gray-300 focus:border-green-600"
      }`}
    />
    {showToggle && (
      <button
        type="button"
        onClick={onToggle}
        className="absolute right-3 top-9 text-gray-500 text-sm"
      >
        {isVisible ? <FaEyeSlash /> : <FaEye />}
      </button>
    )}
  </div>
);

const LoginSignupPopup = ({ isOpen, onClose, mode }) => {
  const [isSignup, setIsSignup] = useState(true);
  const [isOtpPopup, setIsOtpPopup] = useState(false);
  const [isForgotPopup, setIsForgotPopup] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const { setToken } = useAuthStore();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    number: "",
    countryCode: "91", // Default to India
    dob: "",
    gender: "",
    password: "",
  });

  useEffect(() => {
    setIsSignup(mode === "signup");
  }, [mode]);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((f) => ({ ...f, [name]: value }));
  };

  const handlePhoneChange = (phone, country) => {
    setFormData((f) => ({
      ...f,
      number: phone.slice(country.dialCode.length),
      countryCode: `+${country.dialCode}`,
    }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!isChecked)
      return toast.error("Please agree to the terms and privacy policy");
    try {
      await signupUser(formData);
      setIsOtpPopup(true);
    } catch {
      toast.error("Signup failed");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(formData);
      setToken(res.token);
      onClose();
    } catch (err) {
      console.log(err);
      toast.error("Login failed");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="relative bg-white bg-opacity-90 p-6 rounded-xl shadow-xl max-w-md w-full mx-4 max-h-screen">
        <button
          className="absolute top-3 right-3 text-xl text-gray-600 hover:text-red-600"
          onClick={onClose}
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-4 text-green-900 text-center">
          {isSignup ? "Create an Account" : "Login to Your Account"}
        </h2>

        <form
          className="max-h-[70vh] overflow-y-auto"
          onSubmit={isSignup ? handleSignup : handleLogin}
        >
          {isSignup && (
            <>
              <Input
                label="Name"
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
              />
              <Input
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              <div className="flex flex-col mb-4">
                <label className="text-sm font-semibold text-gray-700 mb-1">
                  Phone Number
                </label>
                <PhoneInput
                  country={"in"}
                  value={`${formData.countryCode}${formData.number}`}
                  onChange={handlePhoneChange}
                  inputClass="!border-0 !outline-none !bg-transparent"
                  containerClass="!py-[2.5px] !w-full !border !border-gray-300 !rounded-lg focus-within:!border-green-600 !bg-white"
                  buttonClass="!border-0 !bg-transparent !px-2"
                  dropdownClass="!bg-white !border !border-gray-300 !shadow-lg !rounded-lg"
                />
              </div>

              <Input
                label="DOB"
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
              />
              <div className="w-full mb-4">
                <label className="text-sm font-semibold text-gray-700 mb-1">
                  Gender
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full text-sm px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="prefer_not_to_say">Prefer not to say</option>
                </select>
              </div>
            </>
          )}

          {!isSignup && (
            <div className="flex flex-col mb-4">
              <label className="text-sm font-semibold text-gray-700 mb-1">
                Phone Number
              </label>
              <PhoneInput
                country={"in"}
                value={`${formData.countryCode}${formData.number}`}
                onChange={handlePhoneChange}
                inputClass="!border-0 !outline-none !bg-transparent"
                containerClass="!py-[2.5px] !w-full !border !border-gray-300 !rounded-lg focus-within:!border-green-600 !bg-white"
                buttonClass="!border-0 !bg-transparent !px-2"
                dropdownClass="!bg-white !border !border-gray-300 !shadow-lg !rounded-lg"
              />
            </div>
          )}

          <Input
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            showToggle
            isVisible={showPassword}
            onToggle={() => setShowPassword(!showPassword)}
          />

          {isSignup && (
            <label className="flex items-center space-x-2 cursor-pointer mb-4">
              <input
                required
                type="checkbox"
                checked={isChecked}
                onChange={() => setIsChecked(!isChecked)}
                className="form-checkbox h-4 w-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">
                By signing up you agree to our{" "}
                <a className="text-green-700" href="/terms">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a className="text-green-700" href="/privacy">
                  Privacy Policy
                </a>
              </span>
            </label>
          )}

          {/* Links Row */}
          <div className="flex justify-between items-center text-xs text-green-700 underline mb-3">
            <button
              type="button"
              className="hover:text-green-800 transition"
              onClick={() => setIsSignup(!isSignup)}
            >
              {isSignup
                ? "Already have an account? Login"
                : "New user? Sign up"}
            </button>

            {!isSignup && (
              <button
                type="button"
                className="hover:text-green-800 transition"
                onClick={() => setIsForgotPopup(true)}
              >
                Forgot Password?
              </button>
            )}
          </div>

          {/* Rounded Buttons Row */}
          <div className="flex justify-center gap-4 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-full border border-gray-400 text-gray-700 hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-green-800 text-white hover:bg-green-700 transition"
            >
              {isSignup ? "Sign Up" : "Login"}
            </button>
          </div>
        </form>
      </div>

      {isOtpPopup && (
        <OtpPopup
          isOpen={isOtpPopup}
          mobileNumber={formData.number}
          onClose={() => setIsOtpPopup(false)}
          onVerified={() => setIsSignup(false)}
        />
      )}

      {isForgotPopup && (
        <ForgotPasswordPopup
          isOpen={isForgotPopup}
          onClose={() => setIsForgotPopup(false)}
        />
      )}
    </div>
  );
};

export default LoginSignupPopup;
