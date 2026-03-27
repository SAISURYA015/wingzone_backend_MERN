"use client";

import { useEffect, useState } from "react";

export default function CheckoutPage() {

  const [order, setOrder] = useState(null);
  const [tipPercent, setTipPercent] = useState(20);
  const [coupon, setCoupon] = useState("");

  useEffect(() => {
    const data = localStorage.getItem("order");
    if (data) setOrder(JSON.parse(data));
  }, []);

  if (!order) {
    return <div className="p-10">No order found</div>;
  }

  const subtotal = order.total;
  const tax = 0.22;
  const tip = ((subtotal * tipPercent) / 100).toFixed(2);
  const grandTotal = (
    subtotal +
    tax +
    parseFloat(tip)
  ).toFixed(2);

  return (
    <div className="bg-gray-100 min-h-screen p-10">

      {/* Title */}
      <h1 className="text-3xl font-bold text-center mb-10">
        Checkout
      </h1>

      <div className="grid grid-cols-2 gap-6 max-w-6xl mx-auto">

        {/* LEFT SIDE */}
        <div className="space-y-6">

          {/* Ordering From */}
          <div className="bg-white p-6 border rounded">
            <h3 className="font-semibold mb-2">Ordering From</h3>
            <p className="text-sm text-gray-600">
              Wing Zone - CA, Yuba City
            </p>
            <p className="text-sm text-gray-600">
              1282 Stabler Lane #620
            </p>
            <p className="text-sm text-gray-600">
              Yuba City, CA 95993
            </p>
          </div>

          {/* Order Type */}
          <div className="bg-white p-6 border rounded">
            <h3 className="font-semibold mb-2">Order Type</h3>
            <p className="text-sm">Type: Curbside</p>
            <p className="text-sm">
              When: Wednesday at 10:30 AM
            </p>
          </div>

          {/* Additional Details */}
          <div className="bg-white p-6 border rounded space-y-3">

            <h3 className="font-semibold">Additional Details</h3>

            <input
              className="w-full border p-2 rounded"
              placeholder="Car Make"
            />

            <input
              className="w-full border p-2 rounded"
              placeholder="Car Model"
            />

            <input
              className="w-full border p-2 rounded"
              placeholder="Car Color"
            />

          </div>

          {/* Contact */}
          <div className="bg-white p-6 border rounded">

            <h3 className="font-semibold mb-2">
              Contact Info
            </h3>

            <p className="text-sm">Dave Smith</p>
            <p className="text-sm">
              example@gmail.com
            </p>
            <p className="text-sm">(248) 419-9600</p>

          </div>

          {/* Order Summary */}
          <div className="bg-white p-6 border rounded">

            <h3 className="font-semibold mb-2">
              Order Summary
            </h3>

            <div className="flex justify-between">

              <div>
                <p className="text-sm">
                  {order.product}
                </p>
                <p className="text-xs text-gray-500">
                  {order.flavors?.join(", ")}
                </p>
              </div>

              <p>${subtotal.toFixed(2)}</p>

            </div>

          </div>

        </div>


        {/* RIGHT SIDE */}
        <div className="space-y-6">

          {/* Coupon */}
          <div className="bg-white p-6 border rounded">

            <h3 className="font-semibold mb-3">
              Coupon Code
            </h3>

            <div className="flex gap-2">

              <input
                value={coupon}
                onChange={(e) =>
                  setCoupon(e.target.value)
                }
                className="border p-2 flex-1 rounded"
                placeholder="Enter code"
              />

              <button className="bg-gray-200 px-4 rounded">
                Apply
              </button>

            </div>

          </div>


          {/* Tip */}
          <div className="bg-white p-6 border rounded">

            <h3 className="font-semibold mb-3">
              Tip
            </h3>

            <div className="flex gap-2">

              {[15, 20, 25].map((p) => (
                <button
                  key={p}
                  onClick={() => setTipPercent(p)}
                  className={`border px-4 py-2 rounded
                  ${
                    tipPercent === p
                      ? "bg-black text-white"
                      : ""
                  }`}
                >
                  {p}%
                </button>
              ))}

              <button className="border px-4 py-2 rounded">
                Other
              </button>

            </div>

          </div>


          {/* Payment */}
          <div className="bg-white p-6 border rounded">

            <h3 className="font-semibold mb-3">
              Payment
            </h3>

            <select className="w-full border p-2 rounded">
              <option>Credit Card</option>
              <option>Cash</option>
            </select>

          </div>


          {/* Summary */}
          <div className="bg-white p-6 border rounded space-y-2">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>Tip</span>
              <span>${tip}</span>
            </div>

            <button className="w-full bg-gray-800 text-white py-3 mt-4 rounded flex justify-between px-4">

              <span>Place Order</span>

              <span>${grandTotal}</span>

            </button>

          </div>

        </div>

      </div>

    </div>
  );
}