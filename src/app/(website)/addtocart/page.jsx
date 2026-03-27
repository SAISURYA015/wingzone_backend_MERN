import React from "react";
import NavBar from "../_components/NavBar";

const AddToCart = () => {
  return (
    <div>
      <NavBar />
      <div className="w-full h-[60vh] flex flex-col justify-center items-center gap-3">
        <div className="text-4xl font-bold text-gray-800">🛒</div>

        <h2 className="text-2xl font-semibold text-gray-700">
          Working on Cart...
        </h2>

        <p className="text-gray-500">
          We’re building your cart experience. Stay tuned!
        </p>
      </div>
    </div>
  );
};

export default AddToCart;
