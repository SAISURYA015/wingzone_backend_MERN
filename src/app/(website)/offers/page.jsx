"use client";
import { useEffect, useState } from "react";
import NavBar from "../_components/NavBar";
import Footer from "../_components/Footer";
// import Loader from "../components/Loader";

import off1 from "../../../../public/images/home/banners/wzbanner.png";
import off2 from "../../../../public/images/home/banners/offerBan.png";
import Carousel from "../_components/carousel";

const Offers = () => {
  // const [isLoading, setIsLoading] = useState(true);

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setIsLoading(false);
  //   }, 1200);

  //   return () => clearTimeout(timer);
  // }, []);

  // if (isLoading) return <Loader />;
  const banners = [off1, off2];

  return (
    <div>
      <NavBar active="offers" />

      {/* <a href="/locations"><div>
        <img src="/images/home/banners/wzbanner.png" alt="Wingzone Banner" />
      </div>
      </a> */}

      <a href="/orders">
        <Carousel
          slideImages={banners.map((img) => img.src)}
          slideInterval={3000}
        />
      </a>
      <Footer />
    </div>
  );
};

export default Offers;
