'use client';
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface EducationProgram {
  value: string;
  label: string;
}

interface LocationOption {
  value: string;
  label: string;
}

const educationPrograms: EducationProgram[] = [
  { value: "undergraduate", label: "Undergraduate" },
  { value: "postgraduate", label: "Postgraduate" },
  { value: "phd", label: "PhD" },
  // Add more options as needed
];

const countries: LocationOption[] = [
  { value: "usa", label: "United States" },
  { value: "canada", label: "Canada" },
  { value: "uk", label: "United Kingdom" },
  // Add more options as needed
];

const states: LocationOption[] = [
  { value: "california", label: "California" },
  { value: "ontario", label: "Ontario" },
  { value: "london", label: "London" },
  // Add more options as needed
];

const cities: LocationOption[] = [
  { value: "los_angeles", label: "Los Angeles" },
  { value: "toronto", label: "Toronto" },
  { value: "london_city", label: "London" },
  // Add more options as needed
];

interface Step3Props {
  onSubmit: (data: any) => void;
  initialData?: any;
  setSubmitHandler: (submitHandler: () => void) => void;
}

const Step3: React.FC<Step3Props> = ({ onSubmit, initialData, setSubmitHandler }) => {
  const [program, setProgram] = useState<string>("");
  const [country, setCountry] = useState<string>("");
  const [state, setState] = useState<string>("");
  const [city, setCity] = useState<string>("");

  useEffect(() => {
    if (initialData) {
      setProgram(initialData[0].educationProgram || "");
      setCountry(initialData[0].destinationCountry || "");
      setState(initialData[0].destinationState || "");
      setCity(initialData[0].destinationCity || "");
    }
  }, [initialData]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }
    const stepData = {
      program,
      country,
      state,
      city,
      isInternationalTransfer
    };
    console.log(stepData);
    onSubmit(stepData);
  };

  useEffect(() => {
    setSubmitHandler(() => handleSubmit);
  }, [program, country, state, city]);

  const [isInternationalTransfer, setIsInternationalTransfer] = useState<boolean>(false);

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="w-full max-w-3xl rounded-xl  mx-auto p-10 "
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2
        className="text-2xl font-bold mb-4 text-center text-[#FBC02D]"
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.3 }}
      >
        What do you want to study?
      </motion.h2>

      <div className="mb-2">
        <label
          className="block font-bold text-black text-sm lg:text-lg mb-2"
          htmlFor="educationProgram"
        >
          Select Your Education Program
        </label>
        <motion.select
          id="educationProgram"
          value={program}
          onChange={(e) => setProgram(e.target.value)}
          className={`w-full border px-2 rounded-lg p-2 backdrop-blur-sm  bg-white/30 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 `}
          whileHover={{ scale: 1.0 }}
          transition={{ duration: 0.2 }}
        >
          <option value="" disabled>
            Select
          </option>
          {educationPrograms.map((program, index) => (
            <option key={index} value={program.value} className=" text-black ">
              {program.label}
            </option>
          ))}
        </motion.select>
      </div>

      <div className="w-fit flex gap-2 items-center" onClick={() => setIsInternationalTransfer(!isInternationalTransfer)}>
        <input
          type="checkbox"
          checked={isInternationalTransfer}
          className="leading-tight"
        />
        <label className=" text-black py-2 text-sm text-start font-bold">International Transfer</label>
      </div>
      <div className="my-4">
        <label
          className="block text-black text-sm font-bold mb-2 lg:text-lg"
          htmlFor="country"
        >
          Destination Country
        </label>
        <motion.input
          type="text"
          id="country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          placeholder="Type here"
          className="w-full border px-2 py-2 rounded-lg focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 backdrop-blur-sm bg-white bg-opacity-30"
          whileFocus={{ scale: 1.02 }}
        />
      </div>

      <div className="mb-4">
        <label
          className="block text-black text-sm font-bold mb-2 lg:text-lg"
          htmlFor="state"
        >
          Destination State / Province
        </label>
        <motion.input
          type="text"
          id="state"
          value={state}
          onChange={(e) => setState(e.target.value)}
          placeholder="Type here"
          className="w-full border px-2 py-2 rounded-lg focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 backdrop-blur-sm bg-white bg-opacity-30"
          whileFocus={{ scale: 1.02 }}
        />
      </div>

      <div className="mb-4">
        <label
          className="block text-black text-sm font-bold mb-2 lg:text-lg"
          htmlFor="city"
        >
          Destination City
        </label>
        <motion.input
          type="text"
          id="city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Type here"
          className="w-full border px-2 py-2 rounded-lg focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 backdrop-blur-sm bg-white bg-opacity-30"
          whileFocus={{ scale: 1.02 }}
        />
      </div>
    </motion.form>
  );
};

export default Step3;
