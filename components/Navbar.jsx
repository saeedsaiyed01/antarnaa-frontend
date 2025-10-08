"use client";

import React, { useState, useRef, useEffect } from "react";
import { navLinks } from "@/constants/links";
import Link from "next/link";
import { FaBars, FaRegUserCircle } from "react-icons/fa";
import { RxCross1 } from "react-icons/rx";
import useAuthStore from "@/store/authStore";

const Navbar = ({ isLoggedIn, onLoginClick, onSignupClick, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [show, setShow] = useState(true);
  const [prevScroll, setPrevScroll] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const { role } = useAuthStore();
  const ticking = useRef(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const getDashboardLink = () => {
    switch (role) {
      case "doctor":
        return "/dashboard/doctor";
      case "admin":
        return "/dashboard/admin";
      default:
        return "/dashboard/user";
    }
  };

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const scrollingDown = currentScroll > prevScroll;
          setShow(currentScroll < 200 || !scrollingDown);
          setPrevScroll(currentScroll);
          ticking.current = false;
        });
        ticking.current = true;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScroll]);

  useEffect(() => {
    const handleEscape = (e) => e.key === "Escape" && setIsMenuOpen(false);
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      const scrollBarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = isMobile ? "hidden" : "auto";
      document.body.style.paddingRight = isMobile
        ? `${scrollBarWidth}px`
        : "0px";
    } else {
      document.body.style.overflow = "auto";
      document.body.style.paddingRight = "0px";
    }
    return () => {
      document.body.style.overflow = "auto";
      document.body.style.paddingRight = "0px";
    };
  }, [isMenuOpen]);

  return (
    <div
      className={`w-full flex fixed md:sticky top-0 bg-green/95 text-white z-50 transition-all duration-500 ease-in-out ${
        show ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav
        className={`flex justify-center items-center w-full h-14 md:h-18 py-1 md:px-4 md:py-4 relative z-50 ${
          isMenuOpen ? "opacity-0" : "opacity-100"
        } bg-transparent backdrop-blur-sm transition-all`}
      >
        <Link
          href="/"
          className="flex items-center gap-4 h-3/4 ml-4 md:ml-4 md:h-10 w-fit"
        >
          <img src="/logo/white.png" alt="Antarnaa Logo" className="h-full" />
        </Link>

        <Link href="/" className="absolute left-1/2 transform -translate-x-1/2">
          <img
            src="/logo/text-logo.png"
            alt="Antarnaa"
            className="h-8 md:h-12"
          />
        </Link>

        <div className="ml-auto flex items-center gap-2 pr-2 md:pr-4">
          {/* User Icon */}
          <div className="flex items-center justify-center">
            {isLoggedIn ? (
              <Link
                href={getDashboardLink()}
                className="text-3xl p-2 rounded-full hover:bg-white/10 transition relative flex items-center justify-center"
                aria-label="Dashboard"
              >
                <FaRegUserCircle className="w-6 h-6" />
              </Link>
            ) : (
              <button
                onClick={onLoginClick}
                className="text-3xl p-2 rounded-full hover:bg-white/10 transition relative flex items-center justify-center"
                aria-label="Login"
              >
                <FaRegUserCircle className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Hamburger */}
          <button
            onClick={toggleMenu}
            className="text-2xl p-2 relative z-50 transition-transform duration-300 hover:scale-110 active:scale-95 focus:outline-none"
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6">
              <FaBars
                className={`absolute transition-opacity duration-300 ${
                  isMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`z-[101] fixed top-0 left-0 ${
          isMobile ? "h-screen" : "h-full"
        } w-full bg-[#f5f5f5] md:bg-white/90 text-green flex items-center transition-transform duration-500 ease-in-out ${
          isMenuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <ul className="flex z-[101] m-auto md:my-0 flex-col text-2xl md:text-sm md:flex-row mt-[25vh] md:justify-center items-center h-14 md:mt-0 gap-10 md:gap-8">
          {isMobile && (
            <li>
              <Link
                href="/"
                className="bg-green gap-3 border border-white rounded-full py-3 px-10 items-center md:text-lg flex transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                <img
                  src="/logo/white.png"
                  alt="Antarnaa Logo"
                  className="h-10"
                />
                <p className="pr-3 text-white">Antarnaa</p>
              </Link>
            </li>
          )}
          {navLinks.map((l, i) => (
            <li key={i}>
              <Link
                href={l.href}
                onClick={() => setIsMenuOpen(false)}
                className="md:hover:text-gray-600 md:text-lg text-green transition-all duration-300"
              >
                {l.label}
              </Link>
            </li>
          ))}

          {/* Logout inside mobile menu */}
          {isLoggedIn && (
            <li>
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  onLogout();
                }}
                className="text-lg font-semibold px-4 py-2 bg-green-700 text-white rounded-md hover:bg-green-800 transition"
              >
                Logout
              </button>
            </li>
          )}
        </ul>

        {/* Logo + Close */}
        <Link
          href="/"
          onClick={toggleMenu}
          className="absolute top-3 left-6 md:flex items-center gap-4 hidden h-12 w-fit"
        >
          <img
            src="/images/logo-black.png"
            alt="Antarnaa Logo"
            className="h-full"
          />
        </Link>
        <button
          onClick={toggleMenu}
          className="absolute right-2 md:right-10 top-[10px] md:top-4 text-2xl p-2 z-50 hover:scale-110 active:scale-95 focus:outline-none"
          aria-label="Toggle menu"
        >
          <RxCross1
            className={`transition-opacity duration-300 ${
              isMenuOpen ? "opacity-100" : "opacity-0"
            }`}
          />
        </button>
      </div>
    </div>
  );
};

export default Navbar;
