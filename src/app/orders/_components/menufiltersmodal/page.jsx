"use client";

import { X, ChevronRight } from "lucide-react";

export default function MenuFilterDeatils({ menuFilter, setMenuFilter }) {
  if (!menuFilter) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      {/* Modal Container */}
      <div className="w-full max-w-lg bg-white rounded-t-2xl shadow-xl animate-scaleIn">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h2 className="text-lg font-semibold">Menu Filters</h2>
          <button
            className="cursor-pointer"
            onClick={() => setMenuFilter(false)}
          >
            <X className="text-gray-600" />
          </button>
        </div>

        {/* Menu Filter */}
        <div className="px-5 py-4">
          <div className="flex items-center justify-between border rounded-xl p-4 cursor-pointer">
            <div>
              <p className="font-medium">Show available items only</p>
              <p className="text-sm text-gray-500">
                Menu item availability can be affected by your order's time,
                pickup method, or if an item is out of stock.
              </p>
            </div>
            <ChevronRight className="text-gray-500" />
          </div>
        </div>

        {/* Update Button */}
        <div className="px-5 py-6">
          <button className="w-full py-4 bg-black text-white font-semibold rounded-xl">
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
