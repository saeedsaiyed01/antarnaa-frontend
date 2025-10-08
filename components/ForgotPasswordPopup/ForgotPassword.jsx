"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import {
  sendOtpForPasswordReset,
  verifyOtpForPasswordReset,
  resetPassword,
} from "@/lib/api";

const ForgotPasswordPopup = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [number, setNumber] = useState("");
  const [countryCode, setCountryCode] = useState("91");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handlePhoneChange = (phone, country) => {
    setNumber(phone.slice(country.dialCode.length));
    setCountryCode(`+${country.dialCode}`);
  };

  const handleSendOtp = async () => {
    const data = await sendOtpForPasswordReset(number, countryCode);
    if (data.error) return toast.error(data.error);
    toast.success("OTP sent");
    setStep(2);
  };

  const handleVerifyOtp = async () => {
    const data = await verifyOtpForPasswordReset(number, otp);
    if (data.error) return toast.error(data.error);
    toast.success("OTP verified");
    setStep(3);
  };

  const handleResetPassword = async () => {
    const data = await resetPassword(number, newPassword);
    if (data.error) return toast.error(data.error);
    toast.success("Password updated!");
    onClose();
    setStep(1);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-full max-w-md relative shadow-xl">
        <button
          onClick={() => {
            onClose();
            setStep(1);
            setOtp("");
            setNewPassword("");
            setNumber("");
            setCountryCode("91");
          }}
          className="absolute top-3 right-4 text-gray-500 hover:text-red-600 text-xl"
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold mb-4 text-center text-green-700">
          Forgot Password
        </h2>

        {step === 1 && (
          <>
            <div className="w-full mb-4">
              <label className="text-sm font-semibold text-gray-700 mb-1">
                Phone Number
              </label>
              <PhoneInput
                country={"in"}
                value={`${countryCode}${number}`}
                onChange={handlePhoneChange}
                inputClass="!border-0 !outline-none !bg-transparent"
                containerClass="!py-[2.5px] !w-full !border !border-gray-300 !rounded-lg focus-within:!border-green-600 !bg-white"
                buttonClass="!border-0 !bg-transparent !px-2"
                dropdownClass="!bg-white !border !border-gray-300 !shadow-lg !rounded-lg"
              />
            </div>
            <button
              onClick={handleSendOtp}
              className="w-full bg-green-700 text-white py-2 rounded-md hover:bg-green-800"
            >
              Send OTP
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <label className="block text-sm mb-1">Enter OTP</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full border px-4 py-2 rounded-md mb-4"
            />
            <button
              onClick={handleVerifyOtp}
              className="w-full bg-green-700 text-white py-2 rounded-md hover:bg-green-800"
            >
              Verify OTP
            </button>
          </>
        )}

        {step === 3 && (
          <>
            <label className="block text-sm mb-1">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border px-4 py-2 rounded-md mb-4"
            />
            <button
              onClick={handleResetPassword}
              className="w-full bg-green-700 text-white py-2 rounded-md hover:bg-green-800"
            >
              Reset Password
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordPopup;
