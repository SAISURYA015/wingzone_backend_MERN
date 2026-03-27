"use client";
import React, { useEffect, useState } from "react";

const Loader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); // 1.5 seconds

    return () => clearTimeout(timer);
  }, []);

  if (loading)
    return (
      <div className="h-dvh w-dvw flex justify-center items-center bg-[#e8fbff]">
        <div className="relative w-44 h-32 rounded-xl border-4 border-[#E7603E] animate-pulse shadow-[0_0_20px_#152768]">
          <div className="flex items-center justify-center h-full">
            <img src="/images/home/wingzoneLogo.png" className="w-auto h-20" />
          </div>
        </div>
      </div>
    );

  return null; 
};

export default Loader;
