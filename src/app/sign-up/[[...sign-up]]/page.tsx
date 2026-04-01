"use client";
import { useSignUp } from "@clerk/nextjs";
import { useState } from "react";
import Image from "next/image";
import myimage from "/public/assets/2.jpeg";
import yimage from "/public/google.jpg";
import image from "/public/linkdin.jpg";
import Navbar from "@/app/components/Navbar2";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FaGoogle, FaApple, FaLinkedin, FaEye, FaEyeSlash } from "react-icons/fa";
import { Label } from "@/components/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const Signup = () => {
  const { signUp, isLoaded, setActive } = useSignUp();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoaded) return;
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    try {
      const sign = await signUp.create({
        emailAddress: email,
        password,
        firstName,
        lastName,
      });
      await signUp.prepareEmailAddressVerification();
      const verificationCode = prompt("Enter the code you received")!;
      await signUp.attemptEmailAddressVerification({ code: verificationCode });
      await setActive({ session: sign.createdSessionId });
      router.push("/welcome");
    } catch (error) {
      console.error("Error during sign up", error);
    }
  };

  const handleOAuthSignUp = async (provider: "oauth_google" | "oauth_apple" | "oauth_linkedin_oidc") => {
    if (!isLoaded) return;
    try {
      await signUp.authenticateWithRedirect({
        strategy: provider,
        redirectUrl: window.location.origin + "/",
        redirectUrlComplete: "/",
      });
    } catch (error) {
      console.error("Error during OAuth sign up", error);
    }
  };

  return (
    <div className="relative flex flex-col items-center  justify-center min-h-screen">
      <Image
        src={myimage}
        alt="Background image"                
        layout="fill"
        objectFit="cover"
        quality={100}
        className="absolute z-0"
      />
      <div className="absolute inset-0 z-0"></div>
      <Navbar />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-col items-center mt-auto mb-20 p-8 rounded-xl backdrop-blur-sm bg-black/50 text-white shadow-lg max-w-md w-full"
      >
        <h1 className="text-3xl font-bold mb-4 text-center text-amber-400">Sign up</h1>
        <form onSubmit={handleSignUp} className="space-y-4 w-full">
          <LabelInputContainer>
            <Input
              id="firstName"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Enter your first name"
              type="text"
              required
              className="p-3 border border-gray-500 my-2 rounded-lg w-full bg-transparent text-white placeholder-gray-300 focus:ring-2 focus:ring-amber-500"
            />
          </LabelInputContainer>
          <Label>
            <Input
              id="lastName"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Enter your last name"
              type="text"
              required
              className="p-3 border border-gray-500 rounded-lg w-full bg-transparent text-white placeholder-gray-300 focus:ring-2 focus:ring-amber-500"
            />
          </Label>
          <Label>
            <Input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              type="email"
              required
              className="p-3 border border-gray-500 my-2 rounded-lg w-full bg-transparent text-white placeholder-gray-300 focus:ring-2 focus:ring-amber-500"
            />
          </Label>
          <Label>
            <div className="relative w-full">
              <Input
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                type={showPassword ? "text" : "password"}
                required
                className="p-3 border border-gray-500 rounded-lg w-full bg-transparent text-white placeholder-gray-300 focus:ring-2 focus:ring-amber-500"
              />
              <div
                className="absolute inset-y-0 right-3 flex items-center cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash className="text-gray-300" /> : <FaEye className="text-gray-300" />}
              </div>
            </div>
          </Label>
          <Label>
            <div className="relative w-full">
              <Input
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                type={showConfirmPassword ? "text" : "password"}
                required
                className="p-3 border border-yellow-500 my-2 rounded-lg w-full bg-transparent text-white placeholder-gray-300 focus:ring-2 focus:ring-amber-500"
              />
              <div
                className="absolute inset-y-0 active:border-yellow-300 right-3 flex items-center cursor-pointer"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FaEyeSlash className="text-gray-300" /> : <FaEye className="text-gray-300" />}
              </div>
            </div>
          </Label>
          <motion.button
            type="submit"
            className="p-3 bg-[#FBC02D] text-black text-md font-semibold rounded-lg w-full hover:bg-amber-500 focus:ring-2 focus:ring-amber-500"
            whileHover={{ scale: 1.05 }}
          >
            Sign up
          </motion.button>
        </form>
        <div className="my-4 w-full flex flex-row items-center justify-center">
          <hr className="w-2/3 border-t border-white" />
          <span className="px-2 text-sm text-white w-full">OR LOGIN WITH EMAIL</span>
          <hr className="w-2/3 border-t border-white" />
        </div>
        <div className="flex space-x-4 mb-4 ">
          <motion.button
            onClick={() => handleOAuthSignUp("oauth_google")}
            className=" rounded-full flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
          >
            <Image
        src={yimage}
        alt="google"
        quality={100}
        className="h-7 w-7 p-1 z-0 fit bg-white rounded-full"
      />
          </motion.button>
          <motion.button
            onClick={() => handleOAuthSignUp("oauth_apple")}
            className=" bg-white mx-1 my-1 text-black rounded-full hover:bg-gray-200 flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
          >
            <FaApple className="text-black h-6 w-7 rounded-full" />
          </motion.button>
          <motion.button
            onClick={() => handleOAuthSignUp("oauth_linkedin_oidc")}
            className=" rounded-full text- flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
          >
           <Image
        src={image}
        alt="linkdin"
        quality={100}
        className="h-9 w-9 z-0 fit"
      />
          </motion.button>
        </div>
        <p className="text-sm font-normal text-white">
          Already have an account? <a href="/sign-in" className="text-amber-500 font-bold">Login</a>
        </p>
      </motion.div>
    </div>
  );
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex flex-col space-y-2 w-full", className)}>
      {children}
    </div>
  );
};

export default Signup;
