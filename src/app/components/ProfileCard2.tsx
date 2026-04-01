'use client';
import React from 'react';
import Image from 'next/image';
import myimage1 from '/public/girl.jpg';
import starImage from '/public/star.jpg';

interface ProfileCardProps {}

const ProfileCard: React.FC<ProfileCardProps> = () => {
  return (
    <div className="max-w-xs jadu:max-w-xs xsm:max-w-xs sm:max-w-md md:max-w-lg lg:max-w-4xl mx-auto bg-white rounded-xl shadow-lg border-b-8 border-amber-400 overflow-hidden lg:h-56">
      {/* Small to medium screen layout */}
      <div className="lg:hidden flex flex-col items-center p-4">
        <div className="relative rounded-full h-24 w-24">
          <Image 
            className="object-cover rounded-full"
            src={myimage1}
            alt="profile image"
            fill
          />
        </div>
        <div className="p-4 text-center">
          <h1 className="text-xl font-bold text-gray-800 mb-2">Great Service</h1>
          <div className="flex justify-center mb-3">
            <Image 
              src={starImage}
              alt="star"
              
            />
          </div>
          <p className="text-black text-sm mb-4">
          Best decision ever using ScholarshipXpert! The AI and consultants helped me get a scholarship to my dream university
          </p>
          <h2 className="text-lg font-bold text-amber-400">Sara khan</h2>
        </div>
      </div>
      
      {/* Large screen layout */}
      <div className="hidden lg:flex">
        <div className="relative w-1/2">
          <Image 
            className="object-cover"
            src={myimage1}
            alt="profile image"
            fill
          />
        </div>
        <div className="p-6 flex flex-col justify-between w-2/3">
          <div>
            <h1 className="text-xl font-bold text-gray-800 mb-2">Great Service</h1>
            <div className="flex items-center mb-3">
              <Image 
                src={starImage}
                alt="star"
              />
            </div>
            <p className="text-black text-sm lg:text-base mb-4">
            Best decision ever using ScholarshipXpert! The AI and consultants helped me ...
            </p>
          </div>
          <h2 className="text-lg font-bold text-amber-400">Sara khan</h2>
        </div>
      </div>
    </div>
  );
}; 

export default ProfileCard;
