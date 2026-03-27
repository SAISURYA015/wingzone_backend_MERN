"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import Footer from "../(website)/_components/Footer";
import { CircleUserRound, Home, Menu, User, X } from "lucide-react";

function Areas() {
  return (
    <div>
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow-lg z-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center px-6 h-20">
            <button >
              <Menu />
            </button>

            <Link href="/">
              <img
                src="/images/home/wingzoneLogo.png"
                alt="Wing Zone"
                className="h-12 lg:h-16"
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
      <StoreLocations />
      <Footer />
    </div>
  );
}

export default Areas;

function StoreLocations() {
    
  const locations = [
  {
    city: "Hyderabad",
    area: "Jubilee Hills",
    name: "JUBILEE HILLS",
    address:
      "Building 806, Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033",
    phone: "7510123456",
  },
  {
    city: "Hyderabad",
    area: "Gachibowli",
    name: "GACHIBOWLI",
    address:
      "South India Shopping Mall, Gachibowli, Hyderabad, Telangana 500081",
    phone: "9646123456",
  },
  {
    city: "Hyderabad",
    area: "Kokapet",
    name: "KOKAPET",
    address:
      "One Golden Mile, Ground Floor, Golden Mile Road, Kokapet, Hyderabad, Telangana 500075",
    phone: "8008604800",
  },
  {
    city: "Hyderabad",
    area: "Airport",
    name: "HYDERABAD AIRPORT",
    address:
      "Aero Plaza, Rajiv Gandhi International Airport, Shamshabad, Telangana 500409",
    phone: "9336445566",
  },
  {
    city: "Hyderabad",
    area: "Kompally",
    name: "KOMPALLY",
    address:
      "Cine Planet, Damro Building, Kompally, Hyderabad, Telangana 500014",
    phone: "9336445566",
  },
  {
    city: "Bangalore",
    area: "PhoenixMall",
    name: "PHOENIXMALL",
    address:
      "Level 2, Phoenix Marketcity, Whitefield Main Road, Mahadevapura, Bengaluru 560048",
    phone: "7892152279",
  },
  {
    city: "Bangalore",
    area: "BTM Layout",
    name: "BTM Layout",
    address: "100 Feet Rd, Bangalore",
    phone: "6360198721",
  },
  {
    city: "Bangalore",
    area: "JP Nagar",
    name: "JP Nagar",
    address: "100 Feet Rd, Bangalore",
    phone: "6360198721",
  },
  {
    city: "Bangalore",
    area: "PhoenixMall",
    name: "PHOENIXMALL",
    address:"Level 2, Phoenix Marketcity, Whitefield Main Road, Devasandra Industrial Estate, Mahadevapura Bengaluru, Karnataka 560048",
    phone: "7892152279",
  },
  {
    city: "Bangalore",
    area: "Indiranagar",
    name: "INDIRANAGAR",
    address:
      "Binnamangala, 838/A, 100 Feet Rd, First Stage, Indiranagar, Bengaluru, Karnataka 560038",
    phone: "6360198721",
  },
  {
    city: "Bangalore",
    area: "Airport Quad",
    name: "BANGALORE AIRPORT QUAD",
    address:
      "The Quad, Kempegowda International Airport, Bengaluru International Airport, Bengaluru, Karnataka 560300",
    phone: "8951144608",
  },
  {
    city: "Bangalore",
    area: "Falcon Mall",
    name: "FALCON MALL",
    address:
      "Forum South Bangalore Mall Level 3, Anjanadri Layout, Konanakunte Cross Metro Station, Bengaluru, Karnataka",
    phone: "7259558576",
  }
];

  const [selected, setSelected] = useState("Hyderabad");

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-gray-100 px-6 py-3 flex items-center text-lg">
        <span className="font-semibold">All Locations</span>
        <span className="mx-2 text-gray-400">›</span>
        <span className="text-gray-600 lowercase">{selected}</span>
      </div>

      <h2 className="text-2xl font-bold p-6">All Locations in Hyderabad / Bangalore</h2>

      {/* Location Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-6 pb-10">
        {locations.map((item, index) => (
          <div
            key={index}
            onClick={() => setSelected(item.name)}
            className=" rounded-xl p-6 shadow-sm  hover:scale-[1.03] transition cursor-pointer"
          >
            <div className="flex flex-col gap-3">
              
              {/* Title */}
              <h2 className="text-lg font-bold flex items-center gap-2">
                <IoLocationOutline /> {item.name} - {item.city}
              </h2>

              {/* Address */}
              <p className="text-sm text-gray-600 max-w-md">
               {item.address}
              </p>

              {/* Phone */}
              <p className="flex items-center gap-2 font-semibold">
                <FaPhoneAlt size={14} className="text-orange-500" />
                {item.phone}
              </p>
              <p className="text-xs bg-gray-100 font-thin text-orange-500 border-l-2 py-2 px-2 rounded-sm">
                WingZone - {item.name}, is 13.5 hours behind you
              </p>

              {/* Button */}
              <div  className="bg-orange-500 text-white px-4 py-2 rounded-md text-sm text-center">
                <Link
                  href="/orders"
                >
                  ORDER NOW
                </Link>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}