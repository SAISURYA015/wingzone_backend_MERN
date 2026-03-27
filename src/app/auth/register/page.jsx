"use client";
import { FcGoogle } from "react-icons/fc";
import { IoLogoFacebook } from "react-icons/io";
import { FaApple } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

export default function Register() {
  return (
    <div className="min-h-screen flex bg-black">
      {/* Main Container */}
      <div className="flex w-full max-w-7xl rounded-3xl overflow-hidden">
        {/* LEFT SIDE */}
        <div className="w-1/2 bg-gray-100 px-13 pt-10 flex flex-col  justify-center">
          <h2 className="text-3xl text-center font-bold mb-2">
            Create Account
          </h2>
          {/* Social Login */}
          <div className="flex gap-6 justify-center mb-6">
            <Link href="#">
              <FcGoogle size={30} />
            </Link>
            <Link href="#">
              <IoLogoFacebook className=" text-blue-400 " size={30} />
            </Link>
            <Link href="#">
              <FaApple size={30} />
            </Link>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-3">
            <div className="flex-1 h-[1px] bg-gray-300"></div>
            <span className="text-gray-500 text-sm">or</span>
            <div className="flex-1 h-[1px] bg-gray-300"></div>
          </div>


          {/* Name */}
          <div className="mb-5">
            <div className="relative mt-2">
              <input
                type="text"
                placeholder="Name"
                className="w-3/4 border rounded-xl px-4 py-3 mt-2"
              />
            </div>
          </div>

          {/* Email */}
          <div className="mb-5">
            <div className="relative mt-2">
              <input
                type="text"
                placeholder="Enter Email / Phone"
                className="w-3/4 border rounded-xl px-4 py-3 mt-2"
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-4">
            <div className="relative mt-2">
              <input
                type="password"
                placeholder="Enter Password"
                className="w-3/4 border rounded-xl px-4 py-3"
              />
            </div>
          </div>

          {/* Remember + Login */}
          <div className="flex flex-col gap-6  items-start justify-start mb-6">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" />I agree to all the{" "}
              <span className="text-red-600 underline">
                {" "}
                terms and Conditions
              </span>
            </label>

            <button className="bg-red-500 text-white px-6 py-2 rounded-lg font-semibold mr-40">
              Create
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-1/2 relative bg-[url('/images/login/login_bg.png')] bg-cover bg-center flex items-center justify-center">
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/70"></div>

          {/* Content */}
          <div className="relative text-center text-white px-10">
            {/* Logo */}
            <div className="flex justify-center mb-6">
              <Image
                src="/images/home/wingzoneLogo.png"
                alt="Blaze Kebabs"
                width={220}
                height={120}
                className="rounded-xl"
              />
            </div>

            <h2 className="text-3xl font-bold mb-4 leading-snug">
              Already Have a Account ?
            </h2>

            <button className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-lg font-semibold">
              Login In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
