"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import yimage from "/public/logo.png";
import { SignedOut, SignInButton, SignedIn, UserButton } from "@clerk/nextjs";

interface NavbarProps {}

const Navbar: React.FC<NavbarProps> = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Handle scroll to show/hide navbar
  const controlNavbar = () => {
    if (typeof window !== "undefined") {
      if (window.scrollY > lastScrollY) {
        // Scrolling down
        setShowNavbar(false);
      } else {
        // Scrolling up
        setShowNavbar(true);
      }
      setLastScrollY(window.scrollY);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", controlNavbar);
      return () => {
        window.removeEventListener("scroll", controlNavbar);
      };
    }
  }, [lastScrollY]);

  return (
    <div className="relative w-full">
      <AnimatePresence>
        {showNavbar && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="top-0 left-0 w-full h-20 flex justify-between items-center bg-black bg-opacity-50 z-50 fixed"
          >
            <div className="flex items-center">
              <h1
                className="text-yellow-500 text-lg lg:ml-10 sm:text-2xl md:text-3xl lg:text-3xl pl-5 font-bold"
                style={{
                  fontFamily: "Roboto",
                  fontWeight: 700,
                  lineHeight: "57px",
                }}
              >
                <Link href={"/"}>
                  <Image
                    src={yimage}
                    alt="aeroplane"
                    className="lg:w-60 w-28 cover"
                    quality={100}
                  />
                </Link>
              </h1>
            </div>
            <div className="hidden lg:flex relative space-x-2 lg:space-x-4 mr-10">
              <Link href="/">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="py-2 px-3 lg:px-4 text-yellow-500 hover:bg-[#FBC02D] hover:bg-opacity-20 rounded-md text-sm md:text-base lg:text-base font-bold"
                >
                  Home
                </motion.button>
              </Link>
              <Link href="/about">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="py-2 px-3 lg:px-4 text-yellow-500 hover:bg-[#FBC02D] hover:bg-opacity-20 rounded-md text-sm md:text-base lg:text-base font-bold"
                >
                  About
                </motion.button>
              </Link>
              <Link href="/blog">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="py-2 px-3 lg:px-4 text-yellow-500 hover:bg-[#FBC02D] hover:bg-opacity-20 rounded-md text-sm md:text-base lg:text-base font-bold"
                >
                  Blogs
                </motion.button>
              </Link>
              <Link href="/pricing">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="py-2 px-3 lg:px-4 text-yellow-500 hover:bg-[#FBC02D] hover:bg-opacity-20 rounded-md text-sm md:text-base lg:text-base font-bold"
                >
                  Pricing
                </motion.button>
              </Link>
              <div className="flex justify-center items-center mt-1">
                <SignedOut>
                  <motion.button
                    className="flex items-center justify-center bg-amber-400 text-black font-bold rounded-lg px-3 py-2 hover:bg-amber-500 focus:ring-2 focus:ring-amber-500"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <SignInButton />
                  </motion.button>
                </SignedOut>
                <SignedIn>
                  <motion.div
                    className=""
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <UserButton />
                  </motion.div>
                </SignedIn>
              </div>
            </div>
            <div className="flex lg:hidden">
              <button
                className="text-white focus:outline-none p-2 rounded-md"
                onClick={toggleMobileMenu}
              >
                {mobileMenuOpen ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </button>
            </div>
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="lg:hidden bg-gray-800 bg-opacity-80 z-50 fixed top-20 left-0 w-full flex flex-col items-center space-y-4 py-4"
                >
                  <Link href="/">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="py-2 px-4 text-yellow-500 hover:text-black hover:bg-white rounded-md text-sm md:text-base lg:text-base"
                    >
                      Home
                    </motion.button>
                  </Link>
                  <Link href="/about">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="py-2 px-4 text-yellow-500 hover:text-black hover:bg-white rounded-md text-sm md:text-base lg:text-base"
                    >
                      About
                    </motion.button>
                  </Link>
                  <Link href="/blog">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="py-2 px-4 text-yellow-500 hover:text-black hover:bg-white rounded-md text-sm md:text-base lg:text-base"
                    >
                      Blog
                    </motion.button>
                  </Link>
                  <Link href="/pricing">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="py-2 px-4 text-yellow-500 hover:bg-white hover:text-black rounded-md text-sm md:text-base lg:text-base"
                    >
                      Pricing
                    </motion.button>
                  </Link>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    className="py-2 px-4 text-white rounded-md text-sm md:text-base lg:text-base"
                  >
                    <SignedOut>
                      <div className="text-white">
                        <SignInButton />
                      </div>
                    </SignedOut>
                    <div className="text-white">
                      <SignedIn>
                        <UserButton />
                      </SignedIn>
                    </div>
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
