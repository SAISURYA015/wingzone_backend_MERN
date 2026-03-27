"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { OurOrderSection } from "@/data/ordermenu";
import Footer from "@/app/(website)/_components/Footer";
import AddOrderItem from "../addorderitem/page";

export default function OurMenu() {
  return (
    <div>
      <SubMenu />
      <FoodItem />
      <Footer />
    </div>
  );
}

function SubMenu() {
  const [active, setActive] = useState(1);

  const scrollToSection = (id) => {
    const element = document.getElementById(`section-${id}`);

    if (element) {
      const offset = 120;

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
            className="relative px-4 py-2 text-xs font-semibold uppercase cursor-pointer"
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
  const [addOrderItem, setAddOrderItem] = useState(false);
  return (
    // <>
    //   <div
    //     className={`bg-white rounded-lg hover:shadow-lg shadow-[0_0_20px_#ffeae5] transition-all duration-300 ease-in-out transform hover:scale-[1.02] flex items-center justify-between relative`}
    //   >
    //     <div className="flex flex-col justify-between gap-2 p-4 grow">
    //       <h3 className="text-[15px] font-semibold text-[#e7603e] leading-snug">
    //         {title}
    //       </h3>
    //       {price && (
    //         <p className="text-gray-600 mt-1 text-md font-medium">{price}</p>
    //       )}

    //       <p className="text-[14px] text-gray-700 leading-relaxed">
    //         {description}
    //       </p>
    //     </div>
    //     {/* RIGHT IMAGE */}
    //     <div className="relative w-72 h-28 rounded-xl overflow-hidden">
    //       <Image src={image} alt={title} fill className="object-cover" />
    //       ADD BUTTON
    //       <button
    //         onClick={() => setAddOrderItem(true)}
    //         className="absolute -bottom-2 right-2 w-10 cursor-pointer h-10 rounded-full bg-white shadow-md flex items-center justify-center text-2xl font-bold hover:scale-110 transition"
    //       >
    //         +
    //       </button>
    //     </div>
    //   </div>
    //   {addOrderItem && (
    //     <AddOrderItem
    //       title={title}
    //       description={description}
    //       image={image}
    //       price={price}
    //       addOrderItem={addOrderItem}
    //       setAddOrderItem={setAddOrderItem}
    //     />
    //   )}
    // </>
    <>
      {/* CARD */}
      <div className="bg-[#f7f7f7] rounded-2xl p-4 flex items-center justify-between relative hover:shadow-lg shadow-[0_0_20px_#ffeae5] transition-all duration-300 ease-in-out transform hover:scale-[1.02]">
        {/* LEFT CONTENT */}
        <div className="flex flex-col gap-1 pr-3 flex-1">
          <h3 className="text-[16px] font-semibold text-black leading-snug">
            {title}
          </h3>

          {price && (
            <p className="text-gray-700 text-sm font-medium">{price}</p>
          )}

          <p className="text-[13px] text-gray-600 leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative w-36 h-24 rounded-xl overflow-hidden shrink-0">
          <Image src={image} alt={title} fill className="object-cover" />

          {/* ADD BUTTON */}
          <button
            onClick={() => setAddOrderItem(true)}
            className="absolute cursor-pointer bottom-0 right-1 w-8 h-8 rounded-full bg-white border shadow-md flex items-center justify-center text-xl font-bold hover:scale-110 active:scale-95 transition"
          >
            +
          </button>
        </div>
      </div>

      {/* MODAL / DRAWER */}
      {addOrderItem && (
        <AddOrderItem
          title={title}
          description={description}
          image={image}
          price={price}
          addOrderItem={addOrderItem}
          setAddOrderItem={setAddOrderItem}
        />
      )}
    </>
  );
}

function FoodItem() {
  return (
    <div className="px-6 lg:px-10">
      {OurOrderSection.map((category) => (
        <section key={category.id} id={`section-${category.id}`}>
          {/* Title */}
          {/* <h2 className="text-3xl lg:text-4xl font-[impact] text-center py-2 uppercase text-stroke">
            {category.OrdersCategoryName.name}
          </h2> */}
           <h2 className="text-3xl lg:text-6xl text-center py-2 uppercase font-extrabold text-[#fe003c]">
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
