'use client';
import React, { useState, Fragment } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import myimage from '/public/language.jpg';
import yimage from '/public/logo.png';
import { SignedOut, SignInButton, SignedIn, UserButton } from '@clerk/nextjs';
import { Menu, Transition } from '@headlessui/react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@radix-ui/react-dropdown-menu';


interface NavbarProps {}

const Navbar: React.FC<NavbarProps> = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="top-0 left-0 w-full h-20 flex justify-between items-center relative z-50 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="top-0 left-0 w-full h-20 flex justify-between items-center bg-black bg-opacity-50 z-50"
      >
        <div className="flex items-center">
          <h1
            className="text-yellow-500 text-lg sm:text-2xl md:text-3xl lg:text-3xl pl-5 font-bold"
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
        <div className="hidden lg:flex relative space-x-2 lg:space-x-4">
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="py-2 px-3 lg:px-4 text-yellow-500 hover:bg-gray-500 bg-opacity-20 rounded-md text-sm md:text-base lg:text-base"
            >
              Dashboard
            </motion.button>
          </Link>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="py-2 px-3 lg:px-4 text-yellow-500 hover:bg-gray-500 bg-opacity-20 rounded-md text-sm md:text-base lg:text-base"
          >
            The Need
          </motion.button>
          <Link href="/about">
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="py-2 px-3 lg:px-4 text-yellow-500 hover:bg-gray-500 bg-opacity-20 rounded-md text-sm md:text-base lg:text-base"
            >
              Countries
            </motion.button>
          </Link>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="py-2 px-3 lg:px-4 text-yellow-500 hover:bg-gray-500 bg-opacity-20 rounded-md text-sm md:text-base lg:text-base"
          >
            Blogs
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="py-2 px-3 lg:px-4 text-yellow-500 hover:bg-gray-500 bg-opacity-20 rounded-md text-sm md:text-base lg:text-base"
          >
            Books
          </motion.button>
          <Link href="/pricing">
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="py-2 px-3 lg:px-4 text-yellow-500 hover:bg-gray-500 bg-opacity-20 rounded-md text-sm md:text-base lg:text-base"
            >
              Payment Method
            </motion.button>
          </Link>
          <div className="relative -inset-0 -z-0">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <motion.button
                  className="flex items-center text-black bg-white px-2 py-1 rounded-md hover:bg-gray-600"
                  whileHover={{ scale: 1.1 }}
                >
                  <Image
                    src={myimage}
                    alt="Language"
                    width={24}
                    height={24}
                    className="rounded-full"
                  />
                  <span className="ml-2">EN</span>
                </motion.button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white relative -z-10 rounded-md">
                <DropdownMenuLabel className="px-4 py-2 text-gray-700">
                  Language
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="px-4 py-2 text-gray-700 hover:bg-gray-100">
                  EN
                </DropdownMenuItem>
                <DropdownMenuItem className="px-4 py-2 text-gray-700 hover:bg-gray-100">
                  FR
                </DropdownMenuItem>
                <DropdownMenuItem className="px-4 py-2 text-gray-700 hover:bg-gray-100">
                  DE
                </DropdownMenuItem>
                <DropdownMenuItem className="px-4 py-2 text-gray-700 hover:bg-gray-100">
                  ES
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <motion.button whileHover={{ scale: 1.1 }} className="pr-3">
            <SignedOut>
              <SignInButton />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </motion.button>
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
                  Dashboard
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.1 }}
                className="py-2 px-4 text-yellow-500 hover:text-black hover:bg-white rounded-md text-sm md:text-base lg:text-base"
              >
                The Need
              </motion.button>
              <Link href="/about">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="py-2 px-4 text-yellow-500 hover:text-black hover:bg-white rounded-md text-sm md:text-base lg:text-base"
                >
                  Countries
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.1 }}
                className="py-2 px-4 text-yellow-500 hover:text-black hover:bg-white rounded-md text-sm md:text-base lg:text-base"
              >
                Blogs
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                className="py-2 px-4 text-yellow-500 hover:text-black hover:bg-white rounded-md text-sm md:text-base lg:text-base"
              >
                Books
              </motion.button>
              <Link href="/pricing">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="py-2 px-4 text-yellow-500 hover:bg-white hover:text-black rounded-md text-sm md:text-base lg:text-base"
                >
                  Payment Method
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.1 }}
                className="py-2 px-4 rounded-md text-sm md:text-base lg:text-base"
              >
                <SignedOut>
                  <SignInButton mode="modal" />
                </SignedOut>
                <SignedIn>
                  <UserButton />
                </SignedIn>
              </motion.button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    className="py-2 px-4 text-black bg-white hover:text-black rounded-md text-sm md:text-base lg:text-base"
                  >
                    EN
                  </motion.button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-white shadow-lg rounded-md">
                  <DropdownMenuLabel className="px-4 py-2 text-gray-700">
                    Language
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="px-4 py-2 text-gray-700 hover:bg-gray-100">
                    EN
                  </DropdownMenuItem>
                  <DropdownMenuItem className="px-4 py-2 text-gray-700 hover:bg-gray-100">
                    FR
                  </DropdownMenuItem>
                  <DropdownMenuItem className="px-4 py-2 text-gray-700 hover:bg-gray-100">
                    DE
                  </DropdownMenuItem>
                  <DropdownMenuItem className="px-4 py-2 text-gray-700 hover:bg-gray-100">
                    ES
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default Navbar;
