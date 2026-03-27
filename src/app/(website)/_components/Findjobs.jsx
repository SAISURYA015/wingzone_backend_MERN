"use client";
import { useState } from "react";

function FindJobs() {
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [position, setPosition] = useState("");
  const [type, setType] = useState("");

  const cityAreaMap = {
  hyderabad: ["Jubilee Hills", "Kokapet", "Gachibowli"],
  bangalore: ["BTM Layout", "Tin Factory", "Marathahalli"],
};

const handleCityChange = (e) => {
  const selectedCity = e.target.value;
  setCity(selectedCity);
  setArea(""); // reset area
};
  const handleSubmit = () => {
    console.log({ location, position, type });
  };

  return (
    <div className="bg-[#fff1ed]">
      <h2 className="text-3xl font-bold mb-2 px-20">FIND MY JOBS</h2>

      <section
        className="bg-cover bg-center py-8"
        style={{
          backgroundImage: "url('/images/careers/fijob.png')",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 text-white">
          
          {/* Form Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-10">

              {/* CITY */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                CITY
              </label>
              <select
                value={city}
                onChange={handleCityChange}
                className="w-full bg-gray-200 rounded-md h-12 px-4 text-black outline-none"
              >
                <option value="">Select City</option>
                <option value="hyderabad">Hyderabad</option>
                <option value="bangalore">Bangalore</option>
              </select>
            </div>

            {/* AREA */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                AREA
              </label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                disabled={!city}
                className="w-full bg-gray-200 rounded-md h-12 px-4 text-black outline-none disabled:bg-gray-300"
              >
                <option value="">Select Area</option>

                {city &&
                  cityAreaMap[city].map((areaName, index) => (
                    <option key={index} value={areaName}>
                      {areaName}
                    </option>
                  ))}
              </select>
            </div>

            {/* Position */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                JOB TITLE
              </label>
              <select
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                className="w-full bg-gray-200 rounded-md h-12 px-4 text-black outline-none"
              >
                <option value="">Select Job Title</option>
                <option value="kpm">Kitchen Production Manager</option>
                <option value="parttime">Line Cook / Prep Cook</option>
                <option value="supervisiors">Supervisiors</option>
                <option value="teammebers">Team Members</option>
                <option value="maintainence">Maintainance</option>
                <option value="f&b">F&B Trainer</option>
                <option value="others">Others</option>
              </select>
            </div>

            {/* Job Type Dropdown */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                TYPE
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-gray-200 rounded-md h-12 px-4 text-black outline-none"
              >
                <option value="">Select Type</option>
                <option value="fulltime">Full-Time</option>
                <option value="parttime">Part-Time</option>
              </select>
            </div>

          </div>

          {/* Button */}
          <div className="flex justify-center">
            <button
              onClick={handleSubmit}
              className="bg-[#E7603E] text-white font-semibold px-12 py-3 rounded-sm hover:bg-[#d55233] transition"
            >
              Find Jobs
            </button>
          </div>

        </div>
      </section>
    </div>
  );
}

export default FindJobs;