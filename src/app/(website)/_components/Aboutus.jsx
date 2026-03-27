"use client";

import React from "react";
import Image from "next/image";
import { Users } from "lucide-react";

// const seniorTeam = [
//   {
//     name: "Ashley Morris",
//     role: "CEO",
//     img: "/images/franchise_new/about/ash_morris.png",
//   },
//   {
//     name: "Janson Smylie",
//     role: "President",
//     img: "/images/franchise_new/about/janson.png",
//   },
//   {
//     name: "David Bloom",
//     role: "Chief Development and Growth Officer",
//     img: "/images/franchise_new/about/david.png",
//   },
//   {
//     name: "Brent Erwin",
//     role: "Chief Financial Officer",
//     img: "/images/franchise_new/about/brent.png",
//   },
//   {
//     name: "Kim Lewis",
//     role: "Chief Marketing Officer",
//     img: "/images/franchise_new/about/kim.png",
//   },
// ];

// const boardMembers = [
//   {
//     name: "George Chanos",
//     role: "Chairman Of the board",
//     img: "/images/franchise_new/about/bm1.png",
//   },
//   {
//     name: " Shelly sun",
//     role: "Board Member",
//     img: "/images/franchise_new/about/bm2.png",
//   },
//   {
//     name: "David Bar",
//     role: "Board Member",
//     img: "/images/franchise_new/about/bm3.png",
//   },
// ];

const Aboutus = () => {
  return (
    <div>
      <section className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div
          className="animate-right"
          style={{
            WebkitTextStroke: "1px #11b7dd",
            textShadow: "2px 2px 5px rgba(0,0,0,0.2)",
          }}
        >
          <h2 className="text-3xl font-extrabold uppercase mb-2 flex items-center gap-2">
            <span>About Us</span>
          </h2>
          <div className="w-28 h-1 bg-[#E7603E] mb-4"></div>
        </div>

        <p className="text-xl font-medium mb-2">
          Chicken Wings Franchise with a Flavorholic Story
        </p>

        {/* INTRO */}
        <div className="space-y-5 text-gray-700 leading-relaxed text-sm text-justify">
          <p>
            Necessity is the mother of invention. Founders Matt Freidman and
            Adam Scott grew up in upstate New York so when they ventured off to
            college in Florida they missed a few things from home. As students
            at the University of Florida, one thing they craved on game day was
            the crispy, flavorful wings from home. They decided that if they
            couldn’t find them, they would create them. “If there are no decent
            wings in Gainesville, we’ll just have to make our own.” so each
            evening, Matt and Adam commandeered their fraternity house kitchen
            to serve as a chicken wing laboratory. Into the night, they
            developed flavor ideas and served the hot wings to a house full of
            willing taste testers. Little did they know that their “research
            assignment” would one day become an international franchise
            operation. One by one they perfected recipes that years later would
            become{" "}
            <strong className="text-[#E7603E]">
              Wing Zone’s trademark flavors.
            </strong>
          </p>

          <p className="text-sm">
            Thirty years later, their initial concept has exploded into a wing
            empire that has amassed an impressive following throughout the
            country and now the world. Our customers continually come back to us
            because of our 18 award-winning flavors and impressive guest-focused
            customer service. We were named a 2019 Fast Casual Top 100 Mover &
            Shaker and as we continue to expand, we are looking for driven
            entrepreneurs to help us bring our concept into new communities
            across the globe.
          </p>
        </div>
      </section>
      {/* CTA STRIP */}
      <div className="flex items-center justify-between gap-6">
        {/* Content Box */}
        <div className="mt-5 ml-16 border-2 border-[#E7603E] rounded-lg p-4 max-w-5xl w-full">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="text-xl font-medium">
                Ready To Get Into
                <span className="text-3xl md:text-5xl font-extrabold leading-tight">
                  The Flavor Game?
                </span>
              </div>
            </div>

            <a href="#getstarted">
              <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-10 py-3 font-semibold rounded-md transition whitespace-nowrap cursor-pointer">
                Contact Us to Get Started
              </button>
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative w-28 h-28 shrink-0">
          <Image
            src="/images/franchise_new/about/franshise_piece.png"
            alt="franshise_piece"
            fill
            className="object-cover"
          />
        </div>
      </div>
      <section className="max-w-6xl mx-auto">
        <div>
          {/* SECTION 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 py-6 items-center">
            <div className="relative w-full h-[300px] overflow-hidden rounded-4xl shadow group transition duration-300 hover:-translate-y-2">
              <Image
                src="/images/franchise_new/about/fr_about_1.png"
                alt="Wing Zone New Era"
                fill
                className="object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <div>
              <h3 className="text-2xl font-bold pb-1">A New Era</h3>
              <div className="w-16 h-1 bg-[#E7603E] mb-2"></div>
              <p className="text-gray-700 text-justify leading-relaxed mb-3 text-sm">
                In 2021 Capriotti’s Sandwich Shop, Inc’s leadership acquired
                Wing Zone. Jason Smylie, President and Ashley Morris, CEO, were
                well acquainted with Wing Zone and had formed a friendship with
                Matt and Adam over the years. The vision of the acquisition was
                to take Wing Zone to a national level and create efficient
                operations with multi-unit franchising opportunities. By
                applying the proven systems and processes from Capriotti’s, as
                well as leveraging national vendor relationships, Wing Zone has
                quickly become a national brand.
              </p>
              <p className="text-gray-700 text-justify leading-relaxed text-sm">
                Creating efficiencies in operation has been at the forefront of
                the growth opportunities for the Wing Zone brand. Refining the
                menu, updating the image and investing in the latest and
                greatest technology,{" "}
                <strong className="text-[#E7603E]">Wing Zone</strong> 2.0 was
                successfully launched in July 2022.
              </p>
            </div>
          </div>

          {/* SECTION 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-1">
                A Favorite Among Family & Friends
              </h3>
              <div className="w-22 h-1 bg-[#E7603E] mb-1"></div>
              <p className="text-gray-700 leading-relaxed mb-3 text-justify text-sm">
                Today, <strong className="text-[#E7603E]">Wing Zone</strong> is
                more than a franchise brand. It holds a special place in the
                hearts of wing lovers and flavor fanatics – who we like to call
                Flavorholics™. In our early days, our guests loved the flavors
                so much that they began asking that our other menu favorites be
                flavored like their wings – what Wing Zone now calls Flavor
                Fuze™. We are a family favorite as well as a go-to spot for
                friends. Our menu consists of something for just about everyone,
                our environment is warm and friendly, and we proudly own the
                lunch, dinner, and late night crowds in the QSR franchise
                environment.
              </p>
              <p className="text-gray-700 leading-relaxed text-justify text-sm">
                Having grown to over 80 restaurants in 5 countries, we have not
                kept still. We continue to develop new formats and flavors to
                give their Flavorholics the best wing experience on the planet.
                We hope you’re ready to join us.
              </p>
            </div>

            <div className="relative w-full h-[300px] overflow-hidden rounded-4xl shadow group transition duration-300 hover:-translate-y-2">
              <Image
                src="/images/franchise_new/about/fr_about_2.png"
                alt="Family Favorite"
                fill
                className="object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
          </div>

          {/* SECTION 3 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 py-8 items-center">
            <div className="relative w-full h-65 overflow-hidden rounded-4xl shadow group transition duration-300 hover:-translate-y-2">
              <Image
                src="/images/franchise_new/about/fr_about_3.png"
                alt="Hall of Famers"
                fill
                className="object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-1">Hall of Famers</h3>
              <div className="w-18 h-1 bg-[#E7603E] mb-1"></div>
              <p className="text-gray-700 leading-relaxed text-justify text-sm">
                <strong className="text-[#E7603E]">Wing Zone’s</strong> flavors
                have been recognized as the Festival Favorite at the National
                Buffalo Wing Festival, where Buffalo Bliss was the official
                flavor for the wing-eating competition. Wing Zone has also
                received awards for Hot Shot, Thai Chili, and Garlic Parm.
              </p>
            </div>
          </div>
        </div>
        {/* meet the team */}
        {/* <div>
          <h3 className="text-2xl text-center font-semibold underline underline-offset-4">
            TEAM USA
          </h3>
          <div>
            <h4 className="text-lg font-semibold uppercase py-2">
              Senior Leadership Team
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-10 p-2">
              {seniorTeam.map((senior, index) => {
                return (
                  <div
                    key={index}
                    className="overflow-hidden flex flex-col bg-[#fff1ed]"
                  >
                    <div className="relative w-full h-55">
                      <Image
                        src={senior.img}
                        alt={senior.name}
                        fill
                        className="object-cover hover:scale-110 hover:-translate-y-2 transition duration-300"
                      />
                    </div>

                    <div className="bg-[#E7603E] text-white text-center px-3 min-h-20  flex flex-col justify-center">
                      <h3 className="font-semibold text-lg leading-tight">
                        {senior.name}
                      </h3>
                      <p className="text-sm font-medium">- {senior.role}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="py-2">
            <h4 className="text-lg text-center font-semibold uppercase py-2">
              Board Members
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-3xl mx-auto">
              {boardMembers.map((board, index) => {
                return (
                  <div
                    key={index}
                    className="overflow-hidden flex flex-col bg-[#fff1ed] rounded-xl"
                  >
                    <div className="relative w-full h-80">
                      <Image
                        src={board.img}
                        alt={board.name}
                        fill
                        className="object-cover  hover:scale-110 hover:-translate-y-2 transition duration-300"
                      />
                    </div>

                    <div className="bg-[#E7603E] text-white text-center py-2 px-3 min-h-15 flex flex-col justify-center">
                      <h3 className="font-semibold text-base leading-tight">
                        {board.name}
                      </h3>
                      <p className="text-xs font-medium">- {board.role}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div> */}
      </section>
    </div>
  );
};

export default Aboutus;
