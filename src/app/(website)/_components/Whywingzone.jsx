import React from "react";
import Image from "next/image";

const Whywingzone = () => {
  return (
    <div>
      <section className="w-full">
        {/* ============ TOP LIGHT SECTION ============ */}
        <div className="bg-white py-2 relative overflow-hidden px-6 md:px-12 lg:px-16">
          <div>
            {/* LEFT CONTENT */}
            <div className="space-y-2">
              <div
                className="animate-right"
                style={{
                  WebkitTextStroke: "1px #11b7dd",
                  textShadow: "2px 2px 5px rgba(0,0,0,0.2)",
                }}
              >
                <h2 className="text-3xl font-extrabold uppercase mb-2">
                  Why Wingzone
                </h2>
                <div className="w-16 h-1 bg-[#E7603E] mb-4"></div>
              </div>
              <h2 className="text-xl md:text-2xl font-extrabold uppercase">
                Our Support
              </h2>

              <h3 className="text-lg font-semibold text-gray-700">
                Training & Marketing Resources for Your Chicken Wing Franchise
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed text-justify">
                When entrepreneurs decide to go into business with us and join
                the Wing Zone family, we recognize that this is a major decision
                on their part. In turn, we want to do everything we can to
                ensure a successful partnership. After all, our success is
                dependent on the success of our franchise owners. That's why we
                provide each of our new franchise partners unrivaled support to
                help them reach exciting heights with our company.
              </p>

              <div>
                <h4 className="font-bold text-gray-800 mb-2">
                  Our franchise development team will assist you with:
                </h4>

                <ul className="list-disc pl-5 space-y-1 text-gray-600 text-sm">
                  <li>Site selection</li>
                  <li>
                    Build-out of your new location, including ordering
                    equipment, furniture, signage, and more
                  </li>
                  <li>Build a customized marketing plan</li>
                  <li>Ongoing support after you're up and running</li>
                </ul>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed">
                We'll also provide you with marketing, training, and business
                coaching, and we offer comprehensive training on all aspects of
                running a restaurant. All of this will help to further develop
                necessary skills and enhance relevant areas of knowledge.
              </p>

              <div>
                <h4 className="font-bold text-gray-800 mb-2">
                  Advanced Financial Management Tools
                </h4>

                <p className="text-gray-600 text-sm leading-relaxed">
                  Wing Zone is excited to offer a customized financial
                  management platform and training modules that were
                  specifically developed to help new owners manage their
                  financial performance. Fully understanding your business's
                  financial standing and capabilities will help you make
                  stronger, more targeted decisions about the future.
                </p>
              </div>

              {/* Bottom CTA Box */}
              <div className="mt-8 border-2 border-[#e7603e] p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                  <h3 className="text-xl font-bold">
                    Stand Out Among The Rest
                  </h3>
                  <p className="text-sm text-gray-600">
                    and get in touch with our franchise development team today.
                  </p>
                </div>

                <a href="#getstarted">
                  <button className="bg-[#11b7dd] cursor-pointer hover:bg-[#0da2c3] transition text-white px-6 py-3 font-semibold">
                    Contact Us to Get Started
                  </button>
                </a>
              </div>
            </div>

            {/* RIGHT CTA CARD */}
            {/* <div className="bg-[#e7603e] text-white p-8 text-center shadow-lg h-fit">
              <p className="text-sm uppercase tracking-wide">10 Steps To</p>
              <h3 className="text-2xl font-bold uppercase mt-2">
                Own The Zone
              </h3>

              <button className="mt-6 bg-white text-[#e7603e] px-5 py-2 font-semibold hover:bg-gray-100 transition">
                Learn More
              </button>
            </div> */}
          </div>

          {/* Chicken Wing Decorative Image */}
          {/* <div className="absolute bottom-0 right-0 hidden md:block">
            <Image
              src="/images/wings.png" // replace with your actual image
              alt="Chicken Wings"
              width={300}
              height={300}
              className="object-contain"
            />
          </div> */}
        </div>

        {/* ============ DARK STATS SECTION ============ */}
        <div className="bg-[#2a2a2a] text-white py-4 px-6 md:px-12 lg:px-16">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            <div className="flex flex-wrap gap-36 text-center lg:text-left">
              <div>
                <h3 className="text-2xl font-bold">25+ Years</h3>
                <p className="text-sm text-gray-300">
                  of Perfecting Our <br /> Award Winning Flavors
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold">75Lakhs</h3>
                <p className="text-sm text-gray-300">
                  Average <br /> Opening Cost
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold">50%</h3>
                <p className="text-sm text-gray-300">
                  of Orders are <br /> Take-Out/Delivery
                </p>
              </div>
            </div>

            <a href="#investment">
            <button className="bg-[#e7603e] cursor-pointer hover:bg-[#d34f2e] transition px-8 py-3 font-semibold">
              View Investment
            </button>
            </a>
          </div>
        </div>
      </section>
      <section className="w-full bg-white pt-4 px-6 md:px-12 lg:px-16">
        {/* ================= MARKET IDENTIFICATION ================= */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* LEFT CONTENT */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Market Identification</h2>

            <p className="text-sm text-gray-700 leading-relaxed text-justify">
              Wing Zone takes a partner-driven approach to developing a market.
              Most prospective owners come to us with an area in mind where they
              want to open their new location. Our team will analyze your
              preferred area and then provide you with an in-depth analysis.
            </p>

            <p className="text-sm text-gray-700 leading-relaxed">
              Our team also uses advanced real estate technology to look at
              various other characteristics of the proposed area. These
              characteristics include:
            </p>

            <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
              <li>Demographics</li>
              <li>Cellular data</li>
              <li>Psychographics</li>
              <li>Sales trends of competitors</li>
              <li>Traffic data</li>
            </ul>

            <p className="text-sm text-gray-700 leading-relaxed">
              This information provides us with the data we need to select the
              perfect location for your new restaurant, which is the key to
              success.
            </p>
          </div>

          {/* RIGHT IMAGE + INFO BOX */}
          <div className="space-y-4">
            <div className="relative w-full h-75">
              <Image
                src="/images/franchise_new/whyimage.png" // replace with actual image
                alt="Wing Zone Store"
                fill
                className="object-cover rounded-lg"
              />
            </div>

            <div className="border border-[#e7603e] p-4 text-sm bg-white">
              <span className="font-semibold text-[#11b7dd]">
                Ready to get started?
              </span>
              Visit our
              <a href="#ownthezone"><span className="text-[#e7603e] px-1 font-semibold underline cursor-pointer">
                Steps to Own The Zone
              </span>
              </a>
              page to learn more about how you can become the proud owner of a
              Wing Zone franchise location.
            </div>
          </div>
        </div>

        {/* ================= FOOD & FLAVORS ================= */}
        <div className="grid lg:grid-cols-3 py-3  gap-10 items-start">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-2 space-y-2">
            <h2 className="text-2xl md:text-3xl font-extrabold uppercase">
              Food & Flavors
            </h2>

            <h3 className="text-lg font-semibold text-gray-800">
              Our Chicken Wing Franchise Offers Something for Everyone
            </h3>

            <p className="text-sm text-gray-700 leading-relaxed text-justify">
              When you join our chicken restaurant franchise, you are backed by
              a name that customers have come to associate with the best flavor
              options in the industry. Wing Zone was named a 2019 Fast Casual
              Top 100 Mover & Shaker and has been featured at the National
              Buffalo Wing Festival.
            </p>

            <div>
              <h4 className="font-bold text-gray-800 mt-4 mb-2 text-sm uppercase">
                Some of our most popular menu items include:
              </h4>

              <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                <li>Wings: Original, Boneless, or Breaded</li>
                <li>Hand-Breaded Tenders: Marinated with our Zesty Breading</li>
              </ul>
            </div>

            {/* CTA STRIP */}
            <div className="mt-2 border-2 border-[#e7603e] p-6 flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <h3 className="text-xl font-bold">Stand Out Among The Rest</h3>
                <p className="text-sm text-gray-600">
                  and get in touch with our franchise development team today.
                </p>
              </div>

              <a href="#getstarted"><button className="bg-[#11b7dd] hover:bg-[#0da2c3] transition text-white px-6 py-3 font-semibold cursor-pointer">
                Contact Us to Get Started
              </button>
              </a>
            </div>
          </div>

          {/* RIGHT CTA CARD */}
          <div className="bg-[#e7603e] text-white p-8 text-center shadow-md h-fit">
            <p className="text-sm uppercase tracking-wide">10 Steps To</p>
            <h3 className="text-2xl font-bold uppercase mt-2">Own The Zone</h3>

            <a href="#ownthezone">
              <button className="mt-6 cursor-pointer bg-white text-[#e7603e] px-5 py-2 font-semibold hover:bg-gray-100 transition">
                Learn More
              </button>
            </a>
          </div>
        </div>
      </section>
      {/* ============ DARK STATS SECTION ============ */}
      <div className="bg-[#2a2a2a] text-white py-4 px-6 md:px-12 lg:px-16">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="flex flex-wrap gap-36 text-center lg:text-left">
            <div>
              <h3 className="text-2xl font-bold">25+ Years</h3>
              <p className="text-sm text-gray-300">
                of Perfecting Our <br /> Award Winning Flavors
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">$500k**</h3>
              <p className="text-sm text-gray-300">
                Average <br /> Opening Cost
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">85%</h3>
              <p className="text-sm text-gray-300">
                of Orders are <br /> Take-Out/Delivery
              </p>
            </div>
          </div>

          <button className="bg-[#e7603e] hover:bg-[#d34f2e] transition px-8 py-3 font-semibold">
            View Investment
          </button>
        </div>
      </div>
      <section className="w-full bg-white py-4 px-6 md:px-12 lg:px-16">
        {/* ================= TOP SECTION ================= */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* LEFT TEXT */}
          <div className="space-y-8">
            <h3 className="text-lg font-semibold">
              For the complete menu and current offers, visit{" "}
              <span className="text-[#e7603e] underline cursor-pointer">
                Menu Page
              </span>
            </h3>

            <div className="border border-[#e7603e] bg-[#fff1ed] p-4 text-sm">
              <span className="text-xl font-semibold text-[#11b7dd]">
                Ready to get started?
              </span>
              <br />
              Visit our
              <a href="#ownthezone">
                <span className="text-[#e7603e] underline font-semibold cursor-pointer px-1">
                  Steps to Own The Zone
                </span>
              </a>
              page to learn more about how you can become the proud owner of a
              Wing Zone franchise location.
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative w-full h-[220px] md:h-[200px]">
            <Image
              src="/images/franchise_new/whyimg2.png" // replace with actual image
              alt="Wing Zone Bags"
              fill
              className="object-cover rounded-4xl"
            />
          </div>
        </div>

        {/* ================= MULTI UNIT SECTION ================= */}
        <div className="mt-10 grid lg:grid-cols-3 gap-10 items-start">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold uppercase">
              Multi-Unit Growth Opportunities
            </h2>

            <p className="text-gray-700 leading-relaxed text-sm md:text-base text-justify">
              With 90% of our existing franchise partners developing, and 100%
              of new franchise partners developing three or more units, we are
              the perfect match to begin your franchise journey or add to your
              existing portfolio.
            </p>

            <p className="text-gray-700 leading-relaxed text-sm text-justify">
              Whether you're an industry veteran or new to the restaurant
              business, now’s the time to join the fan-favorite chicken wing
              franchise with a system built to optimize multi-unit operations.
              Our Area Development Agreement allows franchise partners to
              identify a market growth strategy for three or more restaurants.
            </p>

            <p className="text-gray-700 leading-relaxed text-sm text-justify">
              From site selection through the opening and beyond, we are working
              with you. Our systems and processes are best in class. They were
              built for multi-unit operators with efficiency, scalability and
              profitability built right in.
            </p>

            <p className="text-gray-700 leading-relaxed text-sm">
              Wing Zone is opening restaurants in new markets across the US.
              Territories are going fast, find your location!
            </p>
          </div>

          {/* RIGHT CTA CARD */}
          <div className="bg-[#e7603e] text-white p-8 text-center shadow-md h-fit">
            <p className="text-sm uppercase tracking-wide">10 Steps To</p>
            <h3 className="text-2xl font-bold uppercase mt-2">Own The Zone</h3>

            <a href="#ownthezone">
              <button className="mt-6 cursor-pointer bg-white text-[#e7603e] px-5 py-2 font-semibold hover:bg-gray-100 transition">
                Learn More
              </button>
            </a>
          </div>
        </div>

        {/* ================= BOTTOM CTA STRIP ================= */}
        <div className="mt-4 border-2 border-[#e7603e] p-6 flex flex-col md:flex-row justify-between items-center gap-4 bg-[#fff1ed]">
          <div>
            <h3 className="text-4xl font-bold uppercase">Massive Fan Appeal</h3>
            <p className="text-sm text-gray-600 uppercase tracking-wide">
              Join the brand that has
            </p>
          </div>

          <a href="#getstarted">
            <button className="bg-[#11b7dd] cursor-pointer hover:bg-[#0da2c3] transition text-white px-16 py-3 font-semibold text-xl">
              Get Started
            </button>
          </a>
        </div>
      </section>
      <section className="w-full bg-white">
        {/* ================= HEADER STRIP ================= */}
        <div className="relative bg-[#d9a73c] py-10 px-6 md:px-12 lg:px-20 overflow-hidden">
          {/* Decorative Wings Left */}
          <div className="absolute left-0 top-0 hidden md:block">
            <Image
              src="/images/franchise_new/whypiece.png" // replace with your image
              alt="wings"
              width={150}
              height={200}
              className="object-contain"
            />
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              Investment Information
            </h2>

            <button className="bg-[#e7603e] hover:bg-[#d34f2e] transition text-white px-8 py-3 font-semibold">
              Review Numbers
            </button>
          </div>
        </div>

        {/* ================= JEFF SECTION ================= */}
        {/* <div className="py-4 px-6 md:px-12 lg:px-20 grid lg:grid-cols-2 gap-12 items-start">
          <div className="relative w-full h-[380px]">
            <Image
              src="/images/franchise_new/information.png" // replace with actual image
              alt="Jeff Klein"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold">Jeff klein</h3>
            <p className="text-sm text-gray-700 font-semibold">Las Vegas, NV</p>
            <p className="text-sm text-gray-700 font-semibold">
              No. Of Units: 3-store Wing Zone agreement + 13 Capriotti’s
              restaurants
            </p>

            <p className="text-sm text-gray-700 leading-relaxed">
              “You hear so many stories about franchisees who hit the
              franchisor’s way or the highway. Capriotti’s isn’t like that, and
              I think that’s one of our greatest strengths. The management team
              is accessible and always open to ideas. I can just call up the
              president of the company if I need to, and I know you don’t get
              that kind of attention at other brands.
            </p>

            <p className="text-sm text-gray-700 leading-relaxed">
              Our franchise partners are really part of the fabric of the
              company. We set up our franchisees for success. There’s a culture
              of continuous improvement.”
            </p>
          </div>
        </div> */}

        {/* ================= OWNERSHIP SECTION ================= */}
        {/* <div className="pb-5 px-6 md:px-12 lg:px-20 grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold uppercase">
              Ownership
            </h2>

            <h4 className="font-semibold text-gray-800">Customized For You</h4>

            <p className="text-sm text-gray-700 leading-relaxed">
              Our customizable, comprehensive steps to ownership will set you up
              for success. Designed to make sure that we cover every detail
              necessary to ensure a smooth, seamless process. Take the first
              step today!
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-[#e7603e] hover:bg-[#d34f2e] text-white px-6 py-3 font-semibold transition">
                Step to the zone
              </button>

              <button className="border border-[#e7603e] text-[#e7603e] px-6 py-3 font-semibold hover:bg-[#e7603e] hover:text-white transition">
                Hear From More Owners
              </button>
            </div>
          </div>

          <div>
            <div className="relative w-full h-[300px]">
              <Image
                src="/images/franchise_new/Adam-Wyatt.jpg" // replace with actual image
                alt="Owner"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex justify-between bg-white px-6">
              <div className="text-md flex justify-center items-center">Adam Wyatt</div>
              <div className="flex justify-end text-md text-white py-2">
                <button className="bg-amber-500 px-6 py-1">Play</button>
              </div>
            </div>
          </div>
        </div> */}
      </section>
    </div>
  );
};

export default Whywingzone;
