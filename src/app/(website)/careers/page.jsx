"use client";
import React from "react";
import NavBar from "../_components/NavBar";
import Image from "next/image";
import Footer from "../_components/Footer";
import { Utensils, BadgePercent, IdCard } from "lucide-react";

import { useState } from "react";
import { Star } from "lucide-react";
import FindJobs from "../_components/Findjobs";
import Link from "next/link";

const Career = () => {
  return (
    <div className="bg-[#FFEFEB] ">
      <NavBar active="careers" />
      {/* banner */}
      <div className="relative w-full h-100">
        <Image
          src="/images/careers/careers_banner.png"
          alt="careers-banner"
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <h1 className="absolute top-[50%] left-10 flex items-center justify-center text-white text-4xl font-bold [text-shadow:2px_2px_4px_rgba(0,0,0,0.7)] animate-right">
          JOB OPPORTUNITIES
        </h1>
      </div>
      {/* content page */}
      <section className="max-w-6xl mx-auto px-10 py-5">
        <div className="py-2">
          <p className="text-gray-700">
            Great wings and incredible flavor are what we do. We’ve been doing
            this since 1991. Over the years, we’ve gone from a dream at the
            University of Florida to a growing brand in over 60 locations
            throughout the United States and abroad.
          </p>
          <p className="text-gray-700 py-2">
            As Wing Zone continues to grow, with new franchise locations opening
            across the country, we've been named as one of the fastest-growing
            franchise concepts in the industry by Inc. Magazine, Success
            Magazine, and Entrepreneur Magazine. We've even been featured on the
            Food Network, ESPN, CNBC, and Fox Business News.
          </p>
        </div>
        <div className="relative w-full h-100">
          <Image
            src="/images/careers/careersTeam.png"
            alt="careers-banner"
            fill
            className="object-cover"
          />
        </div>
      </section>
      <WhyJoinUs />
      <Testimonials />
      <FindJobs />
      <JobsList />
      <Footer active="careers" />
    </div>
  );
};

export default Career;

function WhyJoinUs() {
  const data = [
    {
      icon: <Utensils size={36} className="text-white" />,
      title: "FREE EMPLOYEE MEALS",
    },
    {
      icon: <IdCard size={36} className="text-white" />,
      title: "EMPLOYEE ASSISTANCE PROGRAM FOR EMPLOYEE AND FAMILY",
    },
    {
      icon: <BadgePercent size={36} className="text-white" />,
      title: "DISCOUNTED MEALS",
    },
  ];

  return (
    <section className="py-2">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl font-bold mb-12">WHY JOIN US</h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {data.map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              {/* Icon Box */}
              <div className="bg-[#2CA8C2] w-24 h-24 flex items-center justify-center rounded-lg mb-6">
                {item.icon}
              </div>

              {/* Text */}
              <p className="font-semibold text-sm md:text-base max-w-55">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    { name: "Sabo Masties", role: "Founder @ Rolex" },
    { name: "Sam", role: "Founder @ Migelko" },
    { name: "Mansur", role: "Founder @ Google" },
    { name: "John", role: "Founder @ Tesla" },
    { name: "Alex", role: "Founder @ Apple" },
  ];

  const [index, setIndex] = useState(1);

  const next = () => {
    setIndex((prev) => (prev === testimonials.length - 2 ? 1 : prev + 1));
  };

  const prev = () => {
    setIndex((prev) => (prev === 1 ? testimonials.length - 2 : prev - 1));
  };

  return (
    <section className="py-4 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-2">TESTIMONIALS</h2>

        <div className="bg-[#FFEFEB] py-8 rounded-md overflow-hidden">
          {/* Slider */}
          <div
            className="flex transition-transform duration-500"
            style={{
              transform: `translateX(calc(50% - ${(index + 0.5) * 320}px))`,
            }}
          >
            {testimonials.map((item, i) => {
              const isCenter = i === index;

              return (
                <div
                  key={i}
                  className={`mx-4 transition-all duration-500 
                  ${isCenter ? "scale-110 z-10" : "scale-90 opacity-70"}
                  `}
                >
                  <div className="bg-white p-8 w-[300px] shadow">
                    {/* Stars */}
                    <div className="flex text-orange-400 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>

                    <p className="text-gray-600 text-sm mb-6">
                      Yet preference connection unpleasant yet melancholy but
                      end appearance.
                    </p>

                    <div>
                      <p className="font-semibold text-sm">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.role}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex justify-center mt-10">
            <div className="flex rounded overflow-hidden shadow">
              <button onClick={prev} className="px-6 py-3 bg-white">
                ←
              </button>
              <button
                onClick={next}
                className="px-6 py-3 bg-[#E7603E] text-white"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// function FindJobs() {
//   return (
//     <div className="bg-[#fff1ed]">
//       <h2 className="text-3xl font-bold mb-2 px-20">FIND MY JOBS</h2>
//       <section
//         className="bg-cover bg-center py-8"
//         style={{
//           backgroundImage: "url('/images/careers/fijob.png')", // your background image
//         }}
//       >
//         <div className="max-w-6xl mx-auto px-6 text-white">
//           {/* Form Grid */}
//           <div className="grid md:grid-cols-3 gap-6 mb-10">
//             {/* Zip Code */}
//             <div>
//               <label className="block text-sm font-semibold mb-2">
//                 ZIP CODE
//               </label>
//               <input
//                 type="text"
//                 className="w-full bg-gray-200 rounded-md h-12 px-4 text-black outline-none"
//               />
//             </div>

//             {/* Position */}
//             <div>
//               <label className="block text-sm font-semibold mb-2">
//                 POSITION
//               </label>
//               <input
//                 type="text"
//                 className="w-full bg-gray-200 rounded-md h-12 px-4 text-black outline-none"
//               />
//             </div>

//             {/* Type */}
//             <div>
//               <label className="block text-sm font-semibold mb-2">TYPE</label>
//               <input
//                 type="text"
//                 className="w-full bg-gray-200 rounded-md h-12 px-4 text-black outline-none"
//               />
//             </div>
//           </div>

//           {/* Button */}
//           <div className="flex justify-center">
//             <button className="bg-[#E7603E] text-white font-semibold px-12 py-3 rounded-sm hover:bg-[#d55233] transition">
//               Find Jobs
//             </button>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

function JobsList() {
  const jobs = [
    {
      title: "Kitchen Production Manager",
      location: "Hyderabad",
      date: "25-03-26",
      slug: "kitchen-production-manager",
      desc: "The Kitchen Production Manager at Wing Zone is responsible foroverseeing daily kitchen operations, ensuring consistent food quality, maintaining hygiene standards, managing kitchen staff, and optimizing production efficiency. This role plays a critical part in delivering high-quality chicken wings and menu items while maintaining speed and cost control...",
    },
    {
      title: "Line Cook / Prep Cook",
      location: "Bangalore",
      date: "28-03-26",
      slug: "line-cook",
      desc: "The Kitchen Production Manager at Wing Zone is responsible foroverseeing daily kitchen operations, ensuring consistent food quality, maintaining hygiene standards, managing kitchen staff, and optimizing production efficiency. This role plays a critical part in delivering high-quality chicken wings and menu items while maintaining speed and cost control...",
    },
  ];

  return (
    <section className="bg-[#e6dcdc] py-10">
      <div className="max-w-6xl mx-auto px-6 space-y-6">
        {jobs.map((job, index) => (
          <div
            key={index}
            className="bg-gray-200 rounded-md p-6 flex flex-col md:flex-row md:items-center md:justify-between"
          >
            {/* Left Content */}
            <div className="max-w-2xl">
              <h3 className="text-[#E7603E] font-semibold text-sm mb-1">
                {job.title}
              </h3>

              <p className="text-xs text-gray-600 mb-3">{job.location}</p>

              <p className="text-sm text-gray-700 leading-relaxed text-justify">
                {job.desc}
                <Link
                  href={`/careers/jobdetail/${job.slug}`}
                  className="text-[#E7603E]"
                >
                  Read More
                </Link>
              </p>
            </div>

            {/* Right Date */}
            <div className="text-sm text-gray-700 mt-4 md:mt-0 md:ml-10 whitespace-nowrap">
              {job.date}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
