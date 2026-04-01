// Background.tsx
import React from 'react';
import Image from 'next/image';
import yimage from '/public/assets/mainmap.jpg';

const Background: React.FC = () => {
  return (
    <div className="relative h-screen">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={yimage}
          alt="Background image"
          fill
          quality={100}
        />
      </div>

      {/* Overlay for gradient */}
      <div
        className="absolute inset-0 z-10"
        style={{
          backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.4))',
        }}
      ></div>

      {/* Your existing content */}
      <div className="z-20 relative">
        {/* Content goes here */}
      </div>
    </div>
  );
};

export default Background;
