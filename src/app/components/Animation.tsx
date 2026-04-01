'use client'
import React from "react";
import Lottie from "react-lottie-player";
import animationData from "../assets/uCsW3TK6dd.json"; // Adjust the path to your JSON file

const Animation: React.FC = () => {
  return (
    <Lottie
      loop
      animationData={animationData}
      play
      style={{ width: 300, height: 150 }} // Adjust the width and height here
    />
  );
};

export default Animation;
