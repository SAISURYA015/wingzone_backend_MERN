"use client";

import React, { useState, useEffect } from "react";
import NavBar from "../_components/NavBar";
import Footer from "../_components/Footer";
import Image from "next/image";
import Link from "next/link";
import {
  bonelessWingsData,
  categories,
  originalWingsData,
  sidesAndSweetsData,
  tendersData,
  wingzoneClassicsData,
} from "@/data/ourmenu";

export default function OurMenu() {
  return (
    <div>
      <NavBar active="ourmenu" />
      <SubMenu />
      <FoodItem />
      <OurmenuBanner />
      <Footer />
    </div>
  );
}

function SubMenu() {
  const [active, setActive] = useState("bonelesswings");

  const scrollToSection = (id) => {
    const element = document.getElementById(id);

    if (element) {
      const offset = 140;
      const position = element.offsetTop - offset;

      window.scrollTo({
        top: position,
        behavior: "smooth",
      });

      setActive(id);
    }
  };

  // useEffect(() => {
  //   const handleScroll = () => {
  //     const scrollPosition = window.scrollY + 160;

  //     categories.forEach((cat) => {
  //       const section = document.getElementById(cat.id);

  //       if (
  //         section &&
  //         section.offsetTop <= scrollPosition &&
  //         section.offsetTop + section.offsetHeight > scrollPosition
  //       ) {
  //         setActive(cat.id);
  //       }
  //     });
  //   };

  //   window.addEventListener("scroll", handleScroll);

  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, []);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     requestAnimationFrame(() => {
  //       const scrollPosition = window.scrollY + 160;

  //       categories.forEach((cat) => {
  //         const section = document.getElementById(cat.id);

  //         if (
  //           section &&
  //           section.offsetTop <= scrollPosition &&
  //           section.offsetTop + section.offsetHeight > scrollPosition
  //         ) {
  //           setActive(cat.id);
  //         }
  //       });
  //     });
  //   };

  //   window.addEventListener("scroll", handleScroll);
  //   handleScroll();

  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, []);

  useEffect(() => {
    const handleScroll = () => {
      requestAnimationFrame(() => {
        const scrollPosition = window.scrollY + 160;

        for (let i = 0; i < categories.length; i++) {
          const section = document.getElementById(categories[i].id);

          if (
            section &&
            section.offsetTop <= scrollPosition &&
            section.offsetTop + section.offsetHeight > scrollPosition
          ) {
            setActive(categories[i].id);
            break;
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [categories]);

  return (
    <div className="sticky top-20 z-50 bg-amber-100 shadow-md">
      <div className="flex justify-between gap-6 px-10 py-3 overflow-x-auto whitespace-nowrap scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => scrollToSection(cat.id)}
            className="relative px-4 py-2 text-md font-semibold transition-all uppercase cursor-pointer"
          >
            {cat.label}
            <span
              className={`absolute left-1/2 -translate-x-1/2 bottom-0 h-1 bg-[#E7603E] transition-all duration-300
      ${active === cat.id ? "w-20" : "w-0"}
    `}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function FoodCard({ title, description, image, buttonText, link, popular }) {
  return (
    <div
      className={`bg-white rounded-lg  hover:shadow-lg shadow-[0_0_20px_#ffeae5] transition-all duration-300 ease-in-out transform hover:scale-[1.02] flex flex-col relative
      ${popular ? "border-2 border-cyan-400" : ""}`}
    >
      <div className="relative w-full h-52">
        {/* POPULAR BADGE */}
        {popular && (
          <span className="absolute top-3 right-3 z-20 bg-cyan-400 text-white text-xs font-semibold px-3 py-1 rounded animate-pulse">
            POPULAR!
          </span>
        )}

        <Image
          src={image}
          alt={title}
          fill
          className="object-cover rounded-t-lg"
        />
      </div>

      <div className="flex flex-col justify-between gap-2 p-4 grow">
        <h3
          className="text-[15px] font-semibold text-center text-[#e7603e] 
  underline underline-offset-4 decoration-gray-200 leading-snug"
        >
          {title}
        </h3>

        <p className="text-[14px] text-gray-700 text-center leading-relaxed">
          {description}
        </p>

        <div className="flex justify-center pt-2">
          <a href={link}>
            <button
              className="bg-[#11b7dd] px-6 py-2 text-white rounded-full font-semibold text-sm shadow-md
      transition-all duration-200 hover:scale-105 hover:shadow-lg cursor-pointer"
            >
              {buttonText}
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}

function FoodItem() {
  return (
    <div className="px-10 pb-5">
      <section id="bonelesswings">
        <h2 className="text-4xl font-[impact] font-bold tracking-wide text-center py-4 uppercase animate-top text-stroke">
          Boneless Wings
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {bonelessWingsData.map((item, index) => (
            <FoodCard
              key={index}
              title={item.title}
              description={item.description}
              image={item.image}
              popular={item.popular}
              buttonText={item.buttonText}
              link={item.link}
            />
          ))}
        </div>
      </section>

      <section id="originalbonelesswings">
        <h2 className="text-4xl font-[impact] font-bold tracking-wide text-center py-4 uppercase animate-top text-stroke">
          Original Boneless Wings
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {originalWingsData.map((item, index) => (
            <FoodCard
              key={index}
              title={item.title}
              description={item.description}
              image={item.image}
              popular={item.popular}
              buttonText={item.buttonText}
              link={item.link}
            />
          ))}
        </div>
      </section>

      <section id="tenders">
        <h2 className="text-4xl font-[impact] font-bold tracking-wide text-center py-4 uppercase animate-top text-stroke">
          Tenders
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {tendersData.map((item, index) => (
            <FoodCard
              key={index}
              title={item.title}
              description={item.description}
              image={item.image}
              popular={item.popular}
              buttonText={item.buttonText}
              link={item.link}
            />
          ))}
        </div>
      </section>

      <section id="wingzonelessclassics">
        <h2 className="text-4xl font-[impact] font-bold tracking-wide text-center py-4 uppercase animate-top text-stroke">
          Wingzone Classics
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {wingzoneClassicsData.map((item, index) => (
            <FoodCard
              key={index}
              title={item.title}
              description={item.description}
              image={item.image}
              buttonText={item.buttonText}
              link={item.link}
            />
          ))}
        </div>
      </section>

      <section id="sidessweets">
        <h2 className="text-4xl font-[impact] font-bold tracking-wide text-center py-4 uppercase animate-top text-stroke">
          Sides & Sweets
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {sidesAndSweetsData.map((item, index) => (
            <FoodCard
              key={index}
              title={item.title}
              description={item.description}
              image={item.image}
              buttonText={item.buttonText}
              link={item.link}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

// our menu banner
function OurmenuBanner() {
  return (
    <div className="max-w-7xl mx-auto relative">
      <div className="relative h-75 lg:h-112.5">
        <Image
          src="/images/home/banners/ourmenu.png"
          alt="Wingzone Banner"
          fill
          priority
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 1280px"
        />
      </div>

      <div className="absolute inset-0 flex flex-col justify-center px-5 tracking-widest">
        <h2 className="text-xl lg:text-6xl font-bold text-white">
          WING ZONE <br /> CLASSICS
        </h2>

        <p className="text-lg lg:text-2xl font-semibold text-white py-1">
          SERVED AT OUR ORIGINAL <br />
          LOCATIONS
        </p>

        <p className="text-lg lg:text-2xl font-normal text-white">
          Sandwiches, Sides & More!
        </p>

        <div className="py-4">
          <a href="/locations">
            <button className="bg-amber-600 cursor-pointer text-sm py-2 px-5 text-white font-semibold hover:bg-amber-700 transition">
              FIND MY LOCATION
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}
