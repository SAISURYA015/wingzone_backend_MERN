"use client";
import { useLocation } from "@/context/LocationContext";
import { useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function LocationComponent() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState("");
  const [showPopup, setShowPopup] = useState(true); // show your custom UI first
  const { setUserLocation } = useLocation();

  const getLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });

         setUserLocation(coords); // ✅ ADD THIS LINE HERE
        setShowPopup(false); // Hide popup on success
      },
      (err) => {
        setError(err.message);
        setShowPopup(false); // ✅ also close popup on error
      },
    );
  };

  return (
    <div className="relative">
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-[70%] max-w-sm overflow-hidden">
            <div className="flex flex-col items-center px-6 py-6">
              <FaMapMarkerAlt className="text-[#d84c2b] text-4xl mb-3" />

              <p className="text-sm text-center">
                Allow <b className="text-[#d84c2b]">Wing Zone's</b> to access
                this device location
              </p>
            </div>

            {/* FOOTER BUTTONS */}
            <div className="flex border-t">
              <button
                // onClick={() => setShowPopup(false)}
                onClick={() => {
                  setShowPopup(false);
                  setUserLocation(null); // ✅ fallback state
                }}
                className="w-1/2 py-3 text-gray-500 text-lg font-medium cursor-pointer
    hover:bg-gray-100 hover:text-black transition-all duration-300"
              >
                Ask Later
              </button>

              <button
                onClick={getLocation}
                className="w-1/2 py-3 bg-[#d84c2b] text-white border border-[#d84c2b]
    hover:bg-white hover:text-[#d84c2b] text-lg font-semibold cursor-pointer
    transition-all duration-300 hover:scale-105"
              >
                Allow
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Show Data */}
      {/* <div className="p-4">
        {location && (
          <p className="mt-3">
            <b>Latitude:</b> {location.lat} <br />
            <b>Longitude:</b> {location.lon}
          </p>
        )}

        {error && <p className="text-red-500 mt-2">{error}</p>}
      </div> */}
      <div>
        {location && ""}

        {error && <p className="text-red-500 mt-2">{error}</p>}
      </div>
    </div>
  );
}

// "use client";

// import { useEffect, useState } from "react";
// import { useLocation } from "@/context/LocationContext";
// import { FaMapMarkerAlt } from "react-icons/fa";

// export default function LocationComponent() {
//   const [location, setLocation] = useState(null);
//   const [error, setError] = useState("");
//   const [showPopup, setShowPopup] = useState(false);

//   const { setUserLocation } = useLocation();

//   // ✅ Show popup only first time
//   useEffect(() => {
//     const alreadyAsked = localStorage.getItem("locationPermission");

//     if (!alreadyAsked) {
//       setShowPopup(true);
//     }
//   }, []);

//   // ✅ Get Location
//   const getLocation = () => {
//     if (!navigator.geolocation) {
//       setError("Geolocation not supported by your browser.");
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         const coords = {
//           lat: position.coords.latitude,
//           lon: position.coords.longitude,
//         };

//         setLocation(coords);
//         setUserLocation(coords);

//         localStorage.setItem("locationPermission", "done"); // ✅ save flag
//         setShowPopup(false);
//       },
//       (err) => {
//         setError(err.message);

//         localStorage.setItem("locationPermission", "done"); // optional
//         setShowPopup(false);
//       }
//     );
//   };

//   // ✅ Handle Ask Later
//   const handleAskLater = () => {
//     localStorage.setItem("locationPermission", "done");
//     setShowPopup(false);
//   };

//   return (
//     <div className="relative">
//       {/* ✅ POPUP */}
//       {showPopup && (
//         <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//           <div className="bg-white rounded-xl shadow-xl w-[70%] max-w-sm overflow-hidden">
//             <div className="flex flex-col items-center px-6 py-6">
//               <FaMapMarkerAlt className="text-[#d84c2b] text-4xl mb-3" />

//               <p className="text-sm text-center">
//                 Allow <b className="text-[#d84c2b]">Wing Zone</b> to access
//                 this device location
//               </p>
//             </div>

//             {/* FOOTER BUTTONS */}
//             <div className="flex border-t">
//               <button
//                 onClick={handleAskLater}
//                 className="w-1/2 py-3 text-gray-500 text-lg font-medium cursor-pointer
//                 hover:bg-gray-100 hover:text-black transition-all duration-300"
//               >
//                 Ask Later
//               </button>

//               <button
//                 onClick={getLocation}
//                 className="w-1/2 py-3 bg-[#d84c2b] text-white border border-[#d84c2b]
//                 hover:bg-white hover:text-[#d84c2b] text-lg font-semibold cursor-pointer
//                 transition-all duration-300 hover:scale-105"
//               >
//                 Allow
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ✅ Error Message */}
//       {error && <p className="text-red-500 mt-2 text-center">{error}</p>}
//     </div>
//   );
// }
