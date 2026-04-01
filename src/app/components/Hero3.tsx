'use client'
// pages/hero3.tsx

import React, { useState } from 'react';
import Image from 'next/image';
import myimage from '/public/Minimap.jpg';
import yimage from '/public/Ellipse.jpg';
import { HiChevronDown } from "react-icons/hi2";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from 'framer-motion';

const Hero3: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [introExpanded, setIntroExpanded] = useState<boolean>(false);

  const handleToggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const toggleIntroduction = () => {
    setIntroExpanded(!introExpanded);
  };

  const accordionSections = [
    "Currency Used",
    "Economic Situation",
    "Most Growing Industry",
    "Job Opportunities",
    "Best Paying Salary Profession",
    "Job Portals",
    "Cost of Living",
    "Taxation",
    "Citizenship Opportunities",
    "Passport Worth",
    "Muslim Community",
    "Visa Opportunities",
    "Accommodations",
    "Accommodations Guide",
    "Local Commute",
    "Conclusion"
  ];

  return (
    <div className="min-h-screen  flex flex-col justify-between">
      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center p-4 md:p-8">
        <div className="text-center items-center mt-16 md:mt-20 flex flex-col">
          <Image src={yimage} alt="myimage" className='rounded-full' width={200} height={200} />
          <h2 className="text-4xl md:text-7xl text-black font-bold mt-10">United Kingdom</h2>
        </div>
      </main>

      <Accordion type="single" collapsible>
        <AccordionItem value="introduction">
          <AccordionTrigger onClick={toggleIntroduction}>
            <div className={`rectangleDiv w-full  lg:ml-56 lg:mr-56 shadow-md rounded-lg ${introExpanded ? '' : ''}`}>
              <div className="w-full h-20 bg-[#FFD670] text-black flex items-center justify-between text-2xl md:text-3xl font-bold rounded-t-lg">
                <h1 className='ml-4 md:ml-10'>Introduction</h1>
                <HiChevronDown className={`w-8 h-8 md:w-11 md:h-11 transition-transform ${introExpanded ? 'rotate-0' : '-rotate-180'} mr-4 md:mr-10 bg-amber-400 rounded-md `} />
              </div>
              {introExpanded && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-justify text-black text-lg md:text-xl bg-white p-4 md:p-8 font-normal font-roboto"
                >
                  <p>
                   Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum. Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32. The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham. There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc. It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).
                  </p>
                </motion.div>
              )}
            </div>
          </AccordionTrigger>
        </AccordionItem>
      </Accordion>


      {/* Sections */}
      <div className='p-4 md:pl-16 md:pr-16 pb-16'>
        {accordionSections.map((sectionTitle, index) => (
          <div className="p-4 md:p-8" key={index}>
            <Accordion type="single" collapsible>
              <AccordionItem value={`item-${index}`}>
                <motion.div
                  className={`pl-4 pr-4 pt-4 md:pl-44 md:pr-44 ${index === 0 ? '' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div
                    className="w-full h-16 bg-[#FFD670] text-black flex items-center justify-between text-lg md:text-xl font-bold rounded-lg"
                    onClick={() => handleToggle(index)}
                    style={{ cursor: 'pointer' }} // Add this style to change cursor to pointer
                  >
                    <h1 className="ml-4 md:ml-10">{sectionTitle}</h1>
                    <HiChevronDown
                      className={`w-6 h-6 md:w-6 md:h-6 transition-transform transform ${
                        activeIndex === index ? '-rotate-180' : 'rotate-0'
                      } mr-4 md:mr-10 bg-amber-400 rounded-md text-white`}
                    />
                  </div>
                  <AccordionTrigger className="hidden">{sectionTitle}</AccordionTrigger>
                  <AccordionContent>
                    <motion.div
                      className="mt-2 pl-4 pr-4 md:pl-44 md:pr-44 text-gray-700"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{
                        opacity: activeIndex === index ? 1 : 0,
                        height: activeIndex === index ? 'auto' : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Placeholder content */}
                      <p>Content for {sectionTitle}</p>
                    </motion.div>
                  </AccordionContent>
                </motion.div>
              </AccordionItem>
            </Accordion>
          </div>
        ))}
      </div>

      {/* Footer Section */}
      <footer className="flex flex-col md:flex-row justify-between items-center text-white bg-amber-400 w-full p-4 md:p-8">
        {/* Left Section */}
        <div className="flex flex-col gap-2 text-black md:gap-4 md:p-2">
          <div className="flex gap-2 md:gap-4 p-2 md:ml-5 items-center">
            <button className="py-2 px-4 text-black bg-white font-bold rounded-md">Logo</button>
            <h6 className="font-bold text-lg md:text-2xl">Immigration through Education</h6>
          </div>
          <div className="flex gap-2 md:gap-4 p-2 items-start md:ml-2">
            <div className="flex gap-2 md:gap-4 p-2 items-center">
              <h6 className="font-medium text-sm md:text-base">Terms & Conditions</h6>
              <h6 className="font-medium text-sm md:text-base">Privacy Policy</h6>
            </div>
          </div>
        </div>

        {/* Center Section */}
        <div className="flex w-full md:w-72 items-center justify-center mt-4 md:mt-0">
          <Image src={myimage} alt="myimage" width={300} height={200} />
        </div>

        {/* Right Section */}
        <div className="flex flex-col text-black gap-2 md:gap-4 p-2 items-start md:mr-9">
          <div className="flex gap-2 md:gap-4 p-2 items-center">
            <h6 className="font-bold text-sm md:text-base w-full md:w-96">
              Head Office: National Science & Technology Park, NUST, H-12 Office#1109, Islamabad, 44000, PK
            </h6>
          </div>
          <div className="flex gap-2 md:gap-4 p-2 items-start ml-2 md:ml-20">
            <h6 className="font-medium text-sm md:text-base">Reviews</h6>
            <h6 className="font-medium text-sm md:text-base">Contact us</h6>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Hero3;
