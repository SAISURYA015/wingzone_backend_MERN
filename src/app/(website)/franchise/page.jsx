"use client";

import React, { useEffect, useState } from "react";
import NavBar from "../_components/NavBar";
import Footer from "../_components/Footer";
import { MoveRight } from "lucide-react";
import { useRef } from "react";
import Whywingzone from "../_components/Whywingzone";
import Aboutus from "../_components/Aboutus";
import Investment from "../_components/Investment";
import FranchiseGetStarted from "../_components/Takestepform";
import Ownthezone from "../_components/Ownthezone";
import Link from "next/link";

export default function FranchisePage() {
  const [active, setActive] = useState("About Us");

  useEffect(() => {
    const sections = document.querySelectorAll("section[data-title]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.getAttribute("data-title"));
          }
        });
      },
      { threshold: 0.3 },
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[#fff1ed]">
      <div>
        {/* Main Navbar */}
        <NavBar active="franchise" />

        {/* Banner */}
        <FranchiseBanner />

        {/* Sticky Franchise Navbar */}
        <FranchiseSubMenu active={active} setActive={setActive} />

        
          {/* <WingzoneFranchiseGuide /> */}

          {/* Sections */}
          <FranchiseSections />

        <Footer active="franchise" />
      </div>
    </div>
  );
}

function FranchiseBanner() {
  return (
    <div className="relative w-full h-[75vh] overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source
          src="/images/franchise/wz_frachise_video.mp4"
          type="video/mp4"
        />
      </video>
      {/* Optional Dark Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Bottom Center Text */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-center text-white px-4">
        <h2
          className="text-2xl md:text-5xl font-bold italic animate-left"
          style={{
            background: "linear-gradient(90deg, #ffffff, #e7603e)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: `
        1px 1px 0 #ffffff,
        -1px -1px 0 #e7603e,
        2px 2px 8px rgba(0,0,0,0.6)
      `,
          }}
        >
          Bringing America's Favorite Flavors to India
        </h2>

        <p className="mt-2 text-sm md:text-lg italic animate-right">
          Start Your Wing Zone Franchise Today
        </p>
      </div>
    </div>
  );
}

function FranchiseSubMenu({ active, setActive }) {
  const [showNav, setShowNav] = useState(true);
  const prevScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > prevScrollY.current && currentScroll > 100) {
        setShowNav(false); // scrolling down → hide
      } else {
        setShowNav(true); // scrolling up → show
      }

      prevScrollY.current = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sections = [
    "About Us",
    "Why WingZone",
    "Investment",
    "Own The Zone",
    "Get Started",
  ];

  return (
    <div
      //     className={`sticky top-24 z-20 max-w-2xl mx-auto my-4 bg-[#fff1ed]
      // px-2 py-1 shadow-md shadow-[#e7603e] border border-[#e7603e]
      // rounded-lg transition-transform duration-300
      // ${showNav ? "translate-y-0" : "-translate-y-1 my-0"}`}
      className={`sticky top-20 z-20 max-w-2xl mx-auto bg-[#fff1ed]
px-3 py-2 shadow-md shadow-[#e7603e] border border-[#e7603e]
rounded-lg transition-all duration-300
${showNav ? "opacity-100 translate-y-0 my-4" : "opacity-0 -translate-y-2 pointer-events-none"}
`}
    >
      <ul className=" flex justify-center gap-x-8 py-2 font-medium">
        {sections.map((sec) => {
          const id = sec.replace(/\s+/g, "").toLowerCase();

          return (
            <button
              key={sec}
              onClick={() => {
                const element = document.getElementById(id);
                if (!element) return;

                const offset = 120;
                window.scrollTo({
                  top: element.offsetTop - offset,
                  behavior: "smooth",
                });

                setActive(sec);
              }}
              className={`text-sm uppercase transition cursor-pointer bg-transparent border-none
    ${
      active === sec
        ? "font-semibold underline underline-offset-8 decoration-[#11b7dd] decoration-2"
        : "text-black"
    }`}
            >
              {sec}
            </button>
          );
        })}
      </ul>
    </div>
  );
}

function FranchiseSections() {
  return (
    <div className="overflow-hidden">
      {/* ABOUT US */}
      <section
        id="aboutus"
        data-title="About Us"
        className="scroll-mt-32 bg-[#fff1ed]"
      >
        <Aboutus />
      </section>
      {/* why wingzone */}
      <section
        id="whywingzone"
        data-title="Why WingZone"
        className="scroll-mt-32 bg-[#fff1ed]"
      >
        <Whywingzone />
      </section>
      {/* investment */}
      <section
        id="investment"
        data-title="Investment"
        className="scroll-mt-32 py-2"
      >
        <Investment />
      </section>
      {/* own the zone */}
      <section
        id="ownthezone"
        data-title="Own The Zone"
        className="scroll-mt-32 bg-white"
      >
        <Ownthezone />
      </section>
      {/* get started */}
      <section
        id="getstarted"
        data-title="Get Started"
        className="scroll-mt-32 pb-6"
      >
        <div className="text-center w-full px-5 py-2">
          <div
            className="animate-right"
            style={{
              WebkitTextStroke: "1px #11b7dd",
              textShadow: "2px 2px 5px rgba(0,0,0,0.6)",
            }}
          >
            <h2 className="text-4xl font-extrabold uppercase mb-2">
              Get Started
            </h2>
            <div className="w-16 h-1 bg-[#E7603E] mx-auto mb-2"></div>
          </div>

          <p className="text-lg mb-2">
            Fill out the form and our team will contact you shortly.
          </p>
        </div>
        <FranchiseGetStarted />
      </section>
    </div>
  );
}

function WingzoneFranchiseGuide() {
  return (
    <div className="sticky -top-18 left-0 z-50">
      <Link href="#" >
        <button className="bg-[#E7603E] text-white py-2 text-xl px-2">
          Winzone <br />
          Franchise Guide
        </button>
      </Link>
    </div>
  );
}
