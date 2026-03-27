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



function FlavorAccordion({ section }) {
  const [open, setOpen] = useState(true);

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
            <p className="text-xs text-gray-500 mt-1">
              {section.limitText}
            </p>
          )}
        </div>

        <span className="text-lg font-bold">
          {open ? "-" : "+"}
        </span>
      </div>

      {/* CONTENT */}
      {open && (
        <div className="grid grid-cols-2 gap-3 mt-4">
          {section.data.map((item, i) => (
            <div
              key={i}
              className="border rounded-xl p-2 flex justify-between items-center text-sm hover:bg-gray-50 transition"
            >
              <span>{item.title}</span>

              {/* Quantity */}
              {section.type === "quantity" && (
                <span className="text-xs text-gray-500">
                  {item.Quantity}
                </span>
              )}

              {/* Checkbox */}
              {section.type === "checkbox" && (
                <input
                  type="checkbox"
                  defaultChecked={item.checked}
                  className="accent-[#E7603E]"
                />
              )}

              {/* Rate */}
              {item.rate && (
                <span className="text-xs text-green-600">
                  {item.rate}
                </span>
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
        <section
          id={section.id}
          key={section.id}
          className="mb-2 scroll-mt-32"
        >
          <FlavorAccordion section={section} />
        </section>
      ))}
    </div>
  );
}