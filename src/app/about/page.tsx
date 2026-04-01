'use client'
import React from 'react'
import Image from 'next/image'
import yimage from '/public/Union.png';
import myimage from '/public/Union1.png';
import mimage from '/public/Union2.png';
import Footer2 from '../components/Footer2';
import Navbar from '../components/Navbar2';
import Swiper from '../components/C-Swiper';

const Page: React.FC = () => {
  return (
    <div>
      <Navbar />
      <div className="w-full px-48 mt-32">
        {/* Main Heading */}
        <h1 className="text-center text-4xl font-bold text-black mt-12 mb-8">About Us</h1>

        {/* Country Section */}
        <div className="flex justify-center gap-12 mb-12">
         <Swiper/>
        </div>

        {/* Goals & Objectives */}
        <h2 className="text-center text-3xl font-bold text-[#FFB806] mb-8">Goals & Objectives</h2>
        <div className="flex justify-center font-bold gap-16 mb-12 text-lg">
          <p className="text-center">Enhance Accessibility</p>
          <p className="text-center">Empower Students</p>
          <p className="text-center">Streamline Processes</p>
          <p className="text-center">Expand Reach</p>
          <p className="text-center">Innovate</p>
        </div>

        {/* About Us Section */}
        <div className="flex justify-between items-center mb-12">
          <div className="flex-1">
            <Image src={yimage} alt="About Us Image" className="w-[70vh] object-cover" />
          </div>
          <div className="flex-1 pl-8">
            <h3 className="text-2xl font-bold text-[#FFB806] mb-4">About Us</h3>
            <p className="text-lg font-medium leading-relaxed mx-auto text-left">
              ScholarshipXpert is an AI-powered platform dedicated to empowering Pakistani students to achieve their global education 
              dreams  . We understand the challenges students face in navigating the complex scholarship landscape, and we're here to 
              simplify the process . Our advanced AI technology matches students with suitable scholarships based  on  their academic
              profiles and aspirations . With our expert guidance and affordable pricing , we're committed to making higher education 
              accessible to all.
            </p>
          </div>
        </div>

        {/* Mission Section */}
        <div className="flex justify-between items-center mb-12">
          <div className="flex-1 pr-8">
            <h3 className="text-2xl font-bold text-[#FFB806] mb-4">Mission</h3>
            <p className="text-lg font-medium leading-relaxed">
              To empower students worldwide by providing accessible, efficient, 
              and comprehensive solutions for achieving their academic dreams through personalized guidance,
              scholarship opportunities.
            </p>
          </div>
          <div className="flex-1">
            <Image src={myimage} alt="Mission Image" className="w-[70vh] object-cover" />
          </div>
        </div>

        {/* Vision Section */}
        <div className="flex justify-between items-center mb-12">
          <div className="flex-1">
            <Image src={mimage} alt="Vision Image" className="w-[70vh] object-cover" />
          </div>
          <div className="flex-1 pl-8">
            <h3 className="text-2xl font-bold text-[#FFB806] mb-4">Vision</h3>
            <p className="text-lg font-medium leading-relaxed">
              To be the global leader in educational consultancy, 
              leveraging advanced AI technology to make international education accessible and affordable for every aspiring student.
            </p>
          </div>
        </div>
      </div>
      <Footer2 />
    </div>
  );
}

export default Page;
