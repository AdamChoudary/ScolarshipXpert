'use client'
// Import necessary libraries
import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from 'next/image';
import { useDropzone } from 'react-dropzone';
import yimage from '/public/3.png'; // Adjust this path to your actual image

const Resume: React.FC<{ onFileSelect: (file: File) => void }> = ({ onFileSelect }) => {
  const [file, setFile] = useState<File | null>(null);

  const onDrop = (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const selectedFile = acceptedFiles[0];
      setFile(selectedFile);
      onFileSelect(selectedFile);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: { 'application/pdf': [], 'application/msword': [], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': [] }
  });

  return (
    <div className="max-h-screen mt-20 mb-10 flex-col flex justify-center items-center">
      <motion.div
        className="w-full max-w-[50rem] backdrop-blur-sm bg-black/50 bg-opacity-30 rounded-xl p-6 shadow-lg"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center flex flex-col items-center gap-3">
          <h1 className="font-bold text-2xl text-yellow-400">Resume</h1>
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <Image src={yimage} alt="Resume Image" className="w-20 object-cover rounded-sm shadow-lg" />
          </motion.div>
          <h1 className="font-bold text-xl text-white">Upload File</h1>
          <p className="text-lg text-white">We need your resume for assessment</p>
        </div>
        <div {...getRootProps()} className="w-full flex justify-center items-center mt-4 p-4 border-2 border-dashed border-yellow-400 hover:border-dashed hover:border-yellow-400 rounded-lg cursor-pointer hover:border-transparent hover:backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
          <input {...getInputProps()} className="hidden" />
          {isDragActive ? (
            <p className="text-yellow-400">Drop the files here...</p>
          ) : (
            <p className="text-yellow-400">Drag 'n' drop your file here, or click to select files</p>
          )}
        </div>
        <div className="text-white mt-5 mb-1 text-center font-bold ">
        Or Proceed without CV
      </div>
        {file && (
          <div className="mt-4 text-center text-white">
            <p className="text-lg">Selected file: {file.name}</p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Resume;
