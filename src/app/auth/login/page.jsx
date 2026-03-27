"use client";

import { useAuth } from "@/context/AuthContext";
import { Eye, EyeOff, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function SignIn() {
  const [showPassword, setShowPassword] = useState(false);
  const { isLoginOpen, closeLogin } = useAuth();

  if (!isLoginOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      {/* Modal */}
      <div className="relative w-full max-w-md bg-white rounded-2xl p-6 shadow-xl">
        {/* Close Button */}
        <button
          onClick={closeLogin}
          className="absolute top-4 right-4 text-gray-400 hover:text-black cursor-pointer"
        >
          <X size={20} />
        </button>

        {/* Logo */}
        <div className="flex justify-center mb-3">
          <Image
            src="/images/home/wingzoneLogo.png" // replace with your logo
            alt="logo"
            width={150}
            height={150}
          />
        </div>

        {/* Title */}
        <h2 className="text-center text-2xl font-bold text-[#E7603E]">
          Login
        </h2>

        <p className="text-center text-gray-500 text-sm mt-2">
          Log in to unlock bold bites and big cravings.
        </p>

        {/* Phone */}
        <div className="mt-6">
          <label className="text-gray-700 font-medium">
            <span className="text-[#E7603E]">*</span> Phone Number
          </label>

          <div className="flex mt-2 border rounded-lg overflow-hidden">
            <span className="px-3 flex items-center bg-gray-100 text-gray-600">
              +91
            </span>
            <input
              type="text"
              placeholder="Enter your phone number"
              className="w-full px-3 py-2 outline-none"
            />
          </div>
        </div>

        {/* Password */}
        <div className="mt-4">
          <label className="text-gray-700 font-medium">
            <span className="text-[#E7603E]">*</span> Password
          </label>

          <div className="flex items-center mt-2 border rounded-lg px-3">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              className="w-full py-2 outline-none"
            />

            <button
              onClick={() => setShowPassword(!showPassword)}
              type="button"
              className="text-gray-400"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Terms */}
        <p className="text-xs text-gray-500 mt-4 text-center">
          By login to blaze kebab’s you accept all{" "}
          <span className="text-[#E7603E] cursor-pointer">
            Terms & Conditions
          </span>
        </p>

        {/* Login Button */}
        <button className="w-full mt-5 bg-[#E7603E] text-white py-3 rounded-full font-semibold hover:bg-[#E7603E] transition">
          LOGIN
        </button>

        {/* Bottom Links */}
        <div className="flex justify-between mt-4 text-sm">
          <span className="text-gray-600 cursor-pointer">Forgot password?</span>
          <span className="text-[#E7603E] font-medium cursor-pointer">
            create an account
          </span>
        </div>
      </div>
    </div>
  );
}
