"use client";

import React, { useState, useEffect } from "react";
import NavBar from "../_components/NavBar";
import Footer from "../_components/Footer";
import Image from "next/image";
import { buffaloData, categories, dryrubData, sweetnoheatData, sweetspicyData } from "@/data/flavours";



export default function OurMenu() {
  return (
    <div>
      <NavBar active="ourmenu" />
      <SubMenu />
      <FoodItem />
      <Footer />
    </div>
  );
}

function SubMenu() {
  const [active, setActive] = useState("buffalo");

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

  useEffect(() => {
    const handleScroll = () => {
      requestAnimationFrame(() => {
        const scrollPosition = window.scrollY + 160;

        categories.forEach((cat) => {
          const section = document.getElementById(cat.id);

          if (
            section &&
            section.offsetTop <= scrollPosition &&
            section.offsetTop + section.offsetHeight > scrollPosition
          ) {
            setActive(cat.id);
          }
        });
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="sticky top-20 z-50 bg-amber-100 shadow-md">
      <div className="flex justify-between gap-6 px-25 py-3 overflow-x-auto whitespace-nowrap scrollbar-hide">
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

function FoodCard({ description, image, logo }) {
  return (
    <div
      className={`bg-white rounded-lg w-62 hover:shadow-lg shadow-[0_0_20px_#ffeae5] transition-all duration-300 ease-in-out transform hover:scale-[1.02] flex flex-col relative`}
    >
      <div className="relative w-full h-48">
        {/* Chillies Badge */}
        {logo && (
          <span className="absolute top-0 left-0 z-20 text-white text-xs font-semibold px-3 py-1 rounded">
            <Image
              src={logo}
              alt="flavours"
              width={20}
              height={20}
              className="object-cover"
            />
          </span>
        )}

        <Image
          src={image}
          alt="flavours"
          fill
          className="object-contain rounded-t-lg"
        />
      </div>

      <div className="flex flex-col justify-between gap-3 p-4 flex-1">
        <p className="text-md text-gray-700 text-center leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

function FoodItem() {
  return (
    <div className="px-10 pb-5">
      <section id="buffalo">
        <h2 className="text-4xl font-[impact] font-bold tracking-wide text-center py-2 uppercase animate-top text-stroke">
          Buffalo
        </h2>
        <div className="flex flex-wrap justify-center gap-8">
          {buffaloData.map((item, index) => (
            <FoodCard
              key={index}
              description={item.description}
              image={item.image}
              logo={item.logo}
            />
          ))}
        </div>
      </section>

      <section id="sweetspicy">
        <h2 className="text-4xl font-[impact] font-bold tracking-wide text-center py-2 uppercase animate-top text-stroke">
          Sweet & Spicy
        </h2>
        <div className="flex flex-wrap justify-center gap-8">
          {sweetspicyData.map((item, index) => (
            <FoodCard
              key={index}
              title={item.title}
              description={item.description}
              image={item.image}
              popular={item.popular}
              logo={item.logo}
            />
          ))}
        </div>
      </section>

      <section id="sweetnoheat">
        <h2 className="text-4xl font-[impact] font-bold tracking-wide text-center py-2 uppercase animate-top text-stroke">
          Sweet, No Heat
        </h2>
        <div className="flex flex-wrap justify-center gap-8">
          {sweetnoheatData.map((item, index) => (
            <FoodCard
              key={index}
              title={item.title}
              description={item.description}
              image={item.image}
              popular={item.popular}
              logo={item.logo}
            />
          ))}
        </div>
      </section>

      <section id="dryrub">
        <h2 className="text-4xl font-[impact] font-bold tracking-wide text-center py-2 uppercase animate-top text-stroke">
          Dry Rub
        </h2>
        <div className="flex flex-wrap justify-center gap-8">
          {dryrubData.map((item, index) => (
            <FoodCard
              key={index}
              title={item.title}
              description={item.description}
              image={item.image}
              logo={item.logo}
              buttonText="FIND MY WZ"
            />
          ))}
        </div>
      </section>
    </div>
  );
}