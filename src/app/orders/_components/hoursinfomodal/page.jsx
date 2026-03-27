"use client";

import { X, ChevronRight } from "lucide-react";

export default function HoursInfoModal({ openHoursInfo, setOpenHoursInfo }) {
  if (!openHoursInfo) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 py-16">
      {/* Modal Container */}
      <div className="w-full max-w-lg bg-white rounded-t-2xl shadow-xl animate-scaleIn">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h2 className="text-lg font-semibold">Hours and Information</h2>
          <button onClick={() => setOpenHoursInfo(!openHoursInfo)}>
            <X className="text-gray-600" />
          </button>
        </div>
        {/* Phone */}
        <div className="px-5 py-4 border-b">
          <p className="text-sm font-medium mb-2">Phone Number</p>
          <button className="border rounded-lg px-4 py-2 text-sm font-medium">
            (530) 599-8201
          </button>
        </div>
        {/* Address */}
        <div className="px-5 py-4 border-b">
          <p className="text-sm font-medium mb-2">Address</p>
          <p className="text-sm underline">
            1282 Stabler Lane #620, Yuba City, CA 95993
          </p>
        </div>
        {/* Open Hours */}
        <div className="px-5 py-4 border-b">
          <p className="text-sm font-medium mb-3">
            Open Hours for Tuesday, January 20
          </p>

          {[
            { label: "Business", time: "11am-10pm" },
            { label: "Curbside", time: "5pm-10pm" },
            { label: "Delivery", time: "11am-10pm" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between py-3 border-t first:border-t-0"
            >
              <div className="flex items-center gap-2">
                <ChevronRight size={18} />
                <span className="text-sm font-medium">
                  {item.label}: <span className="font-normal">{item.time}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
        {/* Accepted Cards */}
        <div className="px-5 py-5">
          <p className="text-sm font-medium mb-4">Accepted Cards</p>

          <div className="flex gap-4 items-center">
            <img src="/cards/visa.png" alt="Visa" className="h-8" />
            <img src="/cards/mastercard.png" alt="MasterCard" className="h-8" />
            <img src="/cards/discover.png" alt="Discover" className="h-8" />
            <img src="/cards/amex.png" alt="Amex" className="h-8" />
          </div>
        </div>
      </div>
    </div>
  );
}
