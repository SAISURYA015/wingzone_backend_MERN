"use client";

import Image from "next/image";
import NavBar from "../_components/NavBar";
import Footer from "../_components/Footer";

export default function BlogSection() {
  return (
    <div>
      <NavBar />
      <section className="bg-[#e8dddd] py-10 px-10">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-8">
          {/* LEFT BLOG GRID */}

          <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
            {/* Blog Card 1 */}
            <BlogCard
              image="/images/news/ifa.png"
              title="Capriotti's & Wing Zone Sign 1st International Deal"
              date="Nov 1, 2022"
              desc="Capriotti's Sandwich Shop and Wing Zone have been featured in QSR about their international deal."
            />

            {/* Blog Card 2 */}
            <BlogCard
              image="/images/news/ifa.png"
              title="Capriotti's Sandwich Shop and Wing Zone Expand National Footprint"
              date="Oct 18, 2022"
              desc="Wing Zone and Capriotti's were featured in Franchising.org announcing national expansion."
            />

            {/* Blog Card 3 */}
            <BlogCard
              image="/images/news/ifa.png"
              title="Capriotti's Sandwich Shop and Wing Zone Expand National Footprint"
              date="Oct 18, 2022"
              desc="Wing Zone and Capriotti's were featured in Franchising.org announcing national expansion."
            />
          </div>

          {/* RIGHT SIDEBAR */}

          <div className="space-y-6">
            {/* Recent Posts */}

            <div className="bg-white p-5 shadow-md">
              <h3 className="text-xl font-bold mb-4">Recent Posts</h3>

              <ul className="space-y-3 text-sm text-gray-700">
                <li>➤ Capriotti's & Wing Zone Sign 1st International Deal</li>

                <li>
                  ➤ Capriotti's Sandwich Shop and Wing Zone Expand National
                  Footprint
                </li>

                <li>
                  ➤ Master Franchise Chicken Wings is for Japan License Option
                </li>

                <li>➤ Capriotti's Opens Wing Zone Flagship Store</li>

                <li>➤ Wing Zone along with Capriotti's Partners</li>
              </ul>
            </div>

            {/* Most Popular */}

            <div className="bg-white p-5 shadow-md">
              <h3 className="text-xl font-bold mb-4">Most Popular</h3>

              <ul className="space-y-3 text-sm text-gray-700">
                <li>➤ Chicken Wings Still King During Super Bowl</li>

                <li>➤ Wing Zone Franchise Opens Second Location</li>

                <li>➤ Wing Zone Named Top 10 Franchises</li>

                <li>➤ In the Kitchen With the Wing Zone Big Game Eats</li>

                <li>➤ Wing Zone: How to get the Perfect Hot Wing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Footer active="newsfeed"/>
    </div>
  );
}

///////////////////////////////////////////////////////////

function BlogCard({ image, title, date, desc }) {
  return (
    <div className="bg-white shadow-md">
      {/* Image */}

      <div className="relative h-52 w-full bg-gray-200">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>

      {/* Content */}

      <div className="p-4">
        <h4 className="font-semibold text-sm leading-snug mb-2">{title}</h4>

        <p className="text-xs text-gray-500 mb-2">
          Posted on {date} by Wing Zone
        </p>

        <p className="text-sm text-gray-700 mb-4">{desc}</p>

        <button className="bg-[#E7603E] text-white w-full py-2 font-semibold">
          View More
        </button>
      </div>
    </div>
  );
}
