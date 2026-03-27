"use client";

import { X, ChevronRight } from "lucide-react";
import { FaPhoneAlt } from "react-icons/fa";

export default function EditOrderDetails({ openEditOrder, setOpenEditOrder }) {
  if (!openEditOrder) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      {/* Modal Container */}
      <div className="w-full max-w-lg bg-white rounded-t-2xl shadow-xl animate-scaleIn">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h2 className="text-lg font-semibold">Edit Order Details</h2>
          <button
            className="cursor-pointer"
            onClick={() => setOpenEditOrder(false)}
          >
            <X className="text-gray-600" />
          </button>
        </div>

        {/* Store Info */}
        <div className="px-5 py-4">
          <div className="flex items-center justify-between border rounded-xl p-4 cursor-pointer">
            <div>
              <p className="font-medium">WingZone - TS, Jubilee Hills</p>
              <p className="text-sm text-gray-500">
                Building 806, Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033
              </p>
              <p className="text-xs lg:text-sm flex py-1 gap-2">
                            <FaPhoneAlt />
               <span>+91-7510123456</span>
                          </p>
            </div>
            <ChevronRight className="text-gray-500" />
          </div>
        </div>

        {/* Order Type Tabs */}
        
        <div className="px-5">
          <div className="grid grid-cols-2 border rounded-xl overflow-hidden">
            <button className="py-3 font-medium bg-black text-white">
              Pickup
            </button>
            <button className="py-3 font-medium text-gray-700">Delivery</button>
          </div>
        </div>

        {/* Time Selection */}
        <div className="px-5 mt-4">
          <div className="grid grid-cols-2 border rounded-xl overflow-hidden">
            <button className="py-3 font-medium bg-black text-white">
              ASAP
            </button>
            <button className="py-3 font-medium text-gray-700">Later</button>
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
