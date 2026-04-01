'use client';
import React, { useState, useEffect } from "react";
import Step1 from "@/app/components/Step1";
import Step2 from "../components/Step2";
import Step3 from "@/app/components/Step3";
import Step4 from "@/app/components/Step4";
import { IoArrowBack } from "react-icons/io5";
import { motion } from "framer-motion";
import Image from 'next/image';
import Navbar2 from '@/app/components/Navbar2';
import myimage from "/public/2.jpeg";
import yimage from '/public/Minimap.jpg';
import { useRouter } from "next/navigation";
import Resume from "../components/Resume";
import dynamic from "next/dynamic";
import Footer from "../components/Footer2";

interface FormData {
  name?: string;
  email?: string;
  dateOfBirth?: string;
  phone?: string;
  nationality?: string;
  gender?: string;
  languages?: Array<{ language: string; level: string }>;
  education?: Array<any>;
  workexperience?: Array<any>;
  program?: string;
  country?: string;
  state?: string;
  city?: string;
  isInternationalTransfer?: boolean;
  universityFeeFrom?: string;
  universityFeeTo?: string;
  livingExpenseFrom?: string;
  livingExpenseTo?: string;
  educationSponsor?: string;
  otherSponsor?: string;
}

const Page: React.FC = () => {
  const stepNames: string[] = [
    "Personal Information",
    "Education & Work Experience",
    "Education Program",
    "Budget",
  ];
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [formData, setFormData] = useState<FormData>({});
  const [resumeData, setResumeData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [submitHandler, setSubmitHandler] = useState<() => void>(() => () => {});
  const [isFinalSubmit, setIsFinalSubmit] = useState<boolean>(false);

  const LottieAnimation = dynamic(() => import("../components/Animation"), {
    ssr: false,
  });

  const LottieAnimation2 = dynamic(() => import("../components/Animation2"), {
    ssr: false,
  });

  const nextStep = () => {
    if (currentStep < stepNames.length) {
      submitHandler();
      setCurrentStep(currentStep + 1);
    } else if (currentStep === stepNames.length) {
      submitHandler();
      setIsFinalSubmit(true);
    }
  };

  const goToStep = (step: number) => {
    setCurrentStep(step);
  };

  const router = useRouter();

  useEffect(() => {
    if (resumeData) {
      setCurrentStep(1);
    }
  }, [resumeData]);

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFileSelect = async (file: File) => {
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(
        "https://oriented-sensible-hound.ngrok-free.app/totext",
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Failed to upload file");
      }

      const data = await response.json();
      setResumeData(data);
      console.log(data);
    } catch (error) {
      console.error("Error uploading file:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStepSubmit = (stepData: any) => {
    setFormData((prevData) => {
      const newData = { ...prevData, ...stepData };
      return newData;
    });
    if (currentStep < stepNames.length) {
      setCurrentStep((prevStep) => prevStep + 1);
    } else {
      handleFinalSubmit();
    }
  };

  useEffect(() => {
    console.log("formData changed:", formData);
  }, [formData]);

  const handleFinalSubmit = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "https://silkworm-promoted-simply.ngrok-free.app/consultation",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );
      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      const data = await response.json();
      console.log("Success:", data);
      localStorage.setItem("response", JSON.stringify(data));
      setLoading(false);
      router.push("/resume/response");
    } catch (error) {
      console.error("Error:", error);
      setLoading(false);
    }
    setIsFinalSubmit(false); // Reset the trigger
  };

  useEffect(() => {
    if (isFinalSubmit) {
      handleFinalSubmit();
    }
  }, [isFinalSubmit]);

  const getStepComponent = () => {
    switch (currentStep) {
      case 1:
        return <Step1 onSubmit={handleStepSubmit} initialData={resumeData} setSubmitHandler={setSubmitHandler} />;
      case 2:
        return <Step2 onSubmit={handleStepSubmit} initialData={resumeData} setSubmitHandler={setSubmitHandler} />;
      case 3:
        return <Step3 onSubmit={handleStepSubmit} initialData={resumeData} setSubmitHandler={setSubmitHandler} />;
      case 4:
        return <Step4 onSubmit={handleStepSubmit} initialData={resumeData} setSubmitHandler={setSubmitHandler} />;
      default:
        return null;
    }
  };

  return (
    <div className="relative">
      {currentStep === 0 && (
        <div className="overflow-hidden inset-0 z-0">
          <Image
            src={myimage}
            alt="Background image"
            fill
            quality={100}
            className="z-0 cover fill "
          />
        </div>
      )}
      <div
        className={`min-h-screen relative z-10 ${
          currentStep !== 0 ? "bg-white" : ""
        }`}
      >
        <Navbar2 />

        {currentStep > 0 && (
          <div className="mt-32 lg:mb-4 text-center">
            <div className="text-5xl font-extrabold text-black">
              {stepNames[currentStep - 1]}
            </div>
          </div>
        )}

        <div className="w-full h-32 flex justify-center items-center">
          {currentStep > 0 && (
            <div className="lg:flex items-center hidden justify-center md:justify-start">
              {stepNames.map((_, index: number) => (
                <React.Fragment key={index}>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`step text-md w-20 h-20 rounded-full flex items-center justify-center border ${
                      index < currentStep
                        ? "highlighted font-bold text-black"
                        : "text-[#A6A6A6] font-bold border-[#D8D8D8] "
                    }`}
                    onClick={() => goToStep(index + 1)}
                  >
                    {`Step ${index + 1}`}
                  </motion.div>
                  {index < stepNames.length - 1 && (
                    <motion.div
                      whileHover={{ scaleX: 1.2 }}
                      className={`line ${
                        index < currentStep - 1 ? "line-highlighted" : ""
                      }`}
                    ></motion.div>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>

        <div className="mt-4">
          {currentStep === 0 ? (
            loading ? (
              <div className="flex justify-center items-center h-64">
                <LottieAnimation2 />
              </div>
            ) : (
              <Resume onFileSelect={handleFileSelect} />
            )
          ) : (
            getStepComponent()
          )}
        </div>

        <div className="flex justify-center mb-20">
          <div className="w-[30rem] gap-10 flex justify-center">
            {currentStep > 0 && (
              <div className="mt-4">
                <button
                  className="p-3 hover:bg-yellow-400 rounded flex border-2 border-dashed border-yellow-400 hover:duration-500"
                  onClick={prevStep}
                >
                  <IoArrowBack className="text-black " />
                </button>
              </div>
            )}
            {currentStep < stepNames.length && currentStep > 0 && (
              <div className="mt-4">
                <button
                  className="px-6 py-2 bg-[#FBC02D] text-black rounded"
                  onClick={nextStep}
                >
                  Next
                </button>
              </div>
            )}
            {currentStep === 0 && (
              <div className="mt-4">
                <button
                  className="px-6 py-2 bg-[#FBC02D] text-black font-medium rounded"
                  onClick={nextStep}
                  disabled={loading}
                >
                  {loading ? "Loading ..." : "Next"}
                </button>
              </div>
            )}
            {currentStep === stepNames.length && (
              <div className="mt-4">
                <button
                  className="px-6 py-2 bg-yellow-400 text-black rounded"
                  onClick={nextStep}
                  disabled={loading}
                >
                  {loading ? "Loading ..." : "Submit"}
                </button>
              </div>
            )}
          </div>
        </div>
        {/* Footer Section */}
        <Footer />
      </div>
    </div>
  );
};

export default Page;
