'use client'
import { motion } from 'framer-motion'
import React from 'react'
import Image from 'next/image'
import yimage from '/public/Minimap.jpg';
import dynamic from 'next/dynamic';
const LottieAnimation = dynamic(() => import("../components/Animation"), {
  ssr: false,
});

const Footer = () => {
  return (
    <footer className="flex flex-col md:flex-row justify-between items-center md:p-8 w-full bottom-0 left-0 text-white p-4 z-50">
      {/* Left Section */}
      <motion.div
        className="flex flex-col gap-2 md:gap-4 md:p-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex gap-2 md:gap-4 p-2 md:ml-5 items-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="py-2 px-4 text-black bg-white font-bold rounded-md"
          >
            <Image src={"/logocap.png"} alt={""} width={100} height={100} />
          </motion.button>
          <motion.h6
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="font-bold text-lg md:text-2xl"
          >
            ScholarshipXpert
          </motion.h6>
        </div>
        <div className="flex gap-2 md:gap-4 p-2 items-start md:ml-2">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex gap-2 md:gap-4 p-2 items-center"
          >
            <motion.h6
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="font-medium text-sm md:text-base"
            >
              Terms & Conditions
            </motion.h6>
            <motion.h6
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="font-medium text-sm md:text-base"
            >
              Privacy Policy
            </motion.h6>
          </motion.div>
        </div>
      </motion.div>

      {/* Center Section */}
      <motion.div
        className="flex w-full md:w-72 items-center justify-center mt-4 md:mt-0"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.2 }}
        >
         <LottieAnimation />
        </motion.div>
      </motion.div>

      {/* Right Section */}
      <motion.div
        className="flex flex-col text-white gap-2 md:gap-4 p-2 items-start md:mr-9"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="flex gap-2 md:gap-4 p-2 items-center">
          <motion.h6
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="font-bold text-sm md:text-base w-full md:w-96"
          >
            Head Office: National Science & Technology Park, NUST, H-12
            Office#1109, Islamabad, 44000, PK
          </motion.h6>
        </div>
        <div className="flex gap-2 md:gap-4 p-2 items-start ml-2 md:ml-20">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex gap-2 md:gap-4 p-2 items-center"
          >
            <motion.h6
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="font-medium text-sm md:text-base"
            >
              Reviews
            </motion.h6>
            <motion.h6
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="font-medium text-sm md:text-base"
            >
              Contact us
            </motion.h6>
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
}

export default Footer