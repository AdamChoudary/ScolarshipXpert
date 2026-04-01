'use client';
import React, { useState } from 'react';
import { FiCheckCircle } from "react-icons/fi";
import { MdInfoOutline } from "react-icons/md";
import Navbar from '@/app/components/Navbar2';
import Footer from '@/app/components/Footer2';

interface Plan {
  plan: string;
  price: string;
  description?: string;
  features: string[];
  buttonText: string;
  isPopular?: boolean;
}

const pricingPlans: Plan[] = [
  {
    plan: 'Free',
    price: '$0/Month',
    description: 'Try it risk-free',
    buttonText: 'Free',
    features: [
      'University Advise',
      'Eligibility Criteria',
      'Financial Criteria'
    ]
  },
  {
    plan: 'Basic',
    price: '$9.99/Qtr',
    description: 'Enhance your experience',
    buttonText: 'Upgrade',
    features: [
      'All of the AI Plan',
      'Merit-Based Scholarships',
      'Visa Laws'
    ]
  },
  {
    plan: 'Premium',
    price: '$99.99/Qtr',
    description: 'Unlock all Scholarships',
    buttonText: 'Upgrade',
    features: [
      'All of the Basic Plan',
      'Consultation Sessions',
      'Chat Support with experts',
      'Need-Based Scholarship'
    ],
    isPopular: true
  },
  {
    plan: 'Custom',
    price: 'Custom/Mth',
    description: 'Create your own',
    buttonText: 'Contact Sales',
    features: [
      'All of Premium Plan',
      'Unlimited consultations',
      'Documentation Support',
      'Visa application'
    ]
  }
];

interface StepProps {
  text: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  showInfoIcon?: boolean; 
}

const Step: React.FC<StepProps> = ({ text, onMouseEnter, onMouseLeave, showInfoIcon }) => (
  <div className="flex items-start space-x-2 my-2" onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
    <FiCheckCircle className="text-black mt-1" />
    <p className="text-black text-sm flex items-center">
      {text}
      {showInfoIcon && <MdInfoOutline className="ml-1 w-4 h-4" />} {/* Info icon right next to text */}
    </p>
  </div>
);

const DottedLine: React.FC = () => (
  <div className="flex justify-between items-center mt-4">
    <div className="w-2 h-2 bg-black rounded-full"></div>
    <hr className="flex-grow border-t border-black border-[1.5]" />
    <div className="w-2 h-2 bg-black rounded-full"></div>
  </div>
);

const PlanCard: React.FC<{ plan: Plan; index: number }> = ({ plan, index }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="relative w-full max-w-[280px] h-[60vh] mx-auto lg:max-w-none flex flex-col transform transition-transform duration-300 hover:scale-95">
      <div
        className={`flex flex-col justify-between w-72 h-full mx-auto rounded-lg p-6 bg-[#FFF6E0] border hover:border-[#FFB806] hover:border-2 transition-transform duration-300 ease-out`}
      >
        <div className="flex-grow">
          <h2 className="text-lg font-bold text-left text-black">
            {plan.plan}
          </h2>
          {plan.description && (
            <p className="text-sm text-left text-black mt-1">
              {plan.description}
            </p>
          )}
          <DottedLine />
          <p className="text-xl font-extrabold text-left mt-2 text-black">
            {plan.price}
          </p>
      
          <div className="text-left mt-4 space-y-2">
            <p className="text-black font-bold">Includes</p>
            {plan.features.map((feature, featureIndex) => (
              <Step
                key={featureIndex}
                text={feature}
                onMouseEnter={() => index === 2 && featureIndex === 3 && setShowTooltip(true)}
                onMouseLeave={() => index === 2 && featureIndex === 3 && setShowTooltip(false)}
                showInfoIcon={index === 2 && featureIndex === 3} // Show info icon on the Premium plan's 4th feature
              />
            ))}
            {index === 2 && showTooltip && (
              <div className="absolute bottom-52 left-20 mt-10 ml-10 w-40 p-2 bg-white border rounded shadow-lg text-xs">
                A need-based scholarship is financial aid given to students based on their financial need, not academic merit. It helps those from low-income backgrounds afford education.
              </div>
            )}
          </div>
        </div>
        <button
          className={`mt-4 w-full h-10 rounded-md py-2 px-4 font-semibold text-center ${
            plan.buttonText === ''
              ? 'bg-[#FFB806] text-black hover:bg-amber-500 text-center'
              : 'bg-transparent text-[#FFB806] border-2 border-[#FFB806] hover:bg-[#FFB806] hover:text-black text-center'
          }`}
        >
          {plan.buttonText}
        </button>
      </div>
    </div>
  );
};

const Header: React.FC = () => (
  <div className="text-center pt-10 my-16">
    <h1 className="text-6xl font-extrabold text-[#FBC02D]">
      Choose your right plan!
    </h1>
    <p className="max-w-2xl mx-auto mt-4 text-lg text-gray-600">
      Select from best plans, Ensure a perfect match. Need more or less?
      Customize your subscription for a seamless fit!
    </p>
  </div>
);

const PricingComponent: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      
      <div className='min-h-screen'>
        <Header />

        <div className="flex flex-row-4 justify-center mt-12 space-x-2 md:mx-8 xl:mx-44">
          {pricingPlans.map((plan, index) => (
            <PlanCard key={index} plan={plan} index={index} />
          ))}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default PricingComponent;
