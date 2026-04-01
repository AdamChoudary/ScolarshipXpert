'use client';
import React from 'react';
import Image from 'next/image';
import yimage from '/public/assets/back2.jpg';

const Background: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 w-full h-full lg:w-4/5 lg:h-5/6 mt-10 lg:ml-40">
      {/* Background image */}
      <Image
        src={yimage}
        alt="Background image"
        quality={100}
        className="w-full fill h-full"
      />
    </div>
  );
};

export default Background;
