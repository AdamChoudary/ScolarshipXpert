'use client';
import Image from 'next/image';
import myimage from '/public/assets/plane.jpg'; // Ensure the path is correct
import { motion, useInView } from 'framer-motion';
import yimage from '/public/plane1.jpg';
import { useRef, useState, useEffect } from 'react';

const Background: React.FC = () => {
  const skillref = useRef<HTMLDivElement>(null);
  const isSkillRefInView = useInView(skillref, {
    once: true,
    margin: '-100px',
  });

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: MouseEvent) => {
    setMousePosition({ x: event.clientX, y: event.clientY });
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      <div className="absolute inset-0 z-0 h-screen">
      <div className="overflow-hidden inset-0 z-0">
      <Image
          src={myimage}
          alt="Background image"
          layout="fill"
          objectFit="cover"
          quality={100}
          className="z-0"
        />
      </div>
        <motion.div
          className="absolute top-0 hidden lg:block left-2/3 z-10 mt-40"
          ref={skillref}
          initial={{
            y: 55,
            x: -83,
            opacity: 0,
          }}
          animate={isSkillRefInView ? { y: 0, x: 0, opacity: 1 } : {}}
          transition={{
            ease: 'easeInOut',
            duration: 0.85,
            delay: 0.2,
          }}
          style={{
            x: mousePosition.x / 20,
            y: mousePosition.y / 20,
          }}
        >
          <Image
            src={yimage}
            alt="aeroplane"
            className="w-80 cover"
            quality={100}
          />
        </motion.div>
      </div>
    </>
  );
};

export default Background;
