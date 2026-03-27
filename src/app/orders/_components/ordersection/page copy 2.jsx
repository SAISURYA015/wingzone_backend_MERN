"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

const categories = [
  { id: "bonelesswings", label: "Boneless Wings" },
  { id: "originalbonelesswings", label: "Original Boneless Wings" },
  { id: "tenders", label: "Tenders" },
  { id: "wingzonelessclassics", label: "Wingzone Classics" },
  { id: "sidessweets", label: "Sides & Sweets" },
];

export default function OurMenu() {
  return (
    <div>
      <SubMenu />
      <FoodItem />
      <OurmenuBanner />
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

  useEffect(() => {
    const handleScroll = () => {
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
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="sticky top-20 z-50 bg-amber-100 shadow-md">
      <div className="flex gap-6 px-6 py-3 overflow-x-auto whitespace-nowrap scrollbar-hide">
        {categories.map((cat) => (
//           <button
//             key={cat.id}
//             onClick={() => scrollToSection(cat.id)}
//             // className={`px-4 py-2 rounded-full text-sm font-semibold transition-all
//             //   ${
//             //     active === cat.id
//             //       ? "bg-red-500 text-white shadow"
//             //       : "bg-gray-100 hover:bg-gray-200"
//             //   }`}
//             className={`px-4 py-2 text-sm font-semibold transition-all duration-300 border-b-2
// ${
//   active === cat.id
//     ? "border-red-500 text-red-500"
//     : "border-transparent hover:border-gray-300"
// }`}
//           >
//             {cat.label}
//           </button>
<button
  key={cat.id}
  onClick={() => scrollToSection(cat.id)}
  className="relative px-4 py-2 text-sm font-semibold text-gray-700 transition-all"
>
  {cat.label}

  <span
    className={`absolute left-1/2 -translate-x-1/2 bottom-0 h-[2px] bg-red-500 transition-all duration-300
      ${active === cat.id ? "w-18" : "w-0"}
    `}
  />
</button>
        ))}
      </div>
    </div>
  );
}

function FoodItem() {
  const foodCard = (title) => (
    <div className="border rounded-lg p-4 flex gap-4 items-center shadow-sm hover:shadow-md transition">
      <div className="relative w-20 h-20">
        <Image
          src="/images/ourmenu/bw1.png"
          alt={title}
          fill
          className="object-cover rounded"
        />
      </div>

      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-gray-600">
          Our mouth watering wings tossed in our award winning sauces.
        </p>
      </div>
    </div>
  );

  return (
    <div className="px-10 pt-4">
      <section id="bonelesswings" className="mb-4">
        <h2 className="text-2xl font-bold mb-2">Boneless Wings</h2>
        <div className="grid grid-cols-4 gap-8">
          {foodCard("Boneless Wings")}
          {foodCard("Boneless Wings")}
          {foodCard("Boneless Wings")}
          {foodCard("Boneless Wings")}
        </div>
      </section>

      <section id="originalbonelesswings" className="mb-4">
        <h2 className="text-2xl font-bold mb-2">Original Boneless Wings</h2>
        <div className="grid grid-cols-4 gap-8">
          {foodCard("Original Wings")}
          {foodCard("Original Wings")}
          {foodCard("Original Wings")}
          {foodCard("Original Wings")}
        </div>
      </section>

      <section id="tenders" className="mb-4">
        <h2 className="text-2xl font-bold mb-2">Tenders</h2>
        <div className="grid grid-cols-4 gap-8">
          {foodCard("Chicken Tenders")}
          {foodCard("Chicken Tenders")}
          {foodCard("Chicken Tenders")}
          {foodCard("Chicken Tenders")}
        </div>
      </section>

      <section id="wingzonelessclassics" className="mb-4">
        <h2 className="text-2xl font-bold mb-2">Wingzone Classics</h2>
        <div className="grid grid-cols-4 gap-8">
          {foodCard("Wingzone Classic")}
          {foodCard("Wingzone Classic")}
          {foodCard("Wingzone Classic")}
          {foodCard("Wingzone Classic")}
        </div>
      </section>

      <section id="sidessweets" className="mb-4">
        <h2 className="text-2xl font-bold mb-2">Sides & Sweets</h2>
        <div className="grid grid-cols-4 gap-8">
          {foodCard("Sides")}
          {foodCard("Sides")}
          {foodCard("Sides")}
          {foodCard("Sides")}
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