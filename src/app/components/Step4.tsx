"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const sponsors = [
  { value: "parent", label: "Parent" },
  { value: "scholarship", label: "Scholarship" },
  { value: "loan", label: "Loan" },
  { value: "other", label: "Other" },
];

interface Step4Props {
  onSubmit: (data: any) => void;
  initialData?: any;
  setSubmitHandler: (submitHandler: () => void) => void;
}

const Step4: React.FC<Step4Props> = ({
  onSubmit,
  initialData,
  setSubmitHandler,
}) => {
  const [universityFeeFrom, setUniversityFeeFrom] = useState<string>("");
  const [universityFeeTo, setUniversityFeeTo] = useState<string>("");
  const [livingExpenseFrom, setLivingExpenseFrom] = useState<string>("");
  const [livingExpenseTo, setLivingExpenseTo] = useState<string>("");
  const [educationSponsor, setEducationSponsor] = useState<string>("");
  const [otherSponsor, setOtherSponsor] = useState<string>("");

  // useEffect(() => {
  //   if (initialData) {
  //     setUniversityFeeFrom(initialData.universityFee || "");
  //     setLivingExpense(initialData.livingExpense || "");
  //     setEducationSponsor(initialData.educationSponsor || "");
  //     setOtherSponsor(initialData.otherSponsor || "");
  //   }
  // }, [initialData]);

  const handleSubmit = (e?: React.FormEvent) => {
    console.log("In the Step 4 handleSubmit");
    if (e) {
      e.preventDefault();
    }
    const stepData = {
      universityFeeFrom,
      universityFeeTo,
      livingExpenseFrom,
      livingExpenseTo,
      educationSponsor,
      otherSponsor: educationSponsor === "other" ? otherSponsor : "",
    };
    console.log("Step4 data to submit:", stepData);
    onSubmit(stepData);
  };

  useEffect(() => {
    console.log("Setting submit handler for Step 4");
    setSubmitHandler(() => handleSubmit);
  }, [universityFeeFrom, universityFeeTo, livingExpenseFrom, livingExpenseTo, educationSponsor, otherSponsor]);

  return (
    <div className="h-auto lg:mt-20 lg:mb-20 flex items-center justify-center">
      <motion.form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl p-6 rounded-lg "
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold mb-4 text-center text-[#FBC02D] ">
          Estimation of Budget
        </h2>

        <motion.div
          className="mb-4"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex flex-row items-center text-center gap-1">
          <label
            className="block text-black text-md font-bold mb-2 "
            htmlFor="universityFee"
          >
            University Fees 
          </label>
          <label className="text-sm font-semibold mb-2">
             (Annually)
          </label>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="block">
              <label
                className="block text-black text-sm font-bold mb-2"
                htmlFor="from"
              >
                From
              </label>
              <input
                type="text"
                id="universityFeeFrom"
                value={universityFeeFrom}
                onChange={(e) => setUniversityFeeFrom(e.target.value)}
                placeholder="$"
                className="w-full border px-3 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300 backdrop-blur-sm bg-white bg-opacity-30"
              />
            </div>
            <div className="block">
              <label
                className="block text-black text-sm font-bold mb-2"
                htmlFor="to"
              >
                To
              </label>
              <input
                type="text"
                id="universityFeeTo"
                value={universityFeeTo}
                onChange={(e) => setUniversityFeeTo(e.target.value)}
                placeholder="$"
                className="w-full border px-3 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300 backdrop-blur-sm bg-white bg-opacity-30"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          className="mb-4"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="flex flex-row items-center text-center gap-1">
          <label
            className="block text-black text-md font-bold mb-2"
            htmlFor="livingExpense"
          >
            Cost Of Living
          </label>
          <label className="text-sm font-semibold mb-2">
             (Annually)
          </label>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="block">
              <label
                className="block text-black text-sm font-bold mb-2"
                htmlFor="from"
              >
                From
              </label>
              <input
                type="text"
                id="livingExpenseFrom"
                value={livingExpenseFrom}
                onChange={(e) => setLivingExpenseFrom(e.target.value)}
                placeholder="$"
                className="w-full border px-3 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300 backdrop-blur-sm bg-white bg-opacity-30"
              />
            </div>
            <div className="block">
              <label
                className="block text-black text-sm font-bold mb-2"
                htmlFor="to"
              >
                To
              </label>
              <input
                type="text"
                id="livingExpenseTo"
                value={livingExpenseTo}
                onChange={(e) => setLivingExpenseTo(e.target.value)}
                placeholder="$"
                className="w-full border px-3 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300 backdrop-blur-sm bg-white bg-opacity-30"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          className="mb-4"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <label
            className="block text-black text-sm font-bold mb-2"
            htmlFor="educationSponsor"
          >
            Education Sponsor
          </label>
                 <select
                   id="educationSponsor"
                   value={educationSponsor}
                   onChange={(e) => setEducationSponsor(e.target.value)}
                   className="w-full text-black border px-3 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 transition-all duration-300 backdrop-blur-sm bg-white bg-opacity-30"
                   style={{
                   color: educationSponsor === "" ? '#D1D1D1' : '#000000'
                  }}
                  > 
                   <option value="" disabled>
                      Select
                   </option>
                   {sponsors.map((sponsor, index) => (
                          <option key={index} value={sponsor.value}  className=" text-black ">
                         {sponsor.label}
                   </option>
                  ))}
                 </select>
        </motion.div>

        {educationSponsor === "other" && (
          <motion.div
            className="mb-4"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <label
              className="block text-black text-sm font-bold mb-2"
              htmlFor="otherSponsor"
            >
              Other Sponsor
            </label>
            <textarea
              id="otherSponsor"
              value={otherSponsor}
              onChange={(e) => setOtherSponsor(e.target.value)}
              placeholder="Type here"
              className="w-full border px-3 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300 backdrop-blur-sm bg-white bg-opacity-30"
              rows={4}
            />
          </motion.div>
        )}
      </motion.form>
    </div>
  );
};

export default Step4;
