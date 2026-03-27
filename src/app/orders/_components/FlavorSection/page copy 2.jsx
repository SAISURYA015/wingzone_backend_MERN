"use client";

import { menuSections } from "@/data/OrderMenuflavor";
import { useEffect, useState } from "react";

export default function FlavorMenu({ scrollRef }) {
  return (
    <div className="bg-gray-50">
      <SubMenu scrollRef={scrollRef} />
      <FlavorItem />
    </div>
  );
}

function SubMenu({ scrollRef }) {
  const [active, setActive] = useState("choose2flavors");

  const scrollToSection = (id) => {
    const container = scrollRef.current;
    const el = document.getElementById(id);

    if (container && el) {
      container.scrollTo({
        top: el.offsetTop - 100,
        behavior: "smooth",
      });

      setActive(id);
    }
  };

  useEffect(() => {
    const container = scrollRef.current;

    const handleScroll = () => {
      const scrollPos = container.scrollTop + 120;

      for (let section of menuSections) {
        const el = document.getElementById(section.id);

        if (
          el &&
          el.offsetTop <= scrollPos &&
          el.offsetTop + el.offsetHeight > scrollPos
        ) {
          setActive(section.id);
          break;
        }
      }
    };

    container?.addEventListener("scroll", handleScroll);

    return () => container?.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="sticky top-0 z-50 bg-white shadow-md">
      <div className="flex overflow-x-auto whitespace-nowrap px-2">
        {menuSections.map((cat) => (
          <button
            key={cat.id}
            onClick={() => scrollToSection(cat.id)}
            className="relative px-2 py-3 text-[9px] font-semibold uppercase cursor-pointer"
          >
            {cat.label}

            <span
              className={`absolute left-1/2 -translate-x-1/2 bottom-0 h-[2px] bg-[#E7603E]
              ${active === cat.id ? "w-16" : "w-0"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

// function FlavorAccordion({ section }) {
//   const [open, setOpen] = useState(true);
//   const [selectedFalavor, setSelectedFalvor] = useState(false);
//   const [flavorQty, setFlavourQty] = useState(20);


//   return (
//     <div className="mb-2 rounded-2xl ">
//       {/* HEADER */}
//       <div
//         onClick={() => setOpen(!open)}
//         className="flex justify-between items-center cursor-pointer"
//       >
//         <div>
//           <h4 className="font-semibold text-sm">{section.label}</h4>

//           {section.limitText && (
//             <p className="text-xs text-gray-500 mt-1 flex gap-2 items-center">
//               {selectedFalavor && flavorQty >= section.min ? (
//                 <span className="bg-green-500 p-1 rounded-md text-white">Completed</span>
//               ) : (
                
//                 <span className="bg-red-500 p-1 rounded-md text-white">Required</span>
//               )}
//           <span className="text-xs text-gray-500 mt-1 flex gap-2 items-center">Select a total of 20</span>
              
//             </p>
//           )}
//         </div>

//         <span className="text-lg font-bold">{open ? "-" : "+"}</span>
//       </div>

//       {/* CONTENT */}
//       {open && (
//         <div className={`grid grid-cols-2 gap-3 mt-4 `}>
//           {section.data.map((item, i) => (
//             <div
//               key={i}
//               className={`border rounded-xl p-2 flex justify-between items-center text-sm hover:bg-gray-50 transition ${selectedFalavor === false ? "border-none" : 'border-green-400'}`}
//               onClick={() => setSelectedFalvor(!selectedFalavor)}
//             >
//               <span>{item.title}</span>

//               {/* Quantity */}
//               {section.type === "quantity" && selectedFalavor && (
//                 <p className="text-xs text-gray-500 flex items-center justify-center gap-2">
//                   <span onClick={() => setFlavourQty(flavorQty - section.min)} className="rounded-full border h-4 w-4 flex items-center justify-center text-black">
//                     -
//                   </span>
//                   {flavorQty} 
//                   <span onClick={() => setFlavourQty(flavorQty + section.min)} className="rounded-full border h-4 w-4 flex items-center justify-center text-black">
//                     +
//                   </span>
//                 </p>
//               )}

//               {/* Rate */}
//               {item.rate && (
//                 <span className="text-xs text-green-600">{item.rate}</span>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// function FlavorItem() {
//   return (
//     <div className="px-4 py-4">
//       {menuSections.map((section) => (
//         <section id={section.id} key={section.id} className="mb-2 scroll-mt-32">
//           <FlavorAccordion section={section} />
//         </section>
//       ))}
//     </div>
//   );
// }


function FlavorAccordion({ section }) {
  const [open, setOpen] = useState(true);
  const [selectedFalavor, setSelectedFalvor] = useState(false);
  const [flavorQty, setFlavourQty] = useState(20);


  return (
    <div className="mb-2 rounded-2xl ">
      {/* HEADER */}
      <div
        onClick={() => setOpen(!open)}
        className="flex justify-between items-center cursor-pointer"
      >
        <div>
          <h4 className="font-semibold text-sm">{section.label}</h4>

          {section.limitText && (
            <p className="text-xs text-gray-500 mt-1 flex gap-2 items-center">
              {selectedFalavor && flavorQty >= section.min ? (
                <span className="bg-green-500 p-1 rounded-md text-white">Completed</span>
              ) : (
                
                <span className="bg-red-500 p-1 rounded-md text-white">Required</span>
              )}
          <span className="text-xs text-gray-500 mt-1 flex gap-2 items-center">Select a total of 20</span>
              
            </p>
          )}
        </div>

        <span className="text-lg font-bold">{open ? "-" : "+"}</span>
      </div>

      {/* CONTENT */}
      {open && (
        <div className={`grid grid-cols-2 gap-3 mt-4 `}>
          {section.data.map((item, i) => (
            <div
              key={i}
              className={`border rounded-xl p-2 flex justify-between items-center text-sm hover:bg-gray-50 transition ${selectedFalavor === false ? "border-none" : 'border-green-400'}`}
              onClick={() => setSelectedFalvor(!selectedFalavor)}
            >
              <span>{item.title}</span>

              {/* Quantity */}
              {section.type === "quantity" && selectedFalavor && (
                <p className="text-xs text-gray-500 flex items-center justify-center gap-2">
                  <span onClick={() => setFlavourQty(flavorQty - section.min)} className="rounded-full border h-4 w-4 flex items-center justify-center text-black">
                    -
                  </span>
                  {flavorQty} 
                  <span onClick={() => setFlavourQty(flavorQty + section.min)} className="rounded-full border h-4 w-4 flex items-center justify-center text-black">
                    +
                  </span>
                </p>
              )}

              {/* Rate */}
              {item.rate && (
                <span className="text-xs text-green-600">{item.rate}</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function FlavorItem() {
  return (
    <div className="px-4 py-4">
      {menuSections.map((section) => (
        <section id={section.id} key={section.id} className="mb-2 scroll-mt-32">
          <FlavorAccordion section={section} />
        </section>
      ))}
    </div>
  );
}
