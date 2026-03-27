import Image from "next/image";
import React from "react";

const Investment = () => {
  return (
    <div>
      <section className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-8 items-center">
          {/* LEFT CONTENT */}
          <div>
            
            <div
              className="animate-right"
              style={{
                WebkitTextStroke: "1px #11b7dd",
                textShadow: "2px 2px 5px rgba(0,0,0,0.6)",
              }}
            >
              <h2 className="text-3xl font-extrabold uppercase mb-1">
                Investment
              </h2>
              <div className="w-16 h-1 bg-[#E7603E] mb-4"></div>
            </div>

            <h2 className="text-xl lg:text-2xl font-medium mb-2">
              Financial Requirements for Our Chicken Franchise
            </h2>

            <p className="text-gray-700 leading-relaxed text-md text-justify text-sm">
              One of the most common questions prospective franchise owners have
              when inquiring about our chicken wing franchise opportunity is
              about the financial commitment. Wing Zone is proud to offer low
              start-up costs for new owners. Our development team suggests that
              you take the time to thoroughly review our Franchise Disclosure
              Document (FDD) to fully understand the commitment. We've pulled
              some of the most relevant information and included it below. Take
              a look and reach out to us at
              <span className="font-semibold text-black"> (855) 928-3580 </span>
              if you have any questions.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative w-full h-75 overflow-hidden rounded-4xl shadow group transition duration-300 hover:-translate-y-2">
            <Image
              src="/images/franchise/investment.png"
              alt="Wing Zone Restaurant Interior"
              fill
              className="object-cover transition duration-500 group-hover:scale-110"
            />
          </div>
        </div>
      </section>
      {/* CTA STRIP */}
      {/* <div className="relative text-white font-semibold flex flex-col justify-center items-center p-10">
        <div className="absolute left-0 -top-10 w-28 h-28 shrink-0">
          <Image
            src="/images/franchise_new/about/franshise_piece.png"
            alt="franshise_piece"
            fill
            className="object-cover rotate-180"
          />
        </div>
      </div> */}
      {/* CTA STRIP */}
    
      <section className="max-w-6xl mx-auto pt-6 pb-2">
        <h2 className="text-2xl text-center font-semibold">OUR AWARDS</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-6 max-w-4xl mx-auto py-5">
          <div className="relative w-full h-20">
            <Image
              src="/images/franchise_new/ourawards/top.png"
              alt="award"
              fill
              className="object-contain"
            />
          </div>

          <div className="relative w-full h-20">
            <Image
              src="/images/franchise_new/ourawards/BuffaloWingFestival.png"
              alt="award"
              fill
              className="object-contain"
            />
          </div>

          <div className="relative w-full h-20">
            <Image
              src="/images/franchise_new/ourawards/TopPlacestowork2022.png"
              alt="award"
              fill
              className="object-contain"
            />
          </div>

          <div className="relative w-full h-20">
            <Image
              src="/images/franchise_new/ourawards/winner.png"
              alt="award"
              fill
              className="object-contain"
            />
          </div>

          <div className="relative w-full h-20">
            <Image
              src="/images/franchise_new/ourawards/2021.png"
              alt="award"
              fill
              className="object-contain"
            />
          </div>
          <div className="relative w-full h-20">
            <Image
              src="/images/franchise_new/ourawards/2023.png"
              alt="award"
              fill
              className="object-contain"
            />
          </div>
          <div className="relative w-full h-20">
            <Image
              src="/images/franchise_new/ourawards/Top100Movers&Shakers2024.png"
              alt="award"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Investment;
