'use client'
import Image from 'next/image';
import myimage from '/public/assets/2.jpeg';

const Background: React.FC = () => {
  return (
     <div className="absolute h-screen inset-0 z-0">
     <Image
       src={myimage}
       alt="Background image"
       fill
       quality={100}
     />
   </div>
  );
}

export default Background;