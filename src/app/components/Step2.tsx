"use client";
import React, { useState, useEffect } from "react";
import { IoMdAdd } from "react-icons/io";
import { motion } from "framer-motion";

interface Education {
  school: string;
  degree: string;
  marks: string;
  startMonth: string;
  startYear: string;
  endMonth: string;
  endYear: string;
}

interface WorkExperience {
  company: string;
  position: string;
  workStartMonth: string;
  workStartYear: string;
  workEndMonth: string;
  workEndYear: string;
  isStillWorking: boolean;
}

interface Step2Props {
  onSubmit: (data: any) => void;
  initialData?: any;
  setSubmitHandler: (submitHandler: () => void) => void;
}

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const years = Array.from({ length: 2034 - 2000 + 1 }, (_, i) =>
  (2000 + i).toString()
);

const Step2: React.FC<Step2Props> = ({
  onSubmit,
  initialData,
  setSubmitHandler,
}) => {
  const [educations, setEducations] = useState<Education[]>([
    {
      school: "",
      degree: "",
      marks: "",
      startMonth: "",
      startYear: "",
      endMonth: "",
      endYear: "",
    },
  ]);
  const [workExperiences, setWorkExperiences] = useState<WorkExperience[]>([
    {
      company: "",
      position: "",
      workStartMonth: "",
      workStartYear: "",
      workEndMonth: "",
      workEndYear: "",
      isStillWorking: false,
    },
  ]);

  const [educationErrors, setEducationErrors] = useState<string[]>([]);
  const [workExperienceErrors, setWorkExperienceErrors] = useState<string[]>(
    []
  );

  useEffect(() => {
    if (initialData && initialData.length > 0) {
      if (initialData[0].education) {
        setEducations(
          initialData[0].education.map((edu: any) => ({
            school: edu["School Name"],
            degree: edu["Class"],
            marks: edu["Marks"] || "",
            startMonth: edu["Start Month"],
            startYear: edu["Start Year"],
            endMonth: edu["End Month"],
            endYear: edu["End Year"],
          }))
        );
      }
      if (initialData[0].work_experience) {
        setWorkExperiences(
          initialData[0].work_experience.map((work: any) => ({
            company: work["Company Name"],
            position: work.Position,
            workStartMonth: work["Start Month"],
            workStartYear: work["Start Year"],
            workEndMonth: work["End Month"],
            workEndYear: work["End Year"],
            isStillWorking: work["isStillWorking"] || false,
          }))
        );
      }
    }
  }, [initialData]);

  const validateForm = () => {
    let valid = true;

    const educationErrors: string[] = [];
    educations.forEach((edu, index) => {
      if (
        !edu.school ||
        !edu.degree ||
        !edu.startMonth ||
        !edu.startYear ||
        !edu.endMonth ||
        !edu.endYear
      ) {
        educationErrors[index] = "All fields are required.";
        valid = false;
      }
    });
    setEducationErrors(educationErrors);

    const workExperienceErrors: string[] = [];
    workExperiences.forEach((work, index) => {
      if (
        !work.company ||
        !work.position ||
        !work.workStartMonth ||
        !work.workStartYear ||
        (!work.isStillWorking &&
          (!work.workEndMonth || !work.workEndYear))
      ) {
        workExperienceErrors[index] = "All fields are required.";
        valid = false;
      }
    });
    setWorkExperienceErrors(workExperienceErrors);

    return valid;
  };

  const handleEducationChange = (
    index: number,
    field: keyof Education,
    value: string
  ) => {
    const newEducations = [...educations];
    newEducations[index][field] = value;
    setEducations(newEducations);
  };

  const handleWorkExperienceChange = (
    index: number,
    field: keyof WorkExperience,
    value: string | boolean
  ) => {
    const newWorkExperiences: any = [...workExperiences];
    newWorkExperiences[index][field] = value;
    setWorkExperiences(newWorkExperiences);
  };

  const addEducation = () => {
    setEducations([
      ...educations,
      {
        school: "",
        degree: "",
        marks: "",
        startMonth: "",
        startYear: "",
        endMonth: "",
        endYear: "",
      },
    ]);
  };

  const addWorkExperience = () => {
    setWorkExperiences([
      ...workExperiences,
      {
        company: "",
        position: "",
        workStartMonth: "",
        workStartYear: "",
        workEndMonth: "",
        workEndYear: "",
        isStillWorking: false,
      },
    ]);
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }
    if (validateForm()) {
      const stepData = {
        education: educations,
        workexperience: workExperiences,
      };
      console.log(stepData);
      onSubmit(stepData);
    }
  };

  useEffect(() => {
    setSubmitHandler(() => handleSubmit);
  }, [educations, workExperiences]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg"
      >
        <h2 className="text-2xl font-bold text-[#FBC02D] mb-6 text-center">Education Background</h2>
        {educations.map((education, index) => (
          <motion.div
            key={index}
            className="mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="mb-4">
              <label
                className="block text-sm font-bold text-black mb-2"
                htmlFor={`school-${index}`}
              >
                School
              </label>
              <motion.input
                type="text"
                id={`school-${index}`}
                value={education.school}
                onChange={(e) =>
                  handleEducationChange(index, "school", e.target.value)
                }
                placeholder="Type here"
                className={`w-full border px-2 rounded-lg p-2 backdrop-blur-sm bg-white/30 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 ${
                  educationErrors[index] && "border-red-500"
                }`}
                transition={{ duration: 0.2 }}
              />
            </div>
            <div className="mb-4">
              <label
                className="block text-sm font-bold text-black mb-2"
                htmlFor={`degree-${index}`}
              >
                Degree
              </label>
              <motion.input
                type="text"
                id={`degree-${index}`}
                value={education.degree}
                placeholder="Type here"
                onChange={(e) =>
                  handleEducationChange(index, "degree", e.target.value)
                }
                className={`w-full border px-2 rounded-lg p-2 backdrop-blur-sm bg-white/30 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 ${
                  educationErrors[index] && "border-red-500"
                }`}
                whileHover={{ scale: 1.0 }}
                transition={{ duration: 0.2 }}
              />
            </div>
            <div className="mb-4">
              <label
                className="block text-sm font-bold text-black mb-2"
                htmlFor={`marks-${index}`}
              >
                Marks / CGPA
              </label>
              <motion.input
                type="text"
                id={`marks-${index}`}
                value={education.marks}
                onChange={(e) =>
                  handleEducationChange(index, "marks", e.target.value)
                }
                placeholder="Type here"
                className={`w-full border px-2 rounded-lg p-2 backdrop-blur-sm bg-white/30 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 ${
                  educationErrors[index] && "border-red-500"
                }`}
                whileHover={{ scale: 1.0 }}
                transition={{ duration: 0.2 }}
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-bold text-black mb-2">
                Start Date
              </label>
              <div className="flex">
             <motion.select
                value={education.startMonth}
                onChange={(e) =>
                  handleEducationChange(index, "startMonth", e.target.value)
                }
                className={`w-full border px-2 rounded-lg p-2 mr-2 backdrop-blur-sm bg-white/30 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 ${
                 education.startMonth ? 'text-black' : 'text-black'
                }`}
                transition={{ duration: 0.2 }}
              >
                <option value="" className="text-black">Month</option>
                {months.map((month) => (
                  <option key={month} value={month} className="text-black">
                    {month}
                  </option>
                ))}
             </motion.select>
                <motion.select
                  id="educationProgram"
                  value={education.startYear}
                  onChange={(e) => handleEducationChange(index, "startYear", e.target.value)}
                  className={`w-full border px-2 rounded-lg p-2 backdrop-blur-sm bg-white/30 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 ${
                    education.startYear ? 'text-black' : 'text-black'
                  }`}
                  whileHover={{ scale: 1.0 }}
                  transition={{ duration: 0.2 }}
                >
                  <option value="" className="text-black">Year</option>
                  {years.map((year) => (
                    <option key={year} value={year} className="text-black">
                      {year}
                    </option>
                  ))}
                </motion.select>
               
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-bold text-black mb-2">
                End Date (or Expected)
              </label>
              <div className="flex">
                <motion.select
                  value={education.endMonth}
                  onChange={(e) =>
                    handleEducationChange(index, "endMonth", e.target.value)
                  }
                  className={`w-full border mr-2 px-2 rounded-lg p-2 backdrop-blur-sm  bg-white/30 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 ${
                      education.endMonth ? 'text-black' : 'text-black'
                  }`}
                  transition={{ duration: 0.2 }}
                >
                  <option  value=""  className="text-black">Month</option>
                  {months.map((month) => (
                    <option key={month} value={month} className="text-black">
                      {month}
                    </option>
                  ))}
                </motion.select>
                <motion.select
                  value={education.endYear}
                  onChange={(e) =>
                    handleEducationChange(index, "endYear", e.target.value)
                  }
                  className={`w-full border px-2 rounded-lg p-2 backdrop-blur-sm bg-white/30 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 ${
                    education.endYear ? 'text-black' : 'text-black'
                  }`}
                  whileHover={{ scale: 1.0 }}
                  transition={{ duration: 0.2 }}
                >
                  <option value="" className="text-black">Year</option>
                  {years.map((year) => (
                    <option key={year} value={year} className="text-black">
                      {year}
                    </option>
                  ))}
                </motion.select>
              </div>
            </div>
          </motion.div>
        ))}
        <motion.button
          type="button"
          onClick={addEducation}
           className="px-4 py-2 bg-[#F6B63E] text-black font-medium rounded-full shadow-sm hover:bg-yellow-600 transition-all duration-300"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          + Add New Education
        </motion.button>

        <h2 className="text-2xl font-bold text-[#FBC02D] mb-6 text-center mt-12">Work Experience</h2>
        {workExperiences.map((work, index) => (
          <motion.div
            key={index}
            className="mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="mb-4">
              <label
                className="block text-sm font-bold text-black mb-2"
                htmlFor={`company-${index}`}
              >
                Company
              </label>
              <motion.input
                type="text"
                id={`company-${index}`}
                value={work.company}
                onChange={(e) =>
                  handleWorkExperienceChange(index, "company", e.target.value)
                }
                placeholder="Type here"
                className={`w-full border px-2 rounded-lg p-2 backdrop-blur-sm bg-white/30 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 ${
                  workExperienceErrors[index] && "border-red-500"
                }`}
                whileHover={{ scale: 1.0 }}
                transition={{ duration: 0.2 }}
              />
            </div>
            <div className="mb-4">
              <label
                className="block text-sm font-bold text-black mb-2"
                htmlFor={`position-${index}`}
              >
                Position
              </label>
              <motion.input
                type="text"
                id={`position-${index}`}
                value={work.position}
                onChange={(e) =>
                  handleWorkExperienceChange(index, "position", e.target.value)
                }
                placeholder="Type here"
                className={`w-full border px-2 rounded-lg p-2 backdrop-blur-sm bg-white/30 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 ${
                  workExperienceErrors[index] && "border-red-500"
                }`}
                whileHover={{ scale: 1.0 }}
                transition={{ duration: 0.2 }}
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-bold text-black mb-2">
                Start Date
              </label>
              <div className="flex">
                <motion.select
                  value={work.workStartMonth}
                  onChange={(e) =>
                    handleWorkExperienceChange(index, "workStartMonth", e.target.value)
                  }
                  className={`w-full border px-2 mr-2 rounded-lg p-2 backdrop-blur-sm bg-white/30 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 ${
                    work.workStartMonth ? 'text-black' : 'text-black'
                  }`}
                  transition={{ duration: 0.2 }}
                >
                  <option value="" className="text-black">Month</option>
                  {months.map((month) => (
                    <option key={month} value={month} className="text-black">
                      {month}
                    </option>
                  ))}
                </motion.select>
                <motion.select
                  value={work.workStartYear}
                  onChange={(e) =>
                    handleWorkExperienceChange(index, "workStartYear", e.target.value)
                  }
                  className={`w-full border px-2 rounded-lg p-2 backdrop-blur-sm bg-white/30 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 ${
                    work.workStartYear ? 'text-black' : 'text-black'
                  }`}
                  whileHover={{ scale: 1.0 }}
                  transition={{ duration: 0.2 }}
                >
                  <option value="" className="text-black">Year</option>
                  {years.map((year) => (
                    <option key={year} value={year} className="text-black">
                      {year}
                    </option>
                  ))}
                </motion.select>
              </div>
            </div>
            <div className="mb-4">
              <input
                type="checkbox"
                id={`isStillWorking-${index}`}
                checked={work.isStillWorking}
                onChange={() =>
                  handleWorkExperienceChange(index, "isStillWorking", !work.isStillWorking)
                }
                className="mr-2"
              />
              <label htmlFor={`isStillWorking-${index}`} className="text-sm font-bold text-black">
                Still Working
              </label>
            </div>
           {!work.isStillWorking && (
              <div className="mb-4">
                <label className="block text-sm font-bold text-black mb-2">
                  End Date (or Expected)
                </label>
                <div className="flex">
                  <motion.select
                    value={work.workEndMonth}
                    onChange={(e) =>
                      handleWorkExperienceChange(index, "workEndMonth", e.target.value)
                    }
                    className={`w-full border px-2 mr-2 rounded-lg p-2 backdrop-blur-sm bg-white/30 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 ${
                      work.workEndMonth ? 'text-black' : 'text-black'
                    }`}
                    whileHover={{ scale: 1.0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <option value="" className="text-black">Month</option>
                    {months.map((month) => (
                      <option key={month} value={month} className="text-black">
                        {month}
                      </option>
                    ))}
                  </motion.select>

                  <motion.select
                    value={work.workEndYear}
                    onChange={(e) =>
                      handleWorkExperienceChange(index, "workEndYear", e.target.value)
                    }
                    className={`w-full border px-2 rounded-lg p-2 backdrop-blur-sm bg-white/30 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 ${
                      work.workEndYear ? 'text-black' : 'text-black'
                    }`}
                    whileHover={{ scale: 1.0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <option value="" className="text-black">Year</option>
                    {years.map((year) => (
                      <option key={year} value={year} className="text-black">
                        {year}
                      </option>
                    ))}
                  </motion.select>
                </div>
              </div>
            )}            
          </motion.div>
        ))}
        <motion.button
          type="button"
          onClick={addWorkExperience}
         className="px-4 py-2 bg-[#F6B63E] text-black font-medium rounded-full shadow-sm hover:bg-yellow-600 transition-all duration-300"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
         + Add Work Experience
        </motion.button>
      </form>
    </div>
  );
};

export default Step2;
