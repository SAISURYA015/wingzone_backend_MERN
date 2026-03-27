"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { MapPin, Phone } from "lucide-react";
import NavBar from "../_components/NavBar.jsx";
import Link from "next/link.js";
import { useLocation } from "@/context/LocationContext.jsx";
import { locationsData } from "@/data/locations.js";

export default function Locations() {
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const { setSelectedLocation } = useLocation();

  const LeafletMap = dynamic(() => import("../_components/LeafletMap.jsx"), {
    ssr: false,
  });

  const filteredLocations = locationsData.filter(
    (loc) => (!city || loc.city === city) && (!area || loc.area === area),
  );

  const areas = locationsData
    .filter((loc) => loc.city === city)
    .map((loc) => loc.area);

  return (
    <div>
      <NavBar />
      <div className="grid grid-cols-7 h-screen">
        {/* LEFT PANEL */}
        <div className="col-span-3 h-screen overflow-y-auto p-6 bg-gray-50">
          {/* FILTER BOX */}
          <div className="bg-white p-6 rounded-xl shadow mb-8">
            <h2 className="text-center text-lg font-semibold mb-5">
              Search City & Area
            </h2>

            <div className="flex gap-4 mb-4">
              {/* CITY */}
              <select
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setArea("");
                }}
                className="border rounded-lg p-3 w-1/2"
              >
                <option value="">Select City</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Bangalore">Bangalore</option>
              </select>

              {/* AREA */}
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                disabled={!city}
                className={`border rounded-lg p-3 w-1/2 ${
                  !city ? "bg-gray-200 cursor-not-allowed" : ""
                }`}
              >
                <option value="">Select Area</option>

                {areas.map((areaName, i) => (
                  <option key={i} value={areaName}>
                    {areaName}
                  </option>
                ))}
              </select>
            </div>

            {/* LOCATION BUTTON */}
            <div className="flex justify-center items-center pt-5">
              <button className="text-[#E7603E] font-semibold flex gap-2 items-center ">
                <MapPin size={18} />
                Use my current location
              </button>
            </div>
          </div>

          {/* HEADER */}
          <h3 className="text-center font-bold text-xl mb-6 underline underline-offset-4 decoration-[#11b7dd]">
            {city ? (
              <div className="uppercase">{city} Locations</div>
            ) : (
              "ALL RESTAURANT LOCATIONS"
            )}
          </h3>

          <div className="grid grid-cols-2 gap-6">
            {filteredLocations.map((loc, i) => (
              <div
                key={i}
                className="border border-gray-200 rounded-xl p-3 bg-white shadow-sm hover:shadow-md hover:-translate-y-[2px] transition"
              >
                <h4 className="font-semibold text-gray-800 flex items-center gap-1 mb-2">
                  <MapPin size={18} /> {loc.name}
                </h4>

                <p className="text-xs text-gray-500 mb-2">{loc.address}</p>

                {/* <div className="flex justify-between items-center">
                  <p className="flex gap-2 font-semibold">
                    <Phone size={16} /> {loc.phone}
                  </p>
                  <Link href={`/order/${loc.area}`}>
                    <button
                      onClick={() => setSelectedLocation(loc.area)}
                      className="bg-[#E7603E] text-white px-3 py-1 rounded-md"
                    >
                      ORDER NOW
                    </button>
                  </Link>
                </div> */}
                {/* FOOTER */}
                <div className="flex justify-between items-center">
                  <p className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <Phone size={15} className="text-[#E7603E]" />
                    {loc.phone}
                  </p>

                  <Link href="/orders">
                    <button
                      onClick={() => setSelectedLocation(store._id)}
                      className="bg-[#E7603E] hover:bg-[#d84c2b] text-white text-xs px-3 py-1 rounded-md"
                    >
                      ORDER NOW
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MAP */}
        <div className="col-span-4 h-full">
          <LeafletMap />
        </div>
      </div>
    </div>
  );
}
