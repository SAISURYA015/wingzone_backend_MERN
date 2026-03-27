import Image from "next/image";
import NavBar from "../_components/NavBar";
import Footer from "../_components/Footer";

export default function WingZoneWay() {
  return (
    <div>
      <NavBar />
      <section className="bg-[#e9e3e1] py-4 px-4 lg:px-16">
        

        {/* Row 1 */}
        <div className="grid lg:grid-cols-2 gap-10 items-center py-6">
          {/* Image */}
          <div>
            <Image
              src="/images/about/aboutPage.png"
              alt="WingZone Store"
              width={600}
              height={400}
              className="rounded-lg shadow-md w-full object-cover"
            />
          </div>

          {/* Text */}
          <div className="text-gray-800 leading-relaxed space-y-4">
            {/* Heading */}
        <div className="text-center">
          <h2
            className="text-2xl md:text-4xl font-extrabold text-[#3b0f0f]"
            style={{
              WebkitTextStroke: "0.5px #E7603E",
            }}
          >
            THE WING ZONE WAY 
          </h2>

          <h2
            className="text-md md:text-lg font-extrabold text-black"
          >
            GREAT FLAVOR, GREAT WINGS!
          </h2>
        </div>
            <p className="text-justify">
              Great wings and incredible flavor are what we do. We’ve been doing
              this since 1991. Over the years, we’ve gone from a dream at the
              University of Florida to a growing brand in over 60 locations
              throughout the United States and abroad.
            </p>

            <p className="text-justify">
              Our lineup of distinctive, crowd-pleasing flavors is the result of
              30 years of research and development, and our dedication has not
              gone unnoticed. Year after year, the National Buffalo Wing
              Festival has honored us for our crazy, fun flavors.
            </p>

            <p>We even got inducted into their prestigious "Hall of Flame!"</p>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Text */}
          <div className="lg:order-1 order-2 space-y-4">
            <h3
            className="text-md md:text-lg font-extrabold text-[#3b0f0f]"
            style={{
              WebkitTextStroke: "0.2px #E7603E",
            }}
          >
            GET READY FOR THE NEW WING ZONE!
          </h3>

            <p className="text-gray-800 leading-relaxed text-justify">
              Our stores are evolving into the future of wing restaurants, with
              a fresh look, new technology, our wings turn up juicier, tastier,
              and quicker than any wing you've ever experienced before.
            </p>

            <p className="text-gray-800 leading-relaxed text-justify">
              As Wing Zone continues to grow, with new franchise locations
              opening across the country, we've been named as one of the
              fastest-growing franchise concepts in the industry.
            </p>

            <p className="text-gray-800 leading-relaxed">
              We've even been featured on the Food Network, ESPN, CNBC, and Fox
              Business News.
            </p>
          </div>
          {/* Image */}
          <div className="lg:order-2 order-1">
            <Image
              src="/images/about/aboutpage-2.png"
              alt="WingZone Future"
              width={600}
              height={400}
              className="rounded-lg shadow-md w-full object-cover"
            />
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
