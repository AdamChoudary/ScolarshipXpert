// Background.tsx
'use client'
import React from 'react';
import Image from 'next/image';
import yimage from '/public/assets/girl.jpg'


const Background: React.FC = () => {
  return (
    <div className="relative">
      {/* Background image */}
      <div className="relative">
        <Image
          src={yimage}
          alt="Background image"
          quality={100}
        />
      </div>
    </div>
  );
};

export default Background;
