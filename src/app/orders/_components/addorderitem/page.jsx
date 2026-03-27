"use client";

import { useRef, useState } from "react";
import { X } from "lucide-react";
import FlavorMenu from "../FlavorSection/page";

export default function AddOrderItem({
  addOrderItem,
  setAddOrderItem,
  title,
  description,
  image,
  price,
}) {
  const scrollRef = useRef(null);
  const [qty, setQty] = useState(1);

  if (!addOrderItem) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      
      {/* MODAL */}
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-fadeIn">
        
        <div className="grid grid-cols-5">

          {/* LEFT IMAGE */}
          <div className="lg:col-span-2 relative">
            <img
              src={image}
              alt="image"
              className="h-full w-full object-cover"
            />

            {/* subtle overlay */}
            <div className="absolute inset-0 bg-black/10"></div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="lg:col-span-3 flex flex-col h-[90vh]">

            {/* SCROLLABLE */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-5">

              {/* HEADER */}
              <div className="flex justify-between items-center py-3 sticky top-0 bg-white z-10">
                <h2 className="text-lg font-semibold">{title}</h2>

                <button
                  onClick={() => setAddOrderItem(false)}
                  className="p-2 rounded-full hover:bg-gray-100 transition cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* PRICE + DESC */}
              <div className="pb-4">
                <p className="text-lg font-bold text-[#E7603E]">{price}</p>
                <p className="text-sm text-gray-500 mt-2">{description}</p>
              </div>

              {/* FLAVOR MENU */}
              <div className="mt-4">
                <FlavorMenu scrollRef={scrollRef} />
              </div>

            </div>

            {/* FOOTER */}
            <div className="bg-gray-200  p-4 grid grid-cols-4 items-center gap-4">

              {/* QUANTITY */}
              <div className="flex items-center justify-center gap-3">

                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 flex items-center justify-center rounded-full border hover:bg-gray-100 transition active:scale-90"
                >
                  -
                </button>

                <div className="w-14 text-center border rounded-lg py-1 font-medium">
                  {qty}
                </div>

                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-8 h-8 flex items-center justify-center rounded-full border hover:bg-gray-100 transition active:scale-90"
                >
                  +
                </button>

              </div>

              {/* ADD BUTTON */}
              <div className="col-span-3">
                <button className="w-full py-3 rounded-xl bg-black text-white font-semibold tracking-wide
                  hover:bg-gray-900 active:scale-[0.98] transition-all duration-200 shadow-md hover:shadow-lg">
                  
                  Add Item • {price}
                </button>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}