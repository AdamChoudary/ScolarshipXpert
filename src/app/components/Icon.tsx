'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaInstagram, FaLinkedin, FaFacebook, FaWhatsapp } from 'react-icons/fa';
import { IoCloseSharp } from 'react-icons/io5'; // Importing a professional cross icon from react-icons
import yimage from '/public/support.png';
import Image from 'next/image';

const socialLinks = [
  {
    href: 'https://chat.whatsapp.com/D43qf5tIaxt0yfs4uN72on',
    icon: <FaWhatsapp className="text-green-500 w-6 h-6" />,
    label: 'WhatsApp',
  },
  {
    href: 'https://www.facebook.com/profile.php?id=61564928544809&mibextid=LQQJ4d',
    icon: <FaFacebook className="text-blue-600 w-6 h-6" />,
    label: 'Facebook',
  },
  {
    href: 'https://www.linkedin.com/company/scholarshipxpert/',
    icon: <FaLinkedin className="text-blue-700 w-6 h-6" />,
    label: 'LinkedIn',
  },
  {
    href: 'https://www.instagram.com/scholarshipxpert?igsh=aGQ1and6eDRybTcx',
    icon: <FaInstagram className="text-pink-500 w-6 h-6" />,
    label: 'Instagram',
  },
];

const Icon: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleIcons = () => {
    setIsOpen(!isOpen);
  };

  // Animation variants for the icons
  const iconVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.8 }, // Start further below and smaller
    visible: (i: number) => ({
      opacity: 1,
      y: 0, // Move to the final position
      scale: 1, // Scale up to the normal size
      transition: {
        delay: i * 0.1, // Stagger the animation with more delay for a smoother flow
        duration: 0.1, // Make the animation slower and smoother
        type: 'spring',
        stiffness: 300, // Higher stiffness for a snappier feel
        damping: 25, // Add damping to smooth out the end of the animation
      },
    }),
    exit: { opacity: 0, y: 30, scale: 0.8, transition: { duration: 0.2 } }, // Exit animation
  };

  // Hover effect for zooming in
  const hoverEffect = {
    scale: 1.1, // Scale up the icon
    transition: {
      duration: 0.3, // Make the zoom-in effect smooth
      ease: 'easeOut', // Use an ease-out curve for a natural feel
    },
  };

  return (
    <div className="fixed bottom-14 right-16 flex flex-col items-center">
      {/* Social Media Icons */}
      <AnimatePresence>
        {isOpen && (
          <div className="flex flex-col items-center space-y-4 mb-4">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-2 rounded-full shadow-lg flex items-center justify-center"
                custom={socialLinks.length - index} // Reverse order for custom delay
                initial="hidden"
                animate="visible"
                exit="exit" // Add exit animation
                variants={iconVariants}
                whileHover={hoverEffect}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <div
        className={`cursor-pointer flex items-center justify-center w-14 h-14 rounded-full shadow-lg bg-white ${
          isOpen ? 'bg-white' : ''
        }`}
        onClick={toggleIcons}
      >
        {isOpen ? (
          <IoCloseSharp className="text-black w-8 h-8" />
        ) : (
          <Image
            src={yimage}
            alt="Support icon"
            className="w-16 h-16 object-contain" // Adjust size as needed
            quality={100}
          />
        )}
      </div>
    </div>
  );
};

export default Icon;
