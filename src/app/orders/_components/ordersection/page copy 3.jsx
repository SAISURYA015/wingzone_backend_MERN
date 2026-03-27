"use client";

import React, { useState, useEffect } from "react";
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
import { OurOrderSection } from "@/data/ordermenu";

export default function OurMenu() {
  return (
    <div>
      <SubMenu />
      <FoodItem />
    </div>
  );
}

function SubMenu() {
  const [active, setActive] = useState(1);

  const scrollToSection = (id) => {
    const element = document.getElementById(`section-${id}`);

    if (element) {
      const offset = 140;

      window.scrollTo({
        top: element.offsetTop - offset,
        behavior: "smooth",
      });

      setActive(id);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;

      for (let cat of OurOrderSection) {
        const section = document.getElementById(`section-${cat.id}`);

        if (
          section &&
          section.offsetTop <= scrollPosition &&
          section.offsetTop + section.offsetHeight > scrollPosition
        ) {
          setActive(cat.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="sticky top-20 z-50 bg-white shadow-md">
      <div className="flex overflow-x-auto whitespace-nowrap scrollbar-hide">
        {OurOrderSection.map((cat) => (
          <button
            key={cat.id}
            onClick={() => scrollToSection(cat.id)}
            className="relative px-4 py-2 text-xs font-semibold uppercase"
          >
            {cat.OrdersCategoryName.name}

            <span
              className={`absolute left-1/2 -translate-x-1/2 bottom-0 h-1 bg-[#E7603E] transition-all duration-300
              ${active === cat.id ? "w-20" : "w-0"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function FoodCard({ title, description, image, price }) {
  return (
    <div className="relative flex items-center justify-between bg-[#f7f7f7] border rounded-2xl p-4 shadow-sm hover:shadow-md transition">

      {/* LEFT CONTENT */}
      <div className="flex-1 pr-4">
        <h3 className="text-lg font-semibold text-black leading-snug">
          {title}
        </h3>

        {price && (
          <p className="text-gray-600 mt-1 text-md font-medium">
            {price}
          </p>
        )}

        <p className="text-gray-600 text-sm mt-2 line-clamp-2">
          {description}
        </p>
      </div>

      {/* RIGHT IMAGE */}
      <div className="relative w-40 h-28 rounded-xl overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
      </div>

      {/* ADD BUTTON */}
      <button className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-2xl font-bold hover:scale-110 transition">
        +
      </button>
    </div>
  );
}

function FoodItem() {
  return (
    <div className="px-6 lg:px-10 space-y-2">
      {OurOrderSection.map((category) => (
        <section key={category.id} id={`section-${category.id}`}>
          {/* Title */}
          <h2 className="text-3xl lg:text-4xl font-[impact] text-center py-2 uppercase text-stroke">
            {category.OrdersCategoryName.name}
          </h2>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.OrderCategorySubMenu.map((item) => (
              <FoodCard
                key={item.id}
                title={item.name}
                description={item.content}
                image={item.image}
                price={item.rate}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}


