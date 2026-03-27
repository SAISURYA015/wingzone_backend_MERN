 "use client";
 import React, { useEffect, useState } from "react";
 import dynamic from "next/dynamic";
 import { MapPin, Phone } from "lucide-react";
 import NavBar from "../_components/NavBar.jsx";
 import Link from "next/link";
 import { useStore } from "@/store/useStore.js";
 export default function Locations() {
   const {
     city,
     area,
     setCity,
     setArea,
     locationData,
     fetchData,
     loading,
     filteredStores,
   } = useStore();
   const stores = filteredStores();
   const LeafletMap = dynamic(() => import("../_components/LeafletMap.jsx"), {
     ssr: false,
   });
   useEffect(() => {
     fetchData();
   });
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
               {/* city */}
               <select
                 value={city}
                 onChange={(e) => {
                   setCity(e.target.value);
                   setArea("");
                 }}
                 className="border rounded-lg p-3 w-1/2"
               >
                 <option value="">All Cities</option>
                 {locationData.map((loc) => {
                   return <option key={loc.id}>{loc.name}</option>;
                 })}
               </select>
               {/* area */}
               <select
                 value={area}
                 onChange={(e) => setArea(e.target.value)}
                 disabled={!city}
                 className={`border rounded-lg p-3 w-1/2 ${
                   !city ? "bg-gray-200 cursor-not-allowed" : ""
                 }`}
               >
                 <option value="">Select Area</option>
                 {stores.map((store) => {
                   return (
                     <option key={store._id} value={store.name}>
                       {store.name}
                     </option>
                   );
                 })}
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
             {city ? `${city} Locations` : "ALL RESTAURANT LOCATIONS"}
           </h3>
           {/* stores list */}
           {loading ? (
             <p>Loading...</p>
           ) : (
             <div className="grid grid-cols-2 gap-4">
               {stores.map((store) => {
                 return (
                   <div
                     key={store._id}
                     className="border border-gray-200 rounded-xl p-3 bg-white shadow-sm hover:shadow-md hover:-translate-y-[2px] transition"
                   >
                     {/* NAME */}
                     <h4 className="font-semibold text-gray-800 flex items-center gap-1 mb-2">
                       <MapPin size={18} className="text-[#E7603E]" />
                       {store.name}
                     </h4>
                     {/* ADDRESS */}
                     <p className="text-xs text-gray-500 mb-2">
                       {store.address}
                     </p>
                      {/* FOOTER */}
                     <div className="flex justify-between items-center">
                       <p className="flex items-center gap-2 text-sm font-medium text-gray-700">
                         <Phone size={15} className="text-[#E7603E]" />
                         {store.mobileNumber}
                       </p>
                       <Link href="/orders">
                         <button
                           onClick={() =>
                             setSelectedLocation(store._id)
                           }
                           className="bg-[#E7603E] hover:bg-[#d84c2b] text-white text-xs px-3 py-1 rounded-md"
                         >
                           ORDER NOW
                         </button>
                       </Link>
                     </div>
                   </div>
                 );
               })}
             </div>
           )}
         </div>
         {/* Right Panel */}
         <div className="col-span-4 h-full">
           {/* <LeafletMap locations={storeData} /> */}
           <LeafletMap />
         </div>
       </div>
     </div>
   );
 }
















