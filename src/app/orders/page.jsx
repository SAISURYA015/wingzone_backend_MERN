"use client";
import {
  CircleUserRound,
  Home,
  MapPin,
  Menu,
  ShoppingCart,
  ShoppingCartIcon,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { RiErrorWarningLine } from "react-icons/ri";
import { FaChevronRight, FaPhoneAlt } from "react-icons/fa";
import EditOrderDetails from "./_components/editorderdetailsmodal/page";
import HoursInfoModal from "./_components/hoursinfomodal/page";
import OrderSetion from "./_components/ordersection/page";
import { useAuth } from "@/context/AuthContext";
// import { useLocation } from "@/context/LocationContext";

function OrderPage() {
  const [sideBar, setSideBar] = useState(false);
  const [OrderCart, setOrderCart] = useState(false);
  const [openEditOrder, setOpenEditOrder] = useState(true);
  const [openHoursInfo, setOpenHoursInfo] = useState(false);
  const { openLogin } = useAuth();

  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [locationData, setLocationData] = useState([]);
  const [storeData, setStoreData] = useState([]);
  const [loading, setLoading] = useState(true);

  // const { setSelectedLocation } = useLocation();

  // useEffect(() => {
  //    setOpenEditOrder(null)
  // },[])

  // ✅ Fetch Cities
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/locations");
        const data = await res.json();
        setLocationData(data);
      } catch (err) {
        console.error("Error fetching locations:", err);
      }
    };

    fetchLocations();
  }, []);

  // ✅ Fetch Stores (based on city)
  useEffect(() => {
    const fetchStores = async () => {
      try {
        setLoading(true);

        let url = "http://localhost:4000/api/stores";

        // 🔥 Backend filtering
        if (city) {
          url += `?city=${city}`;
        }

        const res = await fetch(url);
        const data = await res.json();

        // Controller returns { stores: [] }
        setStoreData(data.stores || data);
      } catch (err) {
        console.error("Error fetching stores:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStores();
  }, [city]);

  return (
    <div>
      {/* Spacer for fixed navbar */}
      <div className="relative h-20" />
      <nav className="fixed top-0 left-0 w-full bg-white shadow-lg z-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center px-6 h-20">
            <button
              className={`cursor-pointer`}
              onClick={() => setSideBar(!sideBar)}
            >
              <Menu />
            </button>
            {/* LOGO */}
            <Link href="/" aria-label="Home">
              <img
                data-aos="slide-down"
                src="/images/home/wingzoneLogo.png"
                alt="Wing Zone Logo"
                className="h-12 lg:h-16 rounded-lg select-none"
                draggable={false}
              />
            </Link>
            <div className="flex gap-6 items-center">
              <button onClick={openLogin} className="flex gap-2 cursor-pointer">
                <CircleUserRound />
                <span className="text-xl font-medium">Sign in</span>
              </button>
              <button
                className={`cursor-pointer`}
                onClick={() => setOrderCart(!OrderCart)}
              >
                <ShoppingCart />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* address and pickup */}
      <div className="p-4">
        <div
          onClick={() => setOpenEditOrder(!openEditOrder)}
          className="border border-gray-300 p-4 rounded-md flex justify-between items-center cursor-pointer"
        >

          <div>
            <h2 className="text-sm lg:text-lg  font-bold">
              WingZone - TS, Jubilee Hills
            </h2>
            <p className="text-xs lg:text-sm ">
              Building 806, Road No. 36, Jubilee Hills, Hyderabad, Telangana
              500033
            </p>
            <p className="text-xs lg:text-sm flex py-1 gap-2">
              <FaPhoneAlt />
 <span>+91-7510123456</span>
            </p>
            <div className="flex gap-2 p-2">
              <button className="text-md bg-black text-white text-xs rounded-lg px-2 py-1 cursor-pointer">Pickup</button>
              <button className="text-md bg-black text-white text-xs rounded-lg px-2 py-1 cursor-pointer">ASAP</button>
            </div>
          </div>
          
          <div>
            <FaChevronRight />
          </div>
        </div>
        {/* <div
          onClick={() => setOpenHoursInfo(!openHoursInfo)}
          className="flex justify-between items-center border border-gray-300 p-4 rounded-md mt-4"
        >
          <div className="flex items-center gap-2">
            <div>
              <RiErrorWarningLine />
            </div>
            <div>
              <h2>
                <span className="text-sm lg:text-lg font-bold">
                  Pickup Closed{" "}
                </span>
                <span className="text-sm">• Opens at 11am CST</span>
              </h2>
              <p className="text-xs lg:text-sm ">
                This location is in a different time zone from you.
              </p>
            </div>
          </div>
          <div>
            <FaChevronRight />
          </div>
        </div> */}
      </div>

      {/* order section */}
      <OrderSetion />

      {/* edit details */}
      {openEditOrder && (
        <EditOrderDetails
          openEditOrder={openEditOrder}
          setOpenEditOrder={setOpenEditOrder}
        />
      )}

      {/* hours info */}
      {openHoursInfo && (
        <HoursInfoModal
          openHoursInfo={openHoursInfo}
          setOpenHoursInfo={setOpenHoursInfo}
        />
      )}

      {/* side bar */}
      {sideBar && (
        <div className="fixed top-0 h-screen bg-white shadow-xl w-80 z-50 animate-scaleIn">
          <div
            className="flex justify-end cursor-pointer transform transition-all duration-300 ease-in-out p-4"
            onClick={() => setSideBar(!sideBar)}
          >
            <X />
          </div>
          <hr className="my-5 text-gray-300" />
          <div>
            <h1 className="text-3xl font-semibold px-5">Hi there!</h1>
          </div>
          <div className="py-5">
            <div className="flex gap-2 items-center px-5 py-2">
              <Home />
              <span className="pt-1 text-xl">Start a New Order</span>
            </div>
            <div className="flex gap-2 items-center px-5">
              <User />
              <span className="pt-1 text-xl">Sign In/ Create Account</span>
            </div>
          </div>
        </div>
      )}

      {/* order cart */}
      {OrderCart && (
        <div className="fixed top-20 right-0 h-screen bg-white shadow-xl w-80 z-50 animate-scaleIn">
          <div
            className="flex justify-between cursor-pointer transform transition-all duration-300 ease-in-out p-4"
            onClick={() => setOrderCart(!OrderCart)}
          >
            <div className="text-xl font-semibold">Your Order</div>
            <div>
              <X />
            </div>
          </div>

          <hr className="my-2 text-gray-300" />

          <div className="flex flex-col justify-center items-center h-96 space-y-2">
            <ShoppingCartIcon size={32} />
            <p className="text-sm text-gray-600">your cart is empty</p>
            <button className="bg-black text-white px-20 py-2">
              Start Your Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrderPage;
