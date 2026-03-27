
'use client'
import { Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import MenuFilterDeatils from "../menufiltersmodal/page";
import AddOrderItem from "../addorderitem/page";
import { OurOrderSection } from "@/data/ordermenu";



function OrderSection() {
  const [activeCategory, setActiveCategory] = useState("specials");

  // ----------- 👇 Active on Scroll Logic ----------------
    useEffect(() => {
      const sections = document.querySelectorAll("section[data-title]");
  
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveCategory(entry.target.getAttribute("data-title"));
            }
          });
        },
        { threshold: 0.3 }
      );
  
      sections.forEach((sec) => observer.observe(sec));
  
      return () => observer.disconnect();
    }, []);
    // -------------------------------------------------------
  
    // Scroll to Buffalo on first load
    useEffect(() => {
      const el = document.getElementById("bonelesswings");
      if (el) {
        setTimeout(() => {
          window.scrollTo({
            top: el.offsetTop - 160,
            behavior: "smooth",
          });
        }, 300);
      }
    }, []);
  return (
    <div>
      <OrderMenuBar active={activeCategory} setActive={setActiveCategory} />
      <OrderItems />
    </div>
  );
}

export default OrderSection;

function OrderMenuBar({ active, setActive }) {
  const [searchClick, setSearchClick] = useState(false);
  const [menuFilter, setMenuFilter] = useState(false);

  return (
    <div className="sticky top-20 w-full z-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 py-2 lg:px-0 lg:py-0 shadow-sm">
        <div className="flex gap-5 px-5 py-5">
          <div
            className="cursor-pointer list-none"
            onClick={() => setSearchClick(true)}
          >
            <Search />
          </div>
          {!searchClick ? (
            <div className="flex gap-5">
              {OurOrderSection.map((sec, index) => {
                const sectionId = sec.OrdersCategoryName.name
                  .replace(/\s+/g, "")
                  .toLowerCase();
                return (
                  <li key={sectionId} className="list-none">
                    <a
                      href={`#${sectionId}`}
                      onClick={() => setActive(sec.OrdersCategoryName.name)}
                      className={`rounded-2xl text-md block ${
                        active === sec.OrdersCategoryName.name
                          ? "underline underline-offset-8 decoration-4 decoration-[#e7603e] font-bold"
                          : ""
                      }`}
                    >
                      <span className="text-xs font-semibold uppercase">
                        {sec.OrdersCategoryName.name}
                      </span>
                    </a>
                  </li>
                );
              })}
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                type="search"
                name="search"
                id="search"
                placeholder="Search items..."
                className="w-48 border-b"
              />
              <button
                onClick={() => setMenuFilter(true)}
                className="rounded-full border p-1"
              >
                <SlidersHorizontal />
              </button>
            </div>
          )}
        </div>
        {menuFilter && (
          <MenuFilterDeatils
            menuFilter={menuFilter}
            setMenuFilter={setMenuFilter}
          />
        )}
      </div>
    </div>
  );
}

function OrderItems() {
  return (
    <div className="max-w-7xl mx-auto px-7">
      <div>
        {OurOrderSection.map((category) => {
          const sectionId = category.OrdersCategoryName.name
            .replace(/\s+/g, "")
            .toLowerCase();
          return (
            <section
              key={category.id}
              id={sectionId}
              data-title={category.OrdersCategoryName.name}
            >
              <h2 className="text-6xl font-[impact] tracking-wide text-stroke text-[#E7603E] font-bold py-4 text-center uppercase text-stroke">
                {category.OrdersCategoryName.name}
              </h2>
              <ul className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {category.OrderCategorySubMenu.map((itemCategory) => (
                  <OrderItem
                    key={itemCategory.id}
                    itemCategory={itemCategory}
                  />
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function OrderItem({ itemCategory }) {
  const [addOrderItem, setAddOrderItem] = useState(false);

  return (
    <li className="list-none">
      <div className="border border-gray-300 rounded-xl shadow-sm p-2">
        <div className="grid grid-cols-2 gap-2">
          <div>
            <h2 className="text-md font-semibold">{itemCategory.name}</h2>
            <p>{itemCategory.rate}</p>
            <p className="text-xs">{itemCategory.content}</p>
          </div>
          <div>
            <img src={itemCategory.image} alt="image" />
          </div>
        </div>
        <div className="flex justify-end px-5">
          <button onClick={() => setAddOrderItem(true)} className="bg-red-500 text-white p-2 rounded-xl cursor-pointer">Add Item</button>
        </div>
        {addOrderItem && <AddOrderItem itemCategory={itemCategory} addOrderItem={addOrderItem} setAddOrderItem={setAddOrderItem}/>}
      </div>
    </li>
  );
}