"use client";
import React, { useEffect, useState } from "react";
import NavBar from "../_components/NavBar";
import Footer from "../_components/Footer";
import Image from "next/image";
import { FaCaretLeft, FaCaretRight } from "react-icons/fa";

// import LocationComponent from "../components/Gps";
import Loader from "../_components/Loader";
import Carousel from "../_components/carousel";
import wzban1 from "../../../../public/images/home/banners/wzbanner.png";
import wzban2 from "../../../../public/images/home/banners/wzbanner1.png";
import wzban3 from "../../../../public/images/home/banners/wz4.png";
import wzban4 from "../../../../public/images/home/banners/wz5.jpeg";
import wzban5 from "../../../../public/images/home/banners/Wed Banner_WZ..jpeg";
import LocationComponent from "../_components/Gps";

const foodItemsSection = [
  {
    id: 1,
    image: "/images/home/wings.png",
    name: "original wings",
    content:
      "Our crispy original wings are exactly what you want. They're tossed in one of our award-winning flavors, and will be in your hands right when you want them.",
  },
  {
    id: 2,
    image: "/images/home/boneless.png",
    name: "Boneless Wings",
    content:
      "Our mouth watering boneless wings are what you are craving. We toss them in one of our award-winning flavors, and served up just in time for whatever is next in your schedule.",
  },
  {
    id: 3,
    image: "/images/home/tenders.png",
    name: "Tenders",
    content:
      "Our hand breaded tenders are crave-worthy, drool-worthy, and all the worthy. Served with your favorite flavor, this is what you want.",
  },
  {
    id: 4,
    image: "/images/home/hunger.png",
    name: "Hungry for more?",
    content:
      "Looking for something to feed more than just yourself? If you've got a crew or family and you need to get your flavor on, click here for our group pack combos!",
  },
  {
    id: 5,
    image: "/images/home/burger.png",
    name: "Burgers & Sandwiches",
    content:
      "Wing Zone's burgers & sandwiches are hot and fresh out the kitchen and into your hands. These are a staple at our original locations.",
  },
  {
    id: 6,
    image: "/images/home/appitizer.png",
    name: "Appetizers",
    content:
      "We've always known how to start a meal. Whether it's gourmet onion rings, mozzarella sticks, or mac-n-cheese bits -- you will still find all your favorites at your original Wing Zone.",
  },
  {
    id: 7,
    image: "/images/home/wraps.png",
    name: "Wraps & Quesadillas",
    content:
      "There's just something really convenient about grabbing a wrap or eating a quesadilla. These classics are sure to please the pickiest eater.",
  },
  {
    id: 8,
    image: "/images/home/salad.png",
    name: "Salads",
    content:
      "Cool. Crisp. Fresh. Wing Zone lovers have always had a special place in their hearts for salad. Especially when they can add chicken to it!",
  },
];

const page = () => {
  const banners = [wzban2, wzban5, wzban4,  wzban3, wzban1,];

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000); // 1 second preloader

    return () => clearTimeout(timer);
  }, []);

  // if (isLoading) return <Loader />;

  return (
    <div>
      <NavBar />
      {/* <LocationComponent /> */}
      <Carousel
        slideImages={banners.map((img) => img.src)}
        slideInterval={3000}
      />

      <FoodItems />
      <Flavour />
      <MenuMath />
      <LearnMore />
      <Footer />
    </div>
  );
};

export default page;

function FoodItems() {
  return (
    <div className="max-w-7xl mx-auto px-2 lg:px-9 py-2 bg-[url('/images/home/banners/Group.png')] bg-cover bg-center bg-no-repeat">
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 p-5">
        {foodItemsSection.map((item, index) => {
          return <Item key={index} item={item} />;
        })}
      </ul>
    </div>
  );
}

function Item({ item }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const maxLength = 68; // preview length

  const toggle = () => setIsExpanded(!isExpanded);

  const previewText =
    item.content.length > maxLength
      ? isExpanded
        ? item.content
        : item.content.slice(0, maxLength) + "..."
      : item.content;

  return (
    <li
      className="border border-gray-200 rounded-xl shadow-[0_0_20px_#ffeae5] 
                transition-all duration-300 ease-in-out hover:scale-[1.02] 
                bg-white flex flex-col h-full overflow-hidden"
    >
      {/* Image */}
      <Image
        src={item.image}
        alt={item.name}
        width={500}
        height={350}
        className="w-full h-55 object-cover"
      />

      {/* Content Section */}
      <div className="p-4 flex flex-col flex-1">
        {/* Title */}
        <h2
          className="text-center text-[#E7603E] underline underline-offset-4 
                   decoration-gray-300 uppercase font-bold text-md"
        >
          {item.name}
        </h2>

        {/* Description */}
        <p className="text-center pt-3 leading-relaxed text-gray-700">
          {previewText}
          {item.content.length > maxLength && (
            <button
              onClick={toggle}
              className="text-[#E7603E] font-normal text-sm ml-2 hover:underline transition"
            >
              {isExpanded ? "Less" : "Know more"}
            </button>
          )}
        </p>

        {/* Order Button */}
        <div className="mt-auto flex justify-center pt-4">
          <a href="/locations">
            <button
              className="bg-[#11b7dd] px-6 py-2 text-white rounded-full 
                           font-semibold text-md shadow-md 
                           transition-transform duration-200 
                           hover:scale-105 hover:shadow-lg cursor-pointer"
            >
              ORDER NOW
            </button>
          </a>
        </div>
      </div>
    </li>
  );
}

function Flavour() {
  const [activeFlavor, setActiveFlavour] = useState("Buffalo");

  const flavorIcons = [
    {
      image: "/images/home/Ellipse1.png",
      flavorName: "Buffalo",
      card: (
        <div className="bg-[#ea2301] text-white absolute bottom-0 opacity-0 group-hover:opacity-100 group-hover:bottom-28 transition-all duration-400 ease-in-out w-105 z-50">
          <ul className="bg-red-600 text-white px-2 py-1 rounded-lg text-sm">
            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">1. Tame</span>
              <span className="text-xl">→</span>
              <span className="py-1">Smooth buttery buffalo blend.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">2. Garlic Parm</span>
              <span className="text-xl">→</span>
              <span className="py-1">Creamy garlic with pepper.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">3. Hot Shot</span>
              <span className="text-xl">→</span>
              <span className="py-1">Bold and fiery buffalo kick.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">4. Ragin’ Cajun</span>
              <span className="text-xl">→</span>
              <span className="py-1">Louisiana-style smoky flavor.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">5. Nuclear Habanero</span>
              <span className="text-xl">→</span>
              <span className="py-1">For those who dare.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">6. Buffalo Bliss</span>
              <span className="text-xl">→</span>
              <span className="py-1">Perfect balance of heat & flavor.</span>
            </li>
          </ul>
        </div>
      ),
    },
    {
      image: "/images/home/Ellipse2.png",
      flavorName: "Sweet & Spicy",
      card: (
        <div className="bg-[#650003] text-white absolute bottom-52 opacity-0 group-hover:opacity-100 group-hover:bottom-28 transition-all duration-400 ease-in-out w-105 z-50">
          <ul className="bg-[#650003] text-white px-2 py-1 rounded-lg text-sm">
            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">1. Tame</span>
              <span className="text-xl">→</span>
              <span className="py-1">Smooth buttery buffalo blend.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">2. Garlic Parm</span>
              <span className="text-xl">→</span>
              <span className="py-1">Creamy garlic with pepper.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">3. Hot Shot</span>
              <span className="text-xl">→</span>
              <span className="py-1">Bold and fiery buffalo kick.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">4. Ragin’ Cajun</span>
              <span className="text-xl">→</span>
              <span className="py-1">Louisiana-style smoky flavor.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">5. Nuclear Habanero</span>
              <span className="text-xl">→</span>
              <span className="py-1">For those who dare.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">6. Buffalo Bliss</span>
              <span className="text-xl">→</span>
              <span className="py-1">Perfect balance of heat & flavor.</span>
            </li>
          </ul>
        </div>
      ),
    },
    {
      image: "/images/home/Ellipse3.png",
      flavorName: "Sweet, no heat",
      card: (
        <div className="bg-[#d69c22] text-white absolute bottom-52 opacity-0 group-hover:opacity-100 group-hover:bottom-28 transition-all duration-400 ease-in-out w-105 z-50 -right-64">
          <ul className="bg-[#d69c22] text-white px-2 py-1 rounded-lg text-sm">
            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">1. Tame</span>
              <span className="text-xl">→</span>
              <span className="py-1">Smooth buttery buffalo blend.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">2. Garlic Parm</span>
              <span className="text-xl">→</span>
              <span className="py-1">Creamy garlic with pepper.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">3. Hot Shot</span>
              <span className="text-xl">→</span>
              <span className="py-1">Bold and fiery buffalo kick.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">4. Ragin’ Cajun</span>
              <span className="text-xl">→</span>
              <span className="py-1">Louisiana-style smoky flavor.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">5. Nuclear Habanero</span>
              <span className="text-xl">→</span>
              <span className="py-1">For those who dare.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">6. Buffalo Bliss</span>
              <span className="text-xl">→</span>
              <span className="py-1">Perfect balance of heat & flavor.</span>
            </li>
          </ul>
        </div>
      ),
    },
    {
      image: "/images/home/Ellipse4.png",
      flavorName: "Dry rub",
      card: (
        <div className="bg-[#eee5c6] text-black absolute bottom-52 opacity-0 group-hover:opacity-100 group-hover:bottom-28 transition-all duration-400 ease-in-out w-105 z-50 -right-32">
          <ul className="bg-[#eee5c6] text-black px-2 py-1 rounded-lg text-sm">
            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">1. Tame</span>
              <span className="text-xl">→</span>
              <span className="py-1">Smooth buttery buffalo blend.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">2. Garlic Parm</span>
              <span className="text-xl">→</span>
              <span className="py-1">Creamy garlic with pepper.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">3. Hot Shot</span>
              <span className="text-xl">→</span>
              <span className="py-1">Bold and fiery buffalo kick.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">4. Ragin’ Cajun</span>
              <span className="text-xl">→</span>
              <span className="py-1">Louisiana-style smoky flavor.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">5. Nuclear Habanero</span>
              <span className="text-xl">→</span>
              <span className="py-1">For those who dare.</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="font-semibold w-36">6. Buffalo Bliss</span>
              <span className="text-xl">→</span>
              <span className="py-1">Perfect balance of heat & flavor.</span>
            </li>
          </ul>
        </div>
      ),
    },
  ];

  const rightImages = {
    Buffalo: [
      "/images/flavors/b1.png",
      "/images/flavors/b2.png",
      "/images/flavors/b3.png",
      "/images/flavors/b4.png",
      "/images/flavors/b5.png",
      "/images/flavors/b6.png",
      "/images/flavors/b7.png",
    ],

    "Sweet & Spicy": [
      "/images/flavors/ss1.png",
      "/images/flavors/ss2.png",
      "/images/flavors/ss3.png",
      "/images/flavors/ss4.png",
      "/images/flavors/ss5.png",
    ],

    "Sweet, no heat": [
      "/images/flavors/sn1.png",
      "/images/flavors/sn2.png",
      "/images/flavors/sn3.png",
    ],

    "Dry rub": [
      "/images/flavors/dr1.png",
      "/images/flavors/dr2.png",
      "/images/flavors/dr3.png",
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-14 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-8 gap-2">
        {/* LEFT — FLAVOR TITLES */}
        <div className="col-span-4 border-2 border-[#E7603E] rounded-xl pt-5 px-5 bg-white">
          <h2 className="text-3xl md:text-4xl font-bold text-center uppercase">
            WHAT'S YOUR FLAVOR?
          </h2>
          <p className="text-base md:text-lg text-center uppercase pt-5">
            Select your category:
          </p>

          <div className="relative flex justify-center items-center flex-wrap gap-6 py-6">
            {/* bottom line */}
            <div className="absolute left-0 right-0 bottom-16 md:border-b-2 md:border-[#a7a4a4]"></div>
            {flavorIcons.map((flavor, index) => (
              <div
                key={index}
                className="relative group flex flex-col items-center gap-2"
              >
                <div
                  className={`text-xs md:text-sm font-semibold uppercase transition-all duration-200 ${
                    activeFlavor === flavor.flavorName
                      ? "text-[#E7603E] underline underline-offset-4"
                      : "text-gray-700 group-hover:text-[#E7603E]"
                  }`}
                >
                  {flavor.flavorName}
                </div>

                <Image
                  src={flavor.image}
                  alt={flavor.flavorName}
                  width={80}
                  height={80}
                  className="object-cover rounded-full border-2 border-transparent hover:scale-105 transition-all duration-200 cursor-pointer"
                  onClick={() => setActiveFlavour(flavor.flavorName)}
                />

                {/* Card (if needed) */}
                <div className="absolute top-28 -left-1/2 -translate-x-1/2 hidden group-hover:block z-10">
                  {flavor.card}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — FLAVOR IMAGES */}
        <div className="col-span-4 flex justify-center items-center border-2 border-[#E7603E] rounded-xl py-5 bg-white">
          {/* <div className="flex flex-wrap justify-center items-center gap-4 lg:gap-y-10 lg:gap-x-0"> */}
          <div
            className={`flex flex-wrap items-center 
            ${
              rightImages[activeFlavor]?.length <= 3
                ? "justify-center gap-6" // center small categories
                : "justify-center lg:gap-y-10 lg:gap-x-0" // normal spacing for bigger categories
            }`}
          >
            {rightImages[activeFlavor]?.map((src, index) => (
              <div key={index} className="relative">
                <Image
                  src={src}
                  alt="flavor-small"
                  width={130}
                  height={20}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuMath() {
  const MenuMathSection = [
    {
      id: 1,
      image: "/images/home/menumath/1/mm1.png",
      name: "Meal",
      content:
        "8pc Original or Boneless Wings • 8pc Original or Boneless Wings Combo.",
    },
    {
      id: 2,
      image: "/images/home/menumath/1/mm2.png",
      name: "Fest",
      content: "10pc Original or Boneless Wings Combo • 4pc Tender Combo",
    },
    {
      id: 3,
      image: "/images/home/menumath/1/mm3.png",
      name: "Snack",
      content:
        "6pc Original or Boneless Wings • 6pc Original or Boneless Wings Combo.",
    },
    {
      id: 4,
      image: "/images/home/menumath/2/16pc-Original-Wings-Fries-Dip.webp",
      name: "Meal",
      content: "16pc Original or Boneless Wings Combo • 6pc Tender Combo",
    },
    {
      id: 5,
      image: "/images/home/menumath/2/Buddy-Pack-2.0-Tenders.webp",
      name: "Fest",
      content:
        "Buddy Pack Original or Boneless Wings (20) • 8pc Tenders + Fries",
    },
    {
      id: 6,
      image: "/images/home/menumath/2/10pc-Original-Fries.webp",
      name: "Snack",
      content:
        "Two orders of 6pc Original or Boneless Wings • 4pc Tenders. Don't forget the fries!",
    },
    {
      id: 7,
      image: "/images/home/menumath/3/Buddy-Pack-2.0-Tenders_3_1.webp",
      name: "Meal",
      content:
        "Three Orders of 8pc Original or Boneless Wings • Three Orders of 8pc Original or Boneless Wings Combo • Three Orders of 3pc tenders  + Fries for Everyone!",
    },
    {
      id: 8,
      image: "/images/home/menumath/3/Buddy-Pack-2.0-Tenders3_3.webp",
      name: "Fest",
      content:
        "30 pc Original or Boneless Wings • 10pc Original or Boneless Wings Combo -- Get a side of Funnel Cake Fries too!",
    },
    {
      id: 9,
      image: "/images/home/menumath/3/Trio-Pack-2.0-Original3_2.webp",
      name: "Snack",
      content:
        "10 pc + 8 pc Original or Boneless Wings • 6 pc Tenders. Don't forget the fries!",
    },
    {
      id: 10,
      image:
        "/images/home/menumath/4/Trio-Pack-2.0-Original_2022-06-02-235317_hypc4_1.webp",
      name: "Meal",
      content:
        "Four orders of 10pc Original or Boneless Wings • Four Orders of 3 pc Tenders",
    },
    {
      id: 11,
      image: "/images/home/menumath/4/Tender-Family-Pack-2_4_2.webp",
      name: "Fest",
      content:
        "Original Wing Family Pack (40) • Boneless Wing Family Pack (40) • Four Orders of 4pc Tenders + Fries for Everyone!",
    },
    {
      id: 12,
      image:
        "/images/home/menumath/4/Trio-Pack-2.0-Original_2022-06-02-235317_hypc 4_3.webp",
      name: "Snack",
      content:
        "6 pc Original or Boneless Wings • Four orders of 8 pc Tenders. Don't forget the fries!",
    },
    {
      id: 13,
      image: "/images/home/menumath/5/Family-Pack-Original 5_1.webp",
      name: "Meal",
      content:
        "Original Wings Family Pack (40) • Boneless Wings Family Pack (40) • Add Funnel Cake Fries for Dessert!",
    },
    {
      id: 14,
      image: "/images/home/menumath/5/Family-Pack-Original_5_2.webp",
      name: "Fest",
      content:
        "50pc Original or Boneless Wings + Fries for Everyone • Tender Party Pack (18 Total)",
    },
    {
      id: 15,
      image: "/images/home/menumath/5/Solo-Wings-and-Tenders_5_3.webp",
      name: "Snack",
      content:
        "30 pc Original or Boneless Wings • Five orders of 2pc Tenders. Don't forget the fries and veggie sticks!!",
    },
    {
      id: 16,
      image: "/images/home/menumath/6/16pc-Original-Wings-Fries-Dip_6_1.webp",
      name: "Meal",
      content:
        "Three orders of 16pc Boneless or Original Wings Combo • Three orders of 6pc Tender Combo. Don't slack, get the veggie sticks, too!",
    },
    {
      id: 17,
      image: "/images/home/menumath/6/50-Original-Wings-100_6_3.webp",
      name: "Fest",
      content:
        "Party Pack Original or Boneless Wings (60pc) • Two Tender Family Packs (24 Tenders)",
    },
    {
      id: 18,
      image: "/images/home/menumath/6/Boneless-Party-Pack_6_2.webp",
      name: "Snack",
      content:
        "30 pc + 6 pc Original or Boneless Wings • 8 pc + 4 pc Tenders. Don't forget the fries!",
    },
    {
      id: 19,
      image: "/images/home/menumath/7/Tenders-Party-Pack_7_1.webp",
      name: "Meal",
      content:
        "50 pc + 6 pc Original or Boneless Wings • Two orders of 8pc Tenders + 4 pc Tenders • Don't forget the fries &  veggie sticks and fries!",
    },
    {
      id: 20,
      image: "/images/home/menumath/7/Boneless-Party-Pack_7_2.webp",
      name: "Fest",
      content:
        "75 pc Original or Boneless Wings + Fries & Veggie Sticks for Everyone • Tender Party Pack (18 Tenders)",
    },
    {
      id: 21,
      image: "/images/home/menumath/7/50-Original-Wings-100_7_3.webp",
      name: "Snack",
      content:
        "Two orders of 20pc Original or Boneless Wings • Two orders of 8pc Tenders. Don't forget the fries!",
    },
    {
      id: 22,
      image: "/images/home/menumath/8/16pc-Original-Wings-Fries-Dip_8_1.webp",
      name: "Meal",
      content:
        "Four Orders of 16pc Boneless or Original Wings Combo • Four Orders of 6pc Tenders Combo. Oh, and get funnel cake fries!",
    },
    {
      id: 23,
      image:
        "/images/home/menumath/8/Tailgater-Combo-Pack-2.0-Original_8_2.webp",
      name: "Fest",
      content:
        "Two orders of Original or Boneless Wing Family Packs • Two orders of Tenders Family Pack + One Tender Party Pack (30 Tenders)",
    },
    {
      id: 24,
      image: "/images/home/menumath/8/50-Original-Wings-100_8_3.webp",
      name: "Snack",
      content:
        "50 pc Original or Boneless Wings • Two orders of 8pc Tenders. Don't forget the fries!!",
    },
    {
      id: 25,
      image: "/images/home/menumath/9/Family-Pack-Original_9_1.webp",
      name: "Meal",
      content:
        "75 pc Original or Boneless Wings • Three orders of 8pc Tenders + One 3pc Tenders. Grab some fries and veggie sticks for everyone, too!",
    },
    {
      id: 26,
      image: "/images/home/menumath/9/Tender-Family-Pack-2-2_9_2.webp",
      name: "Fest",
      content:
        "Three orders of 30pc Original or Boneless Wings + Fries • Three Tender Family Packs (36 Tenders)",
    },
    {
      id: 27,
      image:
        "/images/home/menumath/9/Tenders-Tailgate-Pack_2022-06-02-234556_uxwa_9_3.webp",
      name: "Snack",
      content:
        "50pc + 6pc Original or Boneless Wings • Two 8pc Tenders + 2pc Tenders. Get extra flavor, fries, dips and of course veggie sticks!",
    },
    {
      id: 28,
      image: "/images/home/menumath/10/Family-Pack-Original_10_1.webp",
      name: "Meal",
      content:
        "Two Original or Boneless Wing Family Packs • One Family & One Party Tender Party Pack (30 Tenders)",
    },
    {
      id: 29,
      image: "/images/home/menumath/10/Boneless-Party-Pack_10_2.webp",
      name: "Fest",
      content:
        "Two Original or Boneless Wings Party Packs • Four Tender Family Packs (48 Tenders)",
    },
    {
      id: 30,
      image: "/images/home/menumath/10/50-Original-Wings-100_10_3.webp",
      name: "Snack",
      content:
        "Two orders of 30pc Original or Boneless Wings • Two orders of 8pc Tenders + 4pc Tenders. You'll want fries, veggie sticks, and extra dips for this crowd.",
    },
  ];

  const [value, setValue] = useState(1);

  return (
    <div className="relative max-w-7xl mx-auto bg-linear-to-br from-[#11B7DD] via-[#11B7DD] to-[#e78066] overflow-hidden">
      <div className="bg-black/60">
        {/* --- BACKGROUND LAYER (IMAGE + OPACITY + FIXED) --- */}
        <div
          className="
      absolute inset-0 
      bg-[url('/images/home/banners/menumath_bg.png')] 
      bg-cover bg-center bg-no-repeat bg-fixed
      opacity-20
      pointer-events-none
    "
        />

        {/* --- CONTENT LAYER (FULLY CLEAR) --- */}
        <div className="relative z-10 px-6 lg:px-14 pt-6 pb-10">
          <div className="text-center text-white">
            <h2 className="text-4xl font-semibold uppercase">MENU MATH</h2>
            <p className="text-lg font-medium uppercase py-2">
              Choose a Snack, Meal or Feast. Scroll through to decide!
            </p>
          </div>

          {/* <div className="border-b-2 border-orange-500"></div> */}
          {/*<div className="border-b-2 border-orange-500"></div>*/}

          {/* HOW MANY PEOPLE */}
          <div className="mt-5">
            <div className="w-full max-w-4xl mx-auto text-white">
              <h2 className="text-2xl lg:text-4xl font-semibold text-center uppercase">
                HOW MANY PEOPLE ? <br />
                <span className="text-7xl py-2">{value}</span>
              </h2>

              <div className="flex items-center gap-4 justify-center my-4">
                <span className="text-3xl font-semibold">1</span>

                <input
                  type="range"
                  min={1}
                  max={10}
                  value={value}
                  onChange={(e) => setValue(Number(e.target.value))}
                  className="
              w-full h-2 bg-orange-500 rounded-full appearance-none cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:h-6
              [&::-webkit-slider-thumb]:w-6
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-white
              [&::-webkit-slider-thumb]:border
              [&::-webkit-slider-thumb]:border-black
            "
                />

                <span className="text-3xl font-semibold">10</span>
              </div>
            </div>
          </div>

          {/* MENU CARDS */}
          <div className="flex justify-center items-center gap-6 py-6 ">
            <button>
              <FaCaretLeft size={50} className="font-bold text-white" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
              {Array.from({ length: 3 }).map((_, idx) => {
                const item = MenuMathSection[(value - 1) * 3 + idx];
                if (!item) return null;

                return (
                  <li
                    key={idx}
                    className="border-2 border-gray-200 rounded-lg overflow-hidden transition-all duration-300
                         hover:scale-[1.02] flex flex-col bg-white shadow-md"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={500}
                      height={350}
                      className="object-cover w-full h-62.5"
                    />

                    <div className="py-4 px-4 flex flex-col flex-1">
                      <h3 className="text-center text-[#E7603E] uppercase font-bold text-xl">
                        {item.name}
                      </h3>

                      <p className="text-center mt-2 leading-relaxed text-gray-700">
                        {item.content}
                      </p>
                      {/* ORDER BUTTON */}
                      <div className="mt-auto flex justify-center py-4">
                        <a href="/locations">
                          <button
                            className="bg-[#11b7dd] px-6 py-3 text-white rounded-full font-bold text-lg cursor-pointer
                                        transition-transform duration-200 hover:scale-105"
                          >
                            ORDER NOW
                          </button>
                        </a>
                      </div>
                    </div>
                  </li>
                );
              })}
            </div>

            <button className="text-3xl cursor-pointer px-2">
              <FaCaretRight size={50} className="font-bold text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function LearnMore() {
  return (
    <div className="max-w-7xl mx-auto px-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-10">
        {/* Franchise Card */}
        <div className="relative min-h-80 rounded-xl bg-[#11B7DD] overflow-hidden group shadow-lg">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-[url('/images/home/banners/learn1.png')] 
        bg-contain bg-right bg-no-repeat opacity-90 m-10 group-hover:scale-105 transition-transform duration-500"
          ></div>

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-center px-8 py-10">
            <h2 className="text-4xl font-extrabold text-black">OWN THE ZONE</h2>

            <p className="text-xl mt-4 max-w-xs text-black/90">
              Franchise with Wing Zone today and grow with us.
            </p>

            <a href="/franchise">
              <button
                className="mt-6 w-fit px-10 py-3 text-lg font-semibold border-2 border-black
          hover:bg-black hover:text-white transition-all duration-300"
              >
                LEARN MORE
              </button>
            </a>
          </div>
        </div>

        {/* Brand Story Card */}
        <div className="relative min-h-80 rounded-xl bg-[#f07353] overflow-hidden group shadow-lg">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-[url('/images/home/banners/learn.png')] 
        bg-cover bg-right bg-no-repeat opacity-80 group-hover:scale-105 transition-transform duration-500"
          ></div>

          {/* Overlay for readability */}
          <div className="absolute inset-0 bg-black/10"></div>

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-center px-8 py-10 text-black">
            <h2 className="text-4xl font-extrabold leading-tight max-w-md">
              LEARN ABOUT THE NEW WING ZONE
            </h2>

            <p className="text-lg mt-4 max-w-lg text-black/90">
              Our revolutionary cooking process delivers bigger, juicier,
              tastier wings in far less time.
            </p>

            <a href="/about">
              <button
                className="mt-6 w-fit px-10 py-3 text-lg font-semibold border-2 border-black
          hover:bg-black hover:text-white transition-all duration-300"
              >
                LEARN MORE
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>

    // <div className="max-w-7xl mx-auto">
    //   <div className="grid grid-cols-2 p-10 gap-10">
    //     <div className="relative h-full bg-[#11B7DD] overflow-hidden">
    //       {/* Background image (white map icon + drawings) */}
    //       <div className="absolute inset-0 bg-[url('/images/home/banners/learn1.png')] bg-contain bg-right bg-no-repeat opacity-90 h-80 m-12"></div>
    //       {/* Text + Button */}
    //       <div className="relative z-10 px-5 py-5">
    //         <h2 className="text-4xl font-extrabold text-black">OWN THE ZONE</h2>
    //         <p className="text-2xl py-4 w-52">Franchise with Wing Zone now!</p>
    //         <button className="px-10 py-3 text-lg font-semibold border-2 border-black hover:bg-black hover:text-white transition">
    //           LEARN MORE
    //         </button>
    //       </div>
    //     </div>

    //     <div className="relative h-full bg-[#f07353] overflow-hidden">
    //       {/* Background chicken splash image */}
    //       <div className="absolute inset-0 bg-[url('/images/home/banners/learn.png')] bg-cover bg-right bg-no-repeat opacity-80"></div>

    //       {/* Text + Button */}
    //       <div className="relative z-10 px-5 py-5">
    //         <h2 className="text-4xl font-extrabold text-black leading-tight">
    //           LEARN ABOUT THE NEW WING ZONE
    //         </h2>

    //         <p className="text-xl py-4 w-3/4">
    //           Our revolutionary cooking process makes bigger, juicer, tastier
    //           wings in way less time
    //         </p>

    //         <button className="px-10 py-3 text-lg font-semibold border-2 border-black hover:bg-black hover:text-white transition">
    //           LEARN MORE
    //         </button>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    // <div className="max-w-7xl mx-auto">
    //   <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 px-10 py-10">
    //     {/* LEFT CARD */}
    //     <div className="relative h-full bg-[#11B7DD] p-10 overflow-hidden">
    //       {/* Background image (white map icon + drawings) */}
    //       <div className="absolute inset-0 bg-[url('/images/home/banners/learn1.png')] bg-contain bg-right bg-no-repeat opacity-90 h-96 mt-20 mr-10"></div>

    //       {/* Text + Button */}
    //       <div className="relative z-10 ">
    //         <h2 className="text-4xl font-extrabold text-black">OWN THE ZONE</h2>
    //         <p className="text-2xl py-4 w-52">Franchise with Wing Zone now!</p>

    //         <button className="px-10 py-3 text-lg font-semibold border-2 border-black hover:bg-black hover:text-white transition">
    //           LEARN MORE
    //         </button>
    //       </div>
    //     </div>

    //     {/* RIGHT CARD */}
    //     <div className="relative h-full bg-[#f07353] p-10 overflow-hidden">
    //       {/* Background chicken splash image */}
    //       <div className="absolute inset-0 bg-[url('/images/home/banners/learn.png')] bg-cover bg-right bg-no-repeat opacity-80"></div>

    //       {/* Text + Button */}
    //       <div className="relative z-10 w-3/4">
    //         <h2 className="text-4xl font-extrabold text-black leading-tight">
    //           LEARN ABOUT THE NEW WING ZONE
    //         </h2>

    //         <p className="text-xl py-4">
    //           Our revolutionary cooking process makes bigger, juicer, tastier
    //           wings in way less time
    //         </p>

    //         <button className="px-10 py-3 text-lg font-semibold border-2 border-black hover:bg-black hover:text-white transition">
    //           LEARN MORE
    //         </button>
    //       </div>
    //     </div>
    //   </div>
    // </div>
  );
}
