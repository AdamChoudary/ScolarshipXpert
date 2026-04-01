'use client';
import React from 'react';
import { motion } from 'framer-motion';
import CustomSwiper from './Swiper';
import Background from './Background5';

interface HeroProps {}

const Hero: React.FC<HeroProps> = () => {
  return (
    <div className="relative bg-white h-auto lg:max-h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className='flex justify-center items-center'>
          <Background />
      </div>
      <motion.section
        className="w-full px-4 lg:px-0 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-full z-50 mx-auto">
          <motion.div
            className="hero-content flex flex-col items-center lg:items-start text-center lg:text-left"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:ml-8 mt-5 lg:text-6xl font-bold text-yellow-400 mb-4 lg:mb-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              What people say about us
            </motion.h1>
            <motion.h4
              className="text-base sm:text-lg md:text-xl lg:ml-8 lg:text-2xl font-medium text-gray-700 mb-6 lg:mb-12 leading-snug"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              We strongly support sharing scholarship information to    
              <br className="hidden md:block" />
              empower students around the world to shape their future.
            </motion.h4>
            <motion.div
              className="flex flex-col lg:ml-56 lg:flex-row justify-center mb-16 lg:justify-start items-center gap-4 lg:gap-16 mt-8 lg:mt-14"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
             <CustomSwiper />
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default Hero;
