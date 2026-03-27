"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, ShoppingCart, UserCircle } from "lucide-react";
import { LuMenu, LuX } from "react-icons/lu";
import { useLocation } from "@/context/LocationContext";
import { locationsData } from "@/data/locations";
import { useAuth } from "@/context/AuthContext";


const MENU_ITEMS = [
  { id: "home", label: "HOME", href: "/" },
  { id: "ourmenu", label: "OUR MENU", href: "/ourmenu" },
  { id: "flavors", label: "FLAVORS", href: "/flavors" },
  { id: "offers", label: "OFFERS", href: "/offers" },
  { id: "franchise", label: "FRANCHISING", href: "/franchise" },
  { id: "locations", label: "LOCATIONS", href: "/locations" },
  { id: "about", label: "ABOUT US", href: "/about" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoginPopup, setIsLoginPopup] = useState(false);
  const { setSelectedLocation } = useLocation();
  const { openLogin } = useAuth();


  /* Close login popup on outside click */
  useEffect(() => {
    const closePopup = () => setIsLoginPopup(false);
    if (isLoginPopup) document.addEventListener("click", closePopup);
    return () => document.removeEventListener("click", closePopup);
  }, [isLoginPopup]);

  const isActive = (href) => pathname === href;

  return (
    <>
      {/* Spacer for fixed navbar */}
      <div className="h-20" />

      <nav className="fixed top-0 left-0 w-full bg-white shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* LOGO */}
            <Link href="/" aria-label="Home">
              <img
                src="/images/home/wingzoneLogo.png"
                alt="Wing Zone Logo"
                className="h-12 lg:h-16 rounded-lg select-none animate-left"
              />
            </Link>

            {/* DESKTOP MENU */}
            <ul className="hidden lg:flex items-center space-x-4 uppercase text-sm font-medium">
              {MENU_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="relative group px-2 py-1  overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-[#e7603e] scale-0 transition-transform duration-300  group-hover:scale-100" />
                    <span
                      className={`relative z-10 transition-colors duration-300 group-hover:text-white ${
                        isActive(item.href)
                          ? "font-semibold text-[#e7603e]"
                          : ""
                      }`}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* ACTIONS */}
            <div className="flex items-center gap-5">
              <Link href={`/order/${locationsData.area}`}>
                <button
                  onClick={() => setSelectedLocation(locationsData.area)}
                  className="relative overflow-hidden border-2 border-[#e7603e] text-black hover:bg-[#e7603e] hover:text-white px-4 py-2 text-lg font-semibold transition-all duration-300 hover:shadow-md active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#e7603e]/40 cursor-pointer"
                >
                  ORDER NOW
                </button>
              </Link>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsLoginPopup((prev) => !prev);
                }}
                aria-label="User account"
              >
                <UserCircle size={25} className="text-[#e7603e]" />
              </button>

              <Link href="/addtocart">
                <ShoppingCart size={25} className="text-[#e7603e]" />
              </Link>

              <Link href="/wishlist" className="hidden lg:block">
                <Heart size={25} className="text-[#e7603e]" />
              </Link>

              {/* MOBILE MENU BUTTON */}
              <button
                className="lg:hidden text-2xl"
                onClick={() => setIsOpen(true)}
                aria-label="Open menu"
              >
                <LuMenu />
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE OVERLAY */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}

        {/* MOBILE MENU */}
        <div
          className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg p-6 z-50 transform transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <button
            className="absolute top-4 right-4 text-2xl"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
          >
            <LuX />
          </button>

          <ul className="mt-12 space-y-4 font-semibold uppercase">
            {MENU_ITEMS.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block ${
                    isActive(item.href) ? "text-[#e7603e]" : "text-gray-700"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* LOGIN POPUP */}
        {isLoginPopup && (
          <div
            className="fixed top-20 right-26 z-50"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              {/* Arrow */}
              <div className="absolute -top-2 right-6 w-4 h-4 bg-black rotate-45 shadow"></div>

              {/* Card */}
              <div className="w-56 bg-white rounded-xl shadow-2xl border border-gray-100 p-4 animate-fadeIn">
                <h3 className="text-center font-semibold text-gray-700 mb-3">
                  Welcome 👋
                </h3>

                  <button onClick={openLogin} className="w-full flex items-center justify-center gap-2 bg-[#E7603E] text-white py-2 rounded-lg font-medium hover:bg-[#d55230] transition">
                    Login 
                  </button>

                <Link href="/user/register">
                  <button className="w-full mt-2 flex items-center justify-center gap-2 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-100 transition">
                    Register
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
