'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import yimage from '/public/mainmap.jpg';
import dynamic from 'next/dynamic';
import Icon from './Icon'; // Import the enhanced Icon component

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const imageHoverEffect = {
  scale: 1.05,
  transition: { type: 'spring', stiffness: 200 },
};

const Hero2: React.FC = () => {
  const [showContactInfo, setShowContactInfo] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  const handleSearch = (event: React.FormEvent<HTMLInputElement>) => {
    console.log(event.currentTarget.value);
  };

  const LottieAnimation = dynamic(() => import('../components/Animation'), {
    ssr: false,
  });

  const handleToggleContactInfo = () => {
    setShowContactInfo(!showContactInfo);
  };

  const handleToggleTerms = () => {
    setShowTerms(!showTerms);
  };

  const handleTogglePrivacy = () => {
    setShowPrivacy(!showPrivacy);
  };

  return (
    <div className="relative flex flex-col justify-between min-h-screen">
      <header className="relative flex flex-col items-center z-20 p-4 md:p-8 text-white">
        <motion.div
          className="flex flex-col items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="text-xl md:text-2xl text-[#FBC02D] lg:text-4xl font-extrabold text-center leading-tight mb-4 md:mb-6"
            variants={itemVariants}
          >
            Stay Informed and Prepared
          </motion.h1>
          <motion.h4
            className="text-sm md:text-lg lg:text-xl font-medium text-center leading-tight mb-6 md:mb-10 max-w-screen-lg"
            variants={itemVariants}
            transition={{ delay: 0.2 }}
          >
            Join our community of passionate and aspiring students. Subscribe for the latest updates, tips, and strategies to make your dreams of studying abroad a reality.
          </motion.h4>
          <motion.div
            className="flex flex-col md:flex-row items-center justify-center space-y-7 md:space-y-0 md:space-x-2"
            variants={itemVariants}
            transition={{ delay: 0.4 }}
          >
            <motion.input
              type="text"
              placeholder="Enter your email"
              className="custom-placeholder px-4 py-2 w-full md:w-80 bg-yellow-300 text-black rounded-md focus:outline-none"
              onChange={handleSearch}
              whileHover={{ scale: 1.05 }}
              whileFocus={{ scale: 1.05 }}
            />
            <motion.button
              className="font-bold text-yellow-400 p-2 w-3/6 md:w-auto rounded-md hover:border-amber-400 hover:border-2"
              whileHover={{ scale: 1.05 }}
            >
              Submit
            </motion.button>
          </motion.div>
        </motion.div>
      </header>

      <div className="relative flex flex-col items-end justify-end mb-40 pr-10">
        {/* Floating Support Icon and Social Media Icons */}
        <div className="z-50"> {/* Ensure the icon is on top of other elements */}
          <Icon />
        </div>
      </div>

      <footer className="relative flex flex-col lg:flex-row justify-between items-end text-white p-4 md:p-8">
        {/* Left Section */}
        <div className="flex-row flex">
          <motion.div
            className="relative flex gap-2 md:gap-4 p-2 items-start"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            onClick={handleToggleTerms} // Toggle on click for Terms & Conditions
          >
            <motion.div
              className="flex gap-2 md:gap-4 p-2 items-center"
              variants={itemVariants}
            >
              <h6 className="font-medium text-sm md:text-base cursor-pointer">
                Terms & Conditions
              </h6>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative flex gap-2 md:gap-4 p-2 items-start"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            onClick={handleTogglePrivacy} // Toggle on click for Privacy Policy
          >
            <motion.div
              className="flex left-0 md:gap-4 p-2 items-center"
              variants={itemVariants}
            >
              <h6 className="font-medium text-sm md:text-base cursor-pointer">
                Privacy Policy
              </h6>
            </motion.div>
          </motion.div>
        </div>
        {/* Center Section */}
        <motion.div
          className="flex w-full mr-40 lg:w-auto items-center mt-4 lg:mt-0"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <LottieAnimation />
        </motion.div>

        {/* Right Section with Contact Us */}
        <motion.div
          className="relative flex flex-col text-white gap-2 lg:gap-4 p-2 items-start lg:items-end"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          onClick={handleToggleContactInfo} // Toggle on click
        >
          <motion.button
            className="text-white font-medium text-sm md:text-base px-4 mr-44 py-2 rounded-lg flex items-center"
          >
            Contact Us
          </motion.button>
          {showContactInfo && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute right-32 bottom-full mb-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-10 p-4"
            >
              <h2 className="text-lg font-semibold text-gray-700 mb-4">
                Contact Us
              </h2>

              <div className="mb-4">
                <h3 className="text-md font-semibold text-gray-600 mb-2">
                  ScholarshipXpert
                </h3>
                <p className="text-gray-600">+1 (786)734-8966</p>
                <p className="text-gray-600">ScholarshipXpert@outlook.com</p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </footer>

      {/* Terms & Conditions Full Page Modal */}
      {showTerms && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75"
        >
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="bg-white rounded-lg shadow-lg p-8 w-[90%] h-[90%] overflow-auto"
          >
            <h2 className="text-lg font-semibold text-gray-700 mb-4">
              Terms & Conditions
            </h2>
            <div className="mb-4">
              <h3 className="text-md font-semibold text-gray-600 mb-2">
                1. Scope of Services
              </h3>
              <p className="text-gray-600">
                We provide a wide range of services, including but not restricted to the following, in an effort to help students find scholarships overseas:
              </p>
              <ul className="text-gray-600 list-disc list-inside">
                <li>
                  First Consultation: Evaluation of your educational history, professional aspirations, and scholarship eligibility.
                </li>
                <li>
                  Scholarship Research: Locating appropriate scholarship options according to your interests and characteristics.
                </li>
                <li>
                  Assistance with Applications: Giving advice on how to prepare and submit applications for scholarships.
                </li>
                <li>
                  Documentation Support: Helping gather, compile, and evaluate required papers, including recommendation letters, transcripts, and personal statements.
                </li>
                <li>
                  Interview Preparation: To get you ready for scholarship interviews, coaching and practice interviews are provided.
                </li>
                <li>
                  Follow-up: Offering assistance and counsel continuously during the scholarship application procedure.
                </li>
              </ul>
            </div>
            <div className="mb-4">
              <h3 className="text-md font-semibold text-gray-600 mb-2">
                2. Service Delivery
              </h3>
              <p className="text-gray-600">
                We use a combination of virtual meetings, online materials, and online consultations to deliver our services. Our goal is to deliver prompt and effective service while putting a special emphasis on attending to the individual needs of every student.
              </p>
            </div>
            <div className="mb-4">
              <h3 className="text-md font-semibold text-gray-600 mb-2">
                3. Service Fees
              </h3>
              <p className="text-gray-600">
                The breakdown of our service charges is as follows:
              </p>
              <ul className="text-gray-600 list-disc list-inside">
                <li>
                  Package Fees: A range of packages with varying degrees of services and assistance are offered. Our website lists the costs and specifics of each package.
                </li>
                <li>
                  Additional Fees: There may be additional costs for any other services that aren't included in the package you've chosen. These will be pre-discussed and decided upon.
                </li>
              </ul>
            </div>
            <div className="mb-4">
              <h3 className="text-md font-semibold text-gray-600 mb-2">
                4. Terms of Payment
              </h3>
              <ul className="text-gray-600 list-disc list-inside">
                <li>
                  Payment Methods: Bank transfers, credit cards, debit cards, and online payment platforms are all accepted modes of payment.
                </li>
                <li>
                  Payment Schedule: The service agreement specifies when payments are due. While package fees are paid if a predetermined milestone is attained, initial processing fees are due at the time of booking.
                </li>
              </ul>
            </div>
            <div className="mb-4">
              <h3 className="text-md font-semibold text-gray-600 mb-2">
                5. Accountability to the Client
              </h3>
              <p className="text-gray-600">
                In order to guarantee the efficacy of our offerings, we anticipate that clients will:
              </p>
              <ul className="text-gray-600 list-disc list-inside">
                <li>
                  Provide Correct Information: Provide accurate and comprehensive information about your financial situation, educational background, and other pertinent factors.
                </li>
                <li>
                  Timely Communication: Get back to us as soon as possible, and send along any documents or information that we ask for.
                </li>
                <li>
                  Adhere to Advice: Follow the suggestions and guidance from our experts to increase your chances of winning scholarships.
                </li>
              </ul>
            </div>
            <div className="mb-4">
              <h3 className="text-md font-semibold text-gray-600 mb-2">
                6. Confidentiality
              </h3>
              <p className="text-gray-600">
                We are dedicated to protecting the privacy of your personal data. For further details on how we safeguard your information, please refer to our Privacy Policy.
              </p>
            </div>
            <div className="mb-4">
              <h3 className="text-md font-semibold text-gray-600 mb-2">
                7. Limitation of Liability
              </h3>
              <p className="text-gray-600">
                We make every effort to offer trustworthy and accurate guidance, but we are unable to guarantee the success of scholarship applications. Only the money you paid for our services will be our liability. Any incidental, consequential, or indirect damages resulting from using our services are not covered by us.
              </p>
            </div>
            <div className="mb-4">
              <h3 className="text-md font-semibold text-gray-600 mb-2">
                8. Settlement of Conflicts
              </h3>
              <p className="text-gray-600">
                We invite you to get in touch with us so that any disagreements resulting from our services can be settled amicably. Should a settlement not be achieved, the disagreement will be resolved through arbitration or mediation in compliance with the relevant legal framework.
              </p>
            </div>
            <div className="mb-4">
              <h3 className="text-md font-semibold text-gray-600 mb-2">
                9. Changes to This Service Policy
              </h3>
              <p className="text-gray-600">
                This Service Policy may be updated from time to time. Any modifications will be announced with an updated effective date on this page. It is recommended that you periodically examine this Service Policy in order to be up to date on our terms and conditions.
              </p>
            </div>
            <div className="mb-4">
              <h3 className="text-md font-semibold text-gray-600 mb-2">
                10. Contact Us
              </h3>
              <p className="text-gray-600">
                If you have any questions or concerns about this Service Policy, please contact us at:
              </p>
              <p className="text-gray-600">ScholarshipXpert</p>
              <p className="text-gray-600">+1 (786)734-8966</p>
              <p className="text-gray-600">ScholarshipXpert@outlook.com</p>
            </div>
            <div className="mb-4">
              <h3 className="text-md font-semibold text-gray-600 mb-2">
                Refund Policy
              </h3>
              <p className="text-gray-600">
                Although we work hard to deliver top-notch services, we acknowledge that things sometimes change. We do not offer refunds for services already completed or for cancellations made after a considerable amount of work has started.
              </p>
            </div>
            <button
              onClick={handleToggleTerms}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* Privacy Policy Full Page Modal */}
      {showPrivacy && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75"
        >
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="bg-white rounded-lg shadow-lg p-8 w-[90%] h-[90%] overflow-auto"
          >
            <h2 className="text-lg font-semibold text-gray-700 mb-4">
              Privacy Policy
            </h2>
            {/* Privacy Policy content here */}
            <button
              onClick={handleTogglePrivacy}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* Background Image */}
      <div className="absolute inset-0 -z-50">
        <Image
          src={yimage}
          alt="Background image"
          className="absolute inset-0 object-cover w-full h-full"
        />
        <div
          className="absolute inset-0 z-10"
          style={{
            backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.4))',
          }}
        ></div>
      </div>
    </div>
  );
};

export default Hero2;
