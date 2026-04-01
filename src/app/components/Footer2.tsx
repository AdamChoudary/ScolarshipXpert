'use client'
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import myimage from '/public/Minimap.jpg'; // Assuming this is the correct path to your image
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'; // Importing icons
import yimage from '/public/logo2.png';
import dynamic from 'next/dynamic';
const LottieAnimation = dynamic(() => import("../components/Animation"), {
  ssr: false,
});

const Footer2 = () => {
  
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex justify-between items-center text-black bg-amber-400 w-full mt-0 md:p-8"
    >
      {/* Left Section */}
      <div className="flex flex-col justify-between ml-10 h-full">
        <div className="flex flex-col mb-10">
        <Image src={yimage} alt="World Map" width={150} height={150} quality={100} />
        </div>
        <div className="flex gap-4">
          <h6 className="font-medium text-sm md:text-base">Terms & Conditions</h6>
          <h6 className="font-medium text-sm md:text-base">Privacy Policy</h6>
        </div>
      </div>

      {/* Center Section */}
      <div className="flex justify-center pr-40">
      <LottieAnimation />
      </div>

      {/* Right Section with Icons */}
      <div className="flex flex-col mr-10 items-end text-black gap-4">
        <div className="flex items-center gap-2">
          <FaPhoneAlt className="text-black" />
          <h6 className="text-sm md:text-base">Lorem Ipsum</h6>
        </div>
        <div className="flex items-center gap-2">
          <FaEnvelope className="text-black" />
          <h6 className="text-sm md:text-base">Lorem Ipsum</h6>
        </div>
        <div className="flex items-center gap-2">
          <FaMapMarkerAlt className="text-black" />
          <h6 className="text-sm md:text-base">Lorem Ipsum</h6>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer2;
