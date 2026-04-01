'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { IoIosArrowForward } from 'react-icons/io';

interface HeroProps {}

const Hero: React.FC<HeroProps> = () => {
  return (
    <motion.section
      className="hero-section flex flex-col justify-center min-h-screen max-h-screen items-start lg:items-start  text-start relative overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <motion.div
        className="flex flex-col justify-center items-center sm:items-start w-full px-6 sm:px-16 lg:w-1/2 z-20"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <motion.h1
          className="text-2xl sm:text-4xl lg:text-5xl font-extrabold w-[100vh] text-[#FBC02D] mb-4 lg:mb-8 text-center sm:text-left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          Want to start studying in your dream country?
        </motion.h1>
        <motion.h4
          className="text-lg sm:text-xl lg:text-2xl font-medium text-gray-200 mb-6 lg:mb-10 text-center sm:text-left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          Let AI Guide Your Decisions Where to Study, Excel and Achieve Your Dreams.
        </motion.h4>
        <motion.h4
          className="text-base sm:text-md lg:text-lg font-medium text-gray-200 mb-6 lg:mb-10 text-center sm:text-left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          Your very own AI Driven Education Consultancy.
        </motion.h4>
        <Link href="/resume" passHref>
        <motion.button
      className="flex items-center justify-between hover:flex hover:justify-between rounded-lg bg-[#FBC02D] py-3 px-8 text-black font-semibold"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover="hover"
      transition={{ duration: 0.8, delay: 1.4 }}
    >
      <motion.span
        className="flex-1"
        variants={{
          initial: { x: 0 },
          hover: { x: -10 }
        }}
        initial="initial"
        animate="animate"
      >
        Get Started
      </motion.span>
      <motion.span
        variants={{
          initial: { x: 0 },
          hover: { x: 10 }
        }}
        initial="initial"
        animate="animate"
      >
        <IoIosArrowForward />
      </motion.span>
    </motion.button>
</Link>
      </motion.div>
    </motion.section>
  );
};

export default Hero;
