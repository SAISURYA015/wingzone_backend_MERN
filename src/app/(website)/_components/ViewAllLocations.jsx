"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { CircleUserRound, Home, MapPin, Menu, Search, User, X } from "lucide-react";
import Link from "next/link";
import { useLocation } from "@/context/LocationContext";
import { locationsData } from "@/data/locations";

export default function ViewAllLocations({ locationName }) {
  const [sideBar, setSideBar] = useState(false);
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const { selectedLocation } = useLocation();

  console.log(locationName, "decoded");

  const LeafletMap = dynamic(() => import("./LeafletMap"), {
    ssr: false,
  });

  const filteredLocations = locationsData.filter(
    (loc) => (!city || loc.city === city) && (!area || loc.area === area),
  );

  useEffect(() => {
    if (locationName) {
      setArea(locationName);
    }
  }, [locationName]);

  return (
    <div>
      {/* NAVBAR SPACER */}
      <div className="relative h-20" />

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow-lg z-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center px-6 h-20">
            <button onClick={() => setSideBar(!sideBar)}>
              <Menu />
            </button>

            <Link href="/">
              <img
                src="/images/home/wingzoneLogo.png"
                alt="Wing Zone"
                className="h-12 lg:h-20"
              />
            </Link>

            <Link href="/user/login">
              <div className="flex gap-2 items-center">
                <CircleUserRound />
                <span className="text-xl font-medium">Sign in</span>
              </div>
            </Link>
          </div>
        </div>
      </nav>

      {/* PAGE LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-6 h-[calc(100vh-80px)]">
        {/* MAP */}
        <div className="lg:col-span-4 h-full">
          <LeafletMap locations={filteredLocations} />
        </div>

        {/* RIGHT PANEL */}
        <div className="lg:col-span-2 p-6 bg-white overflow-y-auto">
          {/* HEADER */}
          {/* <div className="mb-6">
            <h3 className="text-xl font-semibold">Choose Your Order Method</h3>
            <p className="text-gray-500 text-sm">
              Select how you'd like to receive your order
            </p>
          </div> */}

          {/* ORDER TYPE */}
          <div className="grid grid-cols-3  mb-6">
            <button className="flex flex-col items-center justify-center border rounded-l-lg py-2 px-4 bg-black text-white hover:bg-gray-900 transition">
              <span className="text-sm font-medium">Pickup</span>
            </button>

            <button className="flex flex-col items-center justify-center border p-2 hover:bg-gray-100 transition">
              <span className="text-sm font-medium">Delivery</span>
            </button>

            <button className="flex flex-col items-center justify-center border rounded-r-lg p-2 hover:bg-gray-100 transition">
              <span className="text-sm font-medium">Schedule</span>
            </button>
          </div>

          {/* DELIVERY TIME */}
          <div className="mb-6">
            <div className="grid grid-cols-2">
              <button className="border rounded-l-lg py-2 bg-black text-white">
                ASAP
              </button>

              <button className="border rounded-r-lg py-2 hover:bg-gray-100">
                Schedule Later
              </button>
            </div>
          </div>

          {/* SELECTED LOCATION */}
          {/* <div className="mb-6 border rounded-lg p-2 bg-gray-50">
            <p className="text-sm text-gray-700">
              Selected Location:
              <span className="text-lg font-semibold text-[#E7603E] pl-2 animate-bounce">
                {selectedLocation}
              </span>
            </p>
          </div> */}

          <div className="w-full max-w-xl mx-auto">
            <div className="flex items-center gap-3 border-2 border-gray-200 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-gray-200 transition">
              {/* Location Icon */}
              <MapPin className="text-gray-300" size={20} />

              {/* Input */}
              <input
                type="text"
                placeholder="Address, City and State, or Postal Code"
                className="flex-1 bg-transparent text-sm outline-none text-gray-300 placeholder-gray-500"
              />

              {/* Search Icon */}
              <Search className="text-gray-300 cursor-pointer" size={20} />
            </div>
          </div>
          <p className="text-sm text-gray-700 py-2">
            We were unable to find any participating locations in your area for
            online ordering. Please enter another address and include city and
            state for the most accurate results.
          </p>

          {/* CHANGE LOCATION */}
          <Link href="/locations">
            <button className="w-full bg-black text-white py-2 rounded-lg font-medium hover:bg-gray-900 transition cursor-pointer">
              View All Locations
            </button>
          </Link>
        </div>
      </div>

      {/* SIDEBAR */}
      {sideBar && (
        <div className="absolute top-0 h-screen bg-white shadow-xl w-72 z-50">
          <div
            className="flex justify-end p-4 cursor-pointer"
            onClick={() => setSideBar(false)}
          >
            <X />
          </div>

          <hr className="my-4" />

          <h1 className="text-2xl font-semibold px-5">Hi there!</h1>

          <div className="py-5">
            <div className="flex gap-2 items-center px-5 py-2">
              <Home />
              <span>Start a New Order</span>
            </div>

            <div className="flex gap-2 items-center px-5 py-2">
              <User />
              <span>Sign In / Create Account</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
