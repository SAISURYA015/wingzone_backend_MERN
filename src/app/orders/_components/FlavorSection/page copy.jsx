// "use client"
// import React, { useState } from 'react'
// const AddOnSection = [
//   {
//     id: 1,
//     OrdersCategoryName: {
//       name: "specials",
//     },
//     OrderCategorySubMenu: [
//       {
//         id: 1,
//         image: "/images/ourmenu/bw1.png",
//         name: "20 piece Original & Large Fry - Big Game Deal",
//         rate: "$2.799",
//         content:
//           "Get ready for the Big Game with 20 Original Wings, a Large fry, and di...",
//       },
//       {
//         id: 2,
//         image: "/images/ourmenu/bw1.png",
//         name: "20 piece Original & Large Fry - Big Game Deal",
//         rate: "$2.799",
//         content:
//           "Get ready for the Big Game with 20 Original Wings, a Large fry, and di...",
//       },
//       {
//         id: 3,
//         image: "/images/ourmenu/bw1.png",
//         name: "20 piece Original & Large Fry - Big Game Deal",
//         rate: "$2.799",
//         content:
//           "Get ready for the Big Game with 20 Original Wings, a Large fry, and di...",
//       },
//       {
//         id: 4,
//         image: "/images/ourmenu/bw1.png",
//         name: "20 piece Original & Large Fry - Big Game Deal",
//         rate: "$2.799",
//         content:
//           "Get ready for the Big Game with 20 Original Wings, a Large fry, and di...",
//       },
//     ],
//   },
//   {
//     id: 2,
//     OrdersCategoryName: {
//       name: "Winger Meals",
//     },
//     OrderCategorySubMenu: [
//       {
//         id: 1,
//         image: "/images/ourmenu/bw1.png",
//         name: "Boneless Wings",
//         content:
//           "Our mouth watering boneless wings are what you are craving. We toss them in one of our award-winning flavors, and served up just in time for whatever is next in your schedule.",
//       },
//       {
//         id: 2,
//         image: "/images/ourmenu/bw2.png",
//         name: "Boneless Wings Combo (Serves 1-2)",
//         content:
//           "Is the hunger AND thirst real? This is your combo! Juicy boneless wings, fries, and a soda.",
//       },
//       {
//         id: 3,
//         image: "/images/ourmenu/bw3.png",
//         name: "Hungry for more?",
//         content:
//           "Looking for something to feed more than just yourself? If you've got a crew or family and you need to get your flavor on, click here for our group pack combos!",
//       },
//       {
//         id: 4,
//         image: "/images/ourmenu/bw4.png",
//         name: "Throwing a party?",
//         content:
//           "Sometimes you are looking to feed more than just 10 people. Maybe it's your tailgate, your office party, or your family reunion. Look for all your best party options by clicking here.",
//       },
//     ],
//   },
//   {
//     id: 3,
//     OrdersCategoryName: {
//       name: "Chicken Tenders",
//     },
//     OrderCategorySubMenu: [
//       {
//         id: 1,
//         image: "/images/ourmenu/bw1.png",
//         name: "Boneless Wings",
//         content:
//           "Our mouth watering boneless wings are what you are craving. We toss them in one of our award-winning flavors, and served up just in time for whatever is next in your schedule.",
//       },
//       {
//         id: 2,
//         image: "/images/ourmenu/bw2.png",
//         name: "Boneless Wings Combo (Serves 1-2)",
//         content:
//           "Is the hunger AND thirst real? This is your combo! Juicy boneless wings, fries, and a soda.",
//       },
//       {
//         id: 3,
//         image: "/images/ourmenu/bw3.png",
//         name: "Hungry for more?",
//         content:
//           "Looking for something to feed more than just yourself? If you've got a crew or family and you need to get your flavor on, click here for our group pack combos!",
//       },
//       {
//         id: 4,
//         image: "/images/ourmenu/bw4.png",
//         name: "Throwing a party?",
//         content:
//           "Sometimes you are looking to feed more than just 10 people. Maybe it's your tailgate, your office party, or your family reunion. Look for all your best party options by clicking here.",
//       },
//     ],
//   },
//   {
//     id: 4,
//     OrdersCategoryName: {
//       name: "Chicken Sandwich",
//     },
//     OrderCategorySubMenu: [
//       {
//         id: 1,
//         image: "/images/ourmenu/bw1.png",
//         name: "Boneless Wings",
//         content:
//           "Our mouth watering boneless wings are what you are craving. We toss them in one of our award-winning flavors, and served up just in time for whatever is next in your schedule.",
//       },
//       {
//         id: 2,
//         image: "/images/ourmenu/bw2.png",
//         name: "Boneless Wings Combo (Serves 1-2)",
//         content:
//           "Is the hunger AND thirst real? This is your combo! Juicy boneless wings, fries, and a soda.",
//       },
//       {
//         id: 3,
//         image: "/images/ourmenu/bw3.png",
//         name: "Hungry for more?",
//         content:
//           "Looking for something to feed more than just yourself? If you've got a crew or family and you need to get your flavor on, click here for our group pack combos!",
//       },
//       {
//         id: 4,
//         image: "/images/ourmenu/bw4.png",
//         name: "Throwing a party?",
//         content:
//           "Sometimes you are looking to feed more than just 10 people. Maybe it's your tailgate, your office party, or your family reunion. Look for all your best party options by clicking here.",
//       },
//     ],
//   },

// ];
// export default function AddOrderItemAddOn () {
//   return <div>
//     <OrderItemAddOnBar />
//     <OrderItemsAddOns />
//   </div>;
// }

// function OrderItemAddOnBar({ active, setActive }) {
//   const [searchClick, setSearchClick] = useState(false);
//   const [menuFilter, setMenuFilter] = useState(false);

//   return (
//     <div className="sticky top-20 w-full z-10 bg-white">
//       <div className="max-w-7xl mx-auto px-4 py-2 lg:px-0 lg:py-0 shadow-sm">
//         <div className="flex gap-5 px-5 py-5">
//           {/* <div
//             className="cursor-pointer list-none"
//             onClick={() => setSearchClick(true)}
//           >
//             <Search />
//           </div> */}
//           {!searchClick ? (
//             <div className="flex gap-5">
//               {AddOnSection.map((sec, index) => {
//                 const sectionId = sec.OrdersCategoryName.name
//                   .replace(/\s+/g, "")
//                   .toLowerCase();
//                 return (
//                   <li key={sectionId} className="list-none">
//                     <a
//                       href={`#${sectionId}`}
//                       onClick={() => setActive(sec.OrdersCategoryName.name)}
//                       className={`rounded-2xl text-md block ${
//                         active === sec.OrdersCategoryName.name
//                           ? "underline underline-offset-8 decoration-4 decoration-[#e7603e] font-bold"
//                           : ""
//                       }`}
//                     >
//                       <span className="text-xs font-semibold uppercase">
//                         {sec.OrdersCategoryName.name}
//                       </span>
//                     </a>
//                   </li>
//                 );
//               })}
//             </div>
//           ) : (
//             <div className="flex gap-2">
//               <input
//                 type="search"
//                 name="search"
//                 id="search"
//                 placeholder="Search items..."
//                 className="w-48 border-b"
//               />
//               <button
//                 onClick={() => setMenuFilter(true)}
//                 className="rounded-full border p-1"
//               >
//                 <SlidersHorizontal />
//               </button>
//             </div>
//           )}
//         </div>
//         {menuFilter && (
//           <MenuFilterDeatils
//             menuFilter={menuFilter}
//             setMenuFilter={setMenuFilter}
//           />
//         )}
//       </div>
//     </div>
//   );
// }

// function OrderItemsAddOns() {
//   return (
//     <div className="max-w-7xl mx-auto px-7">
//       <div>
//         {OurOrderSection.map((category) => {
//           const sectionId = category.OrdersCategoryName.name
//             .replace(/\s+/g, "")
//             .toLowerCase();
//           return (
//             <section
//               key={category.id}
//               id={sectionId}
//               data-title={category.OrdersCategoryName.name}
//             >
//               <h2 className="text-6xl font-[impact] tracking-wide text-stroke text-[#E7603E] font-bold py-4 text-center uppercase text-stroke">
//                 {category.OrdersCategoryName.name}
//               </h2>
//               <ul className="grid grid-cols-1 lg:grid-cols-3 gap-5">
//                 {category.OrderCategorySubMenu.map((itemCategory) => (
//                   <OrderItemAddOnItems
//                     key={itemCategory.id}
//                     itemCategory={itemCategory}
//                   />
//                 ))}
//               </ul>
//             </section>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// function OrderItemAddOnItems({ itemCategory }) {
//   const [addOrderItem, setAddOrderItem] = useState(false);

//   return (
//     <li className="list-none">
//       <div className="border border-gray-300 rounded-xl shadow-sm p-2">
//         <div className="grid grid-cols-2 gap-2">
//           <div>
//             <h2 className="text-md font-semibold">{itemCategory.name}</h2>
//             <p>{itemCategory.rate}</p>
//             <p className="text-xs">{itemCategory.content}</p>
//           </div>
//           <div>
//             <img src={itemCategory.image} alt="image" />
//           </div>
//         </div>
//         <div className="flex justify-end px-5">
//           <button onClick={() => setAddOrderItem(true)} className="bg-red-500 text-white p-2 rounded-xl cursor-pointer">Add Item</button>
//         </div>
//         {addOrderItem && <AddOrderItem itemCategory={itemCategory} addOrderItem={addOrderItem} setAddOrderItem={setAddOrderItem}/>}
//       </div>
//     </li>
//   );
// }




// "use client";
// import Link from "next/link";
// import { Check } from "lucide-react";
// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function AddItemForm() {
//   const router = useRouter();

//   const product = {
//     name: "20 piece Original & Large Fry - Big Game Deal",
//     price: 27.99,
//     flavors: [
//       "Honey BBQ (No Heat)",
//       "Zone Sauce (No Heat)",
//       "Korean BBQ (Mild)",
//       "Thai Chili (Mild)",
//       "Buffalo (Medium)",
//       "Nuclear Lemon Pepper (Hot)",
//       "Cool Ranch Rub (No Heat)",
//       "Garlic Parm Rub (No Heat)",
//       "Lemon Pepper Tajin Rub (Mild)",
//       "Nashville Hot Rub (Hot)",
//       "No Flavor",
//       "Spicy Peach (Medium)",
//     ],
//     sides: [
//       { name: "Big Tots", price: 0 },
//       { name: "Large Fries", price: 0 },
//       { name: "Loaded Tots", price: 4.5 },
//       { name: "Loaded Fries", price: 4.5 },
//       { name: "Loaded Mac & Cheese", price: 4.5 },
//     ],
//     dips: ["Ranch", "Bleu Cheese", "No Dip"],
//   };

//   const [selectedFlavors, setSelectedFlavors] = useState([]);
//   const [selectedSide, setSelectedSide] = useState(null);
//   const [selectedDips, setSelectedDips] = useState([]);
//   const [instruction, setInstruction] = useState("");
//   const [qty, setQty] = useState(1);
//   const [activeTab, setActiveTab] = useState("#flavors");
//   const toggleFlavor = (f) => {
//     if (selectedFlavors.includes(f)) {
//       setSelectedFlavors(selectedFlavors.filter((x) => x !== f));
//     } else if (selectedFlavors.length < 2) {
//       setSelectedFlavors([...selectedFlavors, f]);
//     }
//   };

//   const toggleDip = (d) => {
//     if (selectedDips.includes(d)) {
//       setSelectedDips(selectedDips.filter((x) => x !== d));
//     } else if (selectedDips.length < 2) {
//       setSelectedDips([...selectedDips, d]);
//     }
//   };

//   const totalPrice = (product.price + (selectedSide?.price || 0)) * qty;

//   const handleAddItem = () => {
//     const order = {
//       product: product.name,
//       flavors: selectedFlavors,
//       side: selectedSide,
//       dips: selectedDips,
//       instruction,
//       quantity: qty,
//       total: totalPrice,
//     };

//     localStorage.setItem("order", JSON.stringify(order));
//     router.push("/checkout");
//   };

//   return (
//     <div className="h-[400px] flex flex-col bg-white">
//       {/* Header */}
//       <div className="bg-white px-6 py-2">
//         <h2 className="text-xl font-semibold">{product.name}</h2>
//         <p className="text-gray-600">${product.price}</p>
//       </div>

//       {/* Navigation */}
//       <div className="flex gap-4 border-b px-2 text-xs font-bold bg-white">
//         <Link
//           href="#flavors"
//           onClick={() => setActiveTab("#flavors")}
//           className={`py-1 border-b-2 ${activeTab === "#flavors" ? "border-black text-black" : "border-transparent text-gray-500 hover:border-black"}`}
//         >
//           Choose 2 Flavors
//         </Link>

//         <Link
//           href="#side"
//           onClick={() => setActiveTab("#side")}
//           className={`py-1 border-b-2 ${activeTab === "#side" ? "border-black text-black" : "border-transparent text-gray-500 hover:border-black"}`}
//         >
//           Choose a Large Side
//         </Link>

//         <Link
//           href="#instruction"
//           onClick={() => setActiveTab("#instruction")}
//           className={`py-1 border-b-2 ${activeTab === "#instruction" ? "border-black text-black" : "border-transparent text-gray-500 hover:border-black"}`}
//         >
//           Cooking Instructions
//         </Link>

//         <Link
//           href="#dips"
//           onClick={() => setActiveTab("#dips")}
//           className={`py-1 border-b-2 ${activeTab === "#dips" ? "border-black text-black" : "border-transparent text-gray-500 hover:border-black"}`}
//         >
//           Choose 2 Dipping Sauces
//         </Link>
//       </div>

//       {/* Scroll Area */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-10">
//         {/* Flavors */}
//         <section id="flavors">
//           <h3 className="font-semibold mb-4">Choose 2 Flavors</h3>
//           <div className="grid grid-cols-2 gap-3">
//             {product.flavors.map((f) => (
//               <button
//                 key={f}
//                 onClick={() => toggleFlavor(f)}
//                 className={`p-2 border rounded-lg text-xs text-left ${
//                   selectedFlavors.includes(f)
//                     ? "bg-gray-200 border-gray-500"
//                     : "bg-white hover:bg-gray-100"
//                 }`}
//               >
//                 {f}
//               </button>
//             ))}
//           </div>
//         </section>

//         {/* Side */}
//         <section id="side">
//           <h3 className="font-semibold mb-4">Choose a Large Side</h3>
//           <div className="grid grid-cols-2 gap-3">
//             {product.sides.map((s) => (
//               <button
//                 key={s.name}
//                 onClick={() => setSelectedSide(s)}
//                 className={`p-3 border rounded-lg text-xs text-left ${
//                   selectedSide?.name === s.name
//                     ? "bg-gray-200 border-gray-500"
//                     : "bg-white hover:bg-gray-100"
//                 }`}
//               >
//                 {s.name} {s.price > 0 && `+$${s.price}`}
//               </button>
//             ))}
//           </div>
//         </section>

//         {/* Instructions */}
//         <section id="instruction">
//           <h3 className="font-semibold">Cooking Instructions</h3>
//           <p className="text-sm text-gray-500 mb-3">Optional</p>

//           <button
//             type="button"
//             onClick={() => setInstruction("Well Done (Extra Cook Time)")}
//             className={`w-full flex items-center justify-between border rounded-lg px-4 py-3 text-xs ${
//               instruction === "Well Done (Extra Cook Time)"
//                 ? "border-black bg-white"
//                 : "border-gray-300 bg-gray-50"
//             }`}
//           >
//             <span>Well Done (Extra Cook Time)</span>
//             {instruction && <Check size={18} />}
//           </button>
//         </section>

//         {/* Dips */}
//         <section id="dips">
//           <h3 className="font-semibold mb-4">Choose 2 Dipping Sauces</h3>
//           <div className="grid grid-cols-2 gap-3">
//             {product.dips.map((d) => (
//               <button
//                 key={d}
//                 onClick={() => toggleDip(d)}
//                 className={`p-3 border rounded text-xs text-left ${
//                   selectedDips.includes(d)
//                     ? "bg-gray-200 border-gray-500"
//                     : "bg-white hover:bg-gray-100"
//                 }`}
//               >
//                 {d}
//               </button>
//             ))}
//           </div>
//         </section>
//       </div>

//       {/* Footer */}
//       <div className="border-t bg-white p-4 flex items-center justify-between">
//         <div className="flex items-center gap-3">
//           <button
//             onClick={() => setQty((q) => Math.max(1, q - 1))}
//             className="border px-3 py-1 rounded"
//           >
//             -
//           </button>

//           <span>{qty}</span>

//           <button
//             onClick={() => setQty((q) => q + 1)}
//             className="border px-3 py-1 rounded"
//           >
//             +
//           </button>
//         </div>

//         <button
//           onClick={handleAddItem}
//           className="bg-gray-800 text-white px-6 py-2 rounded"
//         >
//           Add Item ${totalPrice.toFixed(2)}
//         </button>
//       </div>
//     </div>
//   );
// }



"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check } from "lucide-react";


export default function AddItemForm() {

  const router = useRouter();

  const product = {
    name: "20 piece Original & Large Fry - Big Game Deal",
    price: 27.99,

    flavors: [
      "Honey BBQ (No Heat)",
      "Zone Sauce (No Heat)",
      "Korean BBQ (Mild)",
      "Thai Chili (Mild)",
      "Buffalo (Medium)",
      "Nuclear Lemon Pepper (Hot)",
      "Cool Ranch Rub (No Heat)",
      "Garlic Parm Rub (No Heat)",
      "Lemon Pepper Tajin Rub (Mild)",
      "Nashville Hot Rub (Hot)",
      "No Flavor",
      "Spicy Peach (Medium)",
    ],

    sides: [
      { name: "Big Tots", price: 0 },
      { name: "Large Fries", price: 0 },
      { name: "Loaded Tots", price: 4.5 },
      { name: "Loaded Fries", price: 4.5 },
      { name: "Loaded Mac & Cheese", price: 4.5 },
    ],

    dips: ["Ranch", "Bleu Cheese", "No Dip"],
  };

  const [selectedFlavors, setSelectedFlavors] = useState([]);
  const [selectedSide, setSelectedSide] = useState(null);
  const [selectedDips, setSelectedDips] = useState([]);
  const [instruction, setInstruction] = useState("");
  const [qty, setQty] = useState(1);

  const toggleFlavor = (f) => {
    if (selectedFlavors.includes(f)) {
      setSelectedFlavors(selectedFlavors.filter((x) => x !== f));
    } else if (selectedFlavors.length < 2) {
      setSelectedFlavors([...selectedFlavors, f]);
    }
  };

  const toggleDip = (d) => {
    if (selectedDips.includes(d)) {
      setSelectedDips(selectedDips.filter((x) => x !== d));
    } else if (selectedDips.length < 2) {
      setSelectedDips([...selectedDips, d]);
    }
  };

  const totalPrice = (product.price + (selectedSide?.price || 0)) * qty;

  const handleAddItem = () => {

    const order = {
      product: product.name,
      flavors: selectedFlavors,
      side: selectedSide,
      dips: selectedDips,
      instruction,
      quantity: qty,
      total: totalPrice
    };

    localStorage.setItem("order", JSON.stringify(order));

    router.push("/orders/checkout");
  };

  return (
    <div className="h-[400px] flex flex-col bg-white">

      <div className="px-6 py-3 border-b">
        <h2 className="text-xl font-semibold">{product.name}</h2>
        <p className="text-gray-600">${product.price}</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-10">

        {/* Flavors */}
        <section>
          <h3 className="font-semibold mb-4">Choose 2 Flavors</h3>

          <div className="grid grid-cols-2 gap-3">

            {product.flavors.map((f) => (
              <button
                key={f}
                onClick={() => toggleFlavor(f)}
                className={`p-3 border rounded text-xs text-left
                ${
                  selectedFlavors.includes(f)
                    ? "bg-gray-200 border-gray-500"
                    : "bg-white hover:bg-gray-100"
                }`}
              >
                {f}
              </button>
            ))}

          </div>
        </section>

        {/* Side */}
        <section>
          <h3 className="font-semibold mb-4">Choose a Large Side</h3>

          <div className="grid grid-cols-2 gap-3">

            {product.sides.map((s) => (
              <button
                key={s.name}
                onClick={() => setSelectedSide(s)}
                className={`p-3 border rounded text-xs text-left
                ${
                  selectedSide?.name === s.name
                    ? "bg-gray-200 border-gray-500"
                    : "bg-white hover:bg-gray-100"
                }`}
              >
                {s.name} {s.price > 0 && `+$${s.price}`}
              </button>
            ))}

          </div>
        </section>

        {/* Instructions */}
        <section>

          <h3 className="font-semibold">Cooking Instructions</h3>
          <p className="text-sm text-gray-500 mb-3">Optional</p>

          <button
            onClick={() => setInstruction("Well Done (Extra Cook Time)")}
            className={`w-full flex items-center justify-between border rounded px-4 py-3 text-sm
            ${
              instruction === "Well Done (Extra Cook Time)"
                ? "border-black"
                : "border-gray-300 bg-gray-50"
            }`}
          >
            <span>Well Done (Extra Cook Time)</span>

            {instruction && <Check size={18} />}
          </button>

        </section>

        {/* Dips */}
        <section>
          <h3 className="font-semibold mb-4">Choose 2 Dipping Sauces</h3>

          <div className="grid grid-cols-2 gap-3">

            {product.dips.map((d) => (
              <button
                key={d}
                onClick={() => toggleDip(d)}
                className={`p-3 border rounded text-xs text-left
                ${
                  selectedDips.includes(d)
                    ? "bg-gray-200 border-gray-500"
                    : "bg-white hover:bg-gray-100"
                }`}
              >
                {d}
              </button>
            ))}

          </div>
        </section>

      </div>

      {/* Footer */}
      <div className="border-t p-4 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="border px-3 py-1 rounded"
          >
            -
          </button>

          <span>{qty}</span>

          <button
            onClick={() => setQty((q) => q + 1)}
            className="border px-3 py-1 rounded"
          >
            +
          </button>

        </div>

        <button
          onClick={handleAddItem}
          className="bg-black text-white px-6 py-2 rounded"
        >
          Add Item ${totalPrice.toFixed(2)}
        </button>

      </div>

    </div>
  );
}