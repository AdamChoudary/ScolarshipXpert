"use client";
import { useSignIn } from "@clerk/nextjs";
import { useState } from "react";
import Image from "next/image";
import myimage from "/public/assets/2.jpeg"; // Ensure the path is correct
import Navbar from "@/app/components/Navbar2"; // Using the provided Navbar component
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FaGoogle, FaApple, FaLinkedin, FaEye, FaEyeSlash } from "react-icons/fa";
import { Label } from "@/components/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import yimage from "/public/google.jpg";
import image from "/public/linkdin.jpg";

const SignIn = () => {
  const { signIn, isLoaded, setActive } = useSignIn();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [keepMeLoggedIn, setKeepMeLoggedIn] = useState(false);
  const router = useRouter();

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isLoaded) return;
    try {
      const signInAttempt = await signIn.create({
        identifier: email,
        password,
        strategy: "password",
      });
      const { createdSessionId } = signInAttempt;
      if (createdSessionId) {
        await setActive({ session: createdSessionId });
        // Clerk manages session persistence automatically
        router.push("/"); // Redirect to a welcome page or home page
      } else {
        console.log("Failed to sign in");
      }
    } catch (error) {
      console.error("Error during sign in", error);
    }
  };

  const handleOAuthSignIn = async (provider: "oauth_google" | "oauth_apple" | "oauth_linkedin_oidc") => {
    if (!isLoaded) return;
    try {
      await signIn.authenticateWithRedirect({
        strategy: provider,
        redirectUrl: window.location.origin + "/",
        redirectUrlComplete: "http://localhost:3000",
      });
    } catch (error) {
      console.error("Error during OAuth sign in", error);
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen">
      <Image
        src={myimage}
        alt="Background image"
        fill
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
        <h1 className="text-3xl font-bold mb-4 text-center text-amber-400">Sign in</h1>
        <form onSubmit={handleSignIn} className="space-y-4 w-full">
          <Label>
            <Input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              type="email"
              required
              className="p-3 border border-gray-500 rounded-lg w-full bg-transparent text-white placeholder-gray-300 focus:ring-2 focus:ring-amber-500"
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
                className="p-3 border my-2 border-gray-500 rounded-lg w-full bg-transparent text-white placeholder-gray-300 focus:ring-2 focus:ring-amber-500"
              />
              <div
                className="absolute inset-y-0 right-3 flex items-center cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash className="text-gray-300" /> : <FaEye className="text-gray-300" />}
              </div>
            </div>
          </Label>
          <div className="flex justify-between items-center text-sm mb-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="mr-2"
                checked={keepMeLoggedIn}
                onChange={() => setKeepMeLoggedIn(!keepMeLoggedIn)}
              />
              Keep me logged in
            </label>
            <a href="#" className="text-amber-500 font-bold">Forgot password</a>
          </div>
          <motion.button
            type="submit"
            className="p-3 bg-[#FBC02D] text-black font-bold rounded-lg w-full hover:bg-amber-500 focus:ring-2 focus:ring-amber-500"
            whileHover={{ scale: 1.05 }}
          >
            Login
          </motion.button>
        </form>
        <div className="my-4 w-full flex flex-row items-center justify-center">
          <hr className="w-2/3 border-t border-white" />
          <span className="px-2 text-sm text-white w-full">OR LOGIN WITH EMAIL</span>
          <hr className="w-2/3 border-t border-white" />
        </div>
        <div className="flex space-x-4 my-4 ">
          <motion.button
            onClick={() => handleOAuthSignIn("oauth_google")}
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
            onClick={() => handleOAuthSignIn("oauth_apple")}
            className=" bg-white mx-1 my-1 text-black rounded-full hover:bg-gray-200 flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
          >
            <FaApple className="text-black h-6 w-7 rounded-full" />
          </motion.button>
          <motion.button
            onClick={() => handleOAuthSignIn("oauth_linkedin_oidc")}
            className=" text-black rounded-full flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
          >
            <Image
        src={image}
        alt="linkdin"
        quality={100}
        className="h-9 w-9 z-0 fit "
      />
          </motion.button>
        </div>
        <p className="text-sm font-normal text-white">
          Don’t have an account yet? <a href="/sign-up" className="text-amber-500 font-bold">Sign up</a>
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

export default SignIn;
