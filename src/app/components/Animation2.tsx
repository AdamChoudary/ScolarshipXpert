"use client";
import React from "react";
import Lottie from "react-lottie-player";
import animationData from "../assets/4CjV3nvcuh.json"; // Adjust the path to your JSON file

const Animation2: React.FC = () => {
  return (
    <Lottie
      loop
      animationData={animationData}
      play
      style={{ width: 300, height: 200 }} // Adjust the width and height here
    />
  );
};

export default Animation2;
