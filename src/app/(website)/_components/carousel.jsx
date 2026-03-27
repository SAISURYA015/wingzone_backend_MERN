"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export default function Carousel({ slideImages = [], slideInterval = 3000 }) {
  const [current, setCurrent] = useState(1); // start at first real slide
  const [isAnimating, setIsAnimating] = useState(true);
  const intervalRef = useRef(null);

  // Clone first and last slides
  const slides = [
    slideImages[slideImages.length - 1],
    ...slideImages,
    slideImages[0],
  ];
  const length = slides.length;

  const startSlider = () => {
    stopSlider();
    intervalRef.current = setTimeout(() => {
      setCurrent((prev) => prev + 1);
    }, slideInterval);
  };

  const stopSlider = () => {
    if (intervalRef.current) clearTimeout(intervalRef.current);
  };

  // Infinite loop transition handler
  const handleTransitionEnd = () => {
    if (current === length - 1) {
      // reached cloned last → jump to first real
      setIsAnimating(false);
      setCurrent(1);
    } else if (current === 0) {
      // reached cloned first → jump to last real
      setIsAnimating(false);
      setCurrent(length - 2);
    }
  };

  useEffect(() => {
    if (!isAnimating) {
      requestAnimationFrame(() => setIsAnimating(true));
    }
  }, [isAnimating]);

  useEffect(() => {
    startSlider();
    return () => stopSlider();
  }, [current]);

  // 🚀 FIX: Handle switching browser tabs
  useEffect(() => {
    const handleVisibility = () => {
      if (!document.hidden) {
        // When tab becomes active → reset safely & restart
        stopSlider();
        setIsAnimating(false);
        setCurrent(1);

        requestAnimationFrame(() => {
          setIsAnimating(true);
          startSlider();
        });
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  if (length === 0) return null;

  return (
    <div className="max-w-7xl mx-auto relative">
      {/* Banner Slider */}
      <div
        className="overflow-hidden"
        onMouseEnter={stopSlider}
        onMouseLeave={startSlider}
      >
        <div
          className={`flex ${
            isAnimating ? "transition-transform duration-700 ease-in-out" : ""
          }`}
          style={{ transform: `translateX(-${current * 100}%)` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {slides.map((src, index) => (
            <div key={index} className="relative w-full shrink-0 lg:h-100">
              <Image
                src={src}
                alt={`Slide ${index}`}
                fill
                className="object-cover w-full h-auto lg:h-full"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
