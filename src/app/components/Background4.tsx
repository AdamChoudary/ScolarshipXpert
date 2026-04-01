// Background.tsx
'use client'
import React from 'react';
import Image from 'next/image';
import yimage from '/public/assets/back2.jpg'


const Background: React.FC = () => {
  return (
    <div className="relative h-screen">
      {/* Background image */}
      <div className="absolute -z-10">
        <Image
          src={yimage}
          alt="Background image"
           className='fit'
          quality={100}
        />
      </div>
    </div>
  );
};

export default Background;
