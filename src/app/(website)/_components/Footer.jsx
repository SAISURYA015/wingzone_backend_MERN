"use client";
import { useState } from "react";
import Link from "next/link";
import React from "react";
import { LuFacebook, LuInstagram, LuYoutube } from "react-icons/lu";
import { RiTwitterXFill } from "react-icons/ri";

const Footer = ({ active: defaultActive = "home" }) => {
  const [active, setActive] = useState(defaultActive);
  const links = [
    { id: "newsfeed", label: "NEWS/FEED", href: "/news-feed", type: "page" },
    {
      id: "nutritionalinformation",
      label: "NUTRIONAL INFORMATION",
      href: "/pdf/Wing-Zone-Nutritonal-Information.pdf",
      type: "pdf",
    },
    {
      id: "allergeninfo",
      label: "ALLERGEN INFO",
      href: "/pdf/Food-Allergen-Listing.pdf",
      type: "pdf",
    },
    { id: "franchise", label: "FRANCHISING", href: "/franchise", type: "page" },
    { id: "careers", label: "CAREERS", href: "/careers", type: "page" },
    { id: "contactus", label: "CONTACT US", href: "/contactus", type: "page" },
  ];

  return (
    <>
      <footer className="max-w-7xl mx-auto">
        <div className="bg-[#01171c] text-white px-10 py-5">
          <div className="grid grid-cols-1 lg:grid-cols-6 items-center">
            <div className="flex flex-wrap lg:flex-nowrap justify-center lg:col-span-4 gap-10 py-5 text-sm md:text-md whitespace-nowrap">
              {/* {links.map((item) => {
                return (
                  // <a
                  //   key={item.id}
                  //   href={item.href}
                  //   target={item.type === "pdf" ? "_blank" : "_self"}
                  //   rel={item.type === "pdf" ? "noopener noreferrer" : ""}
                  //   className={`text-center rounded-2xl text-md font-semibold hover:scale-110 transition-all duration-75 ease-in-out ${
                  //     active === item.id ? "text-[#D23333]" : ""
                  //   }`}
                  // >
                  //   {item.label}
                  // </a>
                  
                );
              })} */}
              {links.map((item) =>
                item.type === "pdf" ? (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setActive(item.id)}
                    className={`font-semibold ${
                      active === item.id ? "text-[#D23333]" : ""
                    }`}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setActive(item.id)}
                    className={`font-semibold ${
                      active === item.id ? "text-[#D23333]" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </div>
            <div className="grid lg:flex justify-center items-center lg:justify-end gap-4 lg:col-span-2 font-semibold whitespace-nowrap pb-5 lg:pb-1">
              <div className="text-center text-md">FOLLOW US</div>
              <div className="flex gap-5">
                <div className="animate-pulse hover:scale-110 transition-all duration-75 ease-in-out cursor-pointer">
                  <LuFacebook size={25} />
                </div>
                <div className="animate-pulse hover:scale-110 transition-all duration-75 ease-in-out cursor-pointer">
                  <RiTwitterXFill size={22} />
                </div>
                <div className="animate-pulse hover:scale-110 transition-all duration-75 ease-in-out cursor-pointer">
                  <LuYoutube size={25} />
                </div>
                <div className="animate-pulse hover:scale-110 transition-all duration-75 ease-in-out cursor-pointer">
                  <LuInstagram size={25} />
                </div>
              </div>
            </div>
          </div>
          <div className="border border-gray-500"></div>
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="flex flex-wrap lg:flex-nowrap justify-center lg:justify-start gap-2 py-2 text-sm md:text-md whitespace-nowrap">
              <a href="https://wingzone.com/" target="_blank">
                <div className="relative inline-block p-[2px] rounded-md overflow-hidden">
                  {/* rotating shine border */}
                  <div className="absolute inset-0 rounded-md" />

                  {/* actual button */}
                  <div
                    className="relative z-10 px-3 py-1 bg-[#072c2c] border-2 border-transparent 
    font-semibold text-md flex items-center gap-2 rounded-md text-white"
                  >
                    <img
                      src="/images/flags/usa.png"
                      alt="usa"
                      className="h-4 w-4"
                    />
                    USA
                  </div>
                </div>
              </a>
              <a href="https://wzdemo.blazekebabs.com/" target="_blank">
                <div className="relative inline-block p-[2px] rounded-md overflow-hidden">
                  {/* rotating shine border */}
                  <div
                    className="absolute inset-0 rounded-md animate-circular-shine 
    bg-[conic-gradient(from_0deg,transparent,white,transparent_25%)]"
                  />

                  {/* actual button */}
                  <div
                    className="relative z-10 px-3 py-1 bg-[#072c2c] border border-white
    font-semibold text-md flex items-center gap-2 rounded-md text-white"
                  >
                    <img
                      src="/images/flags/india.png"
                      alt="india"
                      className="h-4 w-4"
                    />
                    INDIA
                  </div>
                </div>
              </a>
              <a
                href="https://wingzone.ph/?_gl=1%2Aak294y%2A_gcl_au%2ANDIzOTI3NTE3LjE3NjE1NjYxMzQuMTU5NDUxNjU4MS4xNzY1OTU1OTg0LjE3NjU5NTU5ODY."
                target="_blank"
              >
                <div className="relative inline-block p-[2px] rounded-md overflow-hidden">
                  {/* rotating shine border */}
                  <div className="absolute inset-0 rounded-md" />

                  {/* actual button */}
                  <div
                    className="relative z-10 px-3 py-1 bg-[#072c2c] border-2 border-transparent 
    font-semibold text-md flex items-center gap-2 rounded-md text-white"
                  >
                    <img
                      src="/images/flags/philippines.png"
                      alt="philippines"
                      className="h-4 w-4"
                    />
                    PHILIPPINES
                  </div>
                </div>
              </a>
              <a
                href="https://wingzone.com.pa/?_gl=1%2A1juw3fh%2A_gcl_au%2ANDIzOTI3NTE3LjE3NjE1NjYxMzQuMTU5NDUxNjU4MS4xNzY1OTU1OTg0LjE3NjU5NTU5ODY.%2A_ga%2AMjA0Mjc2MTA5NC4xNzYxNTY2MTM2%2A_ga_CV440CBN5Z%2AczE3NjYxNTMwNjAkbzc1JGcxJHQxNzY2MTUzMTQyJGo1NiRsMCRoMA.."
                target="_blank"
              >
                <div className="relative inline-block p-[2px] rounded-md overflow-hidden">
                  {/* rotating shine border */}
                  <div className="absolute inset-0 rounded-md" />

                  {/* actual button */}
                  <div
                    className="relative z-10 px-3 py-1 bg-[#072c2c] border-2 border-transparent 
    font-semibold text-md flex items-center gap-2 rounded-md text-white"
                  >
                    <img
                      src="/images/flags/panama.png"
                      alt="panama"
                      className="h-4 w-4"
                    />
                    PANAMA
                  </div>
                </div>
              </a>
              <a
                href="https://wingzone.com.my/?_gl=1%2A9wy1qh%2A_gcl_au%2ANDIzOTI3NTE3LjE3NjE1NjYxMzQuMTU5NDUxNjU4MS4xNzY1OTU1OTg0LjE3NjU5NTU5ODY.%2A_ga%2AMjA0Mjc2MTA5NC4xNzYxNTY2MTM2%2A_ga_CV440CBN5Z%2AczE3NjYxNTMwNjAkbzc1JGcxJHQxNzY2MTUzMTU2JGo0MiRsMCRoMA.."
                target="_blank"
              >
                <div className="relative inline-block p-[2px] rounded-md overflow-hidden">
                  {/* rotating shine border */}
                  <div className="absolute inset-0 rounded-md" />

                  {/* actual button */}
                  <div
                    className="relative z-10 px-3 py-1 bg-[#072c2c] border-2 border-transparent 
    font-semibold text-md flex items-center gap-2 rounded-md text-white"
                  >
                    <img
                      src="/images/flags/malaysia.png"
                      alt="malaysia"
                      className="h-4 w-4"
                    />
                    MALAYSIA
                  </div>
                </div>
              </a>
            </div>

            <div className="flex justify-center lg:justify-end items-center gap-6 font-semibold whitespace-nowrap py-3 lg:py-5">
              <a
                href="/accessibility"
                className="hover:scale-110 transition-all duration-75 ease-in-out"
              >
                Accessibility
              </a>
              <a
                href="/privacy"
                className="hover:scale-110 transition-all duration-75 ease-in-out"
              >
                Privacy
              </a>
              <a
                href="/terms"
                className="hover:scale-110 transition-all duration-75 ease-in-out"
              >
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
