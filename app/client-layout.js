"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoginSignupPopup from "@/components/LoginSignupPopup/LoginSignupPopup";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useAuthStore from "@/store/authStore";

export default function ClientLayout({ children }) {
  const [showPopup, setShowPopup] = useState(false);
  const [popupMode, setPopupMode] = useState("login");
  const { isLoggedIn, setToken, logout, initialize, isHydrated } =
    useAuthStore();
  const router = useRouter();

  useEffect(() => {
    // Initialize auth store on client side
    initialize();
  }, [initialize]);

  const handleLogin = (data) => {
    setToken(data.token);
    setShowPopup(false);
    window.location.reload();
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  // Show loading during hydration to prevent mismatch
  if (!isHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <>
      <Navbar
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        onLoginClick={() => {
          setPopupMode("login");
          setShowPopup(true);
        }}
        onSignupClick={() => {
          setPopupMode("signup");
          setShowPopup(true);
        }}
      />

      <LoginSignupPopup
        isOpen={showPopup}
        mode={popupMode}
        onClose={() => setShowPopup(false)}
        onLogin={handleLogin}
        onSignup={(data) => {
          console.log("signup data", data);
          setShowPopup(false);
        }}
      />

      <main>{children}</main>
      <Footer />
    </>
  );
}
