'use client'
import Image from 'next/image';
import React from 'react';
import myimage from '/public/assets/plan2.jpg';

const Background1: React.FC = () => {
  return (
     <div className="absolute min-h-screen inset-0 z-0">
     <Image
       src={myimage}
       alt="Background image"
       fill
       quality={100}
     />
     <div className='lg:hidden'>
      <div
        className="absolute inset-0 z-10"
        style={{
          backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.3))',
        }}
      ></div>
      </div>
   </div>
  );
}

export default Background1;
