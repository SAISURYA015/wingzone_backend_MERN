

"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useEffect } from "react";
import L from "leaflet";

/* FIX MARKER ICON ISSUE */
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

/* AUTO FLY TO LOCATION */
function FlyToLocation({ location }) {
  const map = useMap();

  useEffect(() => {
    if (location?.latitude && location?.longitude) {
      map.flyTo([location.latitude, location.longitude], 14, {
        duration: 1.5,
      });
    }
  }, [location, map]);

  return null;
}

export default function LeafletMap({ locations = [], selectedLocation }) {
  const defaultPosition = [17.385044, 78.486671];

  return (
    <MapContainer
      center={defaultPosition}
      zoom={11}
      style={{ height: "100%", width: "100%" }}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Fly to selected */}
      <FlyToLocation location={selectedLocation} />

      {/* SAFE MARKERS */}
      {locations
        .filter(
          (loc) =>
            loc.latitude !== undefined &&
            loc.longitude !== undefined
        )
        .map((loc) => (
          <Marker
            key={loc._id}
            position={[loc.latitude, loc.longitude]}
          >
            <Popup>
              <div>
                <h3 style={{ fontWeight: "bold" }}>
                  {loc.name}
                </h3>

                <p>{loc.address}</p>

                <p>{loc.mobileNumber}</p>

                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${loc.latitude},${loc.longitude}`}
                  target="_blank"
                >
                  Get Directions
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
    </MapContainer>
  );
}

// "use client";

// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
//   useMap,
// } from "react-leaflet";
// import { useEffect } from "react";
// import L from "leaflet";

// delete L.Icon.Default.prototype._getIconUrl;

// L.Icon.Default.mergeOptions({
//   iconRetinaUrl:
//     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
//   iconUrl:
//     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
//   shadowUrl:
//     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
// });

// let selectedIcon;
// if (typeof window !== "undefined") {
//   selectedIcon = new L.Icon({
//     iconUrl: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
//     iconSize: [30, 30],
//   });
// }

// function FlyToLocation({ location }) {
//   const map = useMap();

//   useEffect(() => {
//     if (
//       map &&
//       location &&
//       typeof location.latitude === "number"
//     ) {
//       map.flyTo([location.latitude, location.longitude], 18);
//     }
//   }, [location]);

//   return null;
// }

// export default function LeafletMap({
//   locations = [],
//   selectedLocation,
// }) {
//   const defaultPosition = [17.385044, 78.486671];

//   return (
//     <MapContainer
//       center={defaultPosition}
//       zoom={15}
//       style={{ height: "100%", width: "100%" }}
//     >
//       <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

//       <FlyToLocation location={selectedLocation} />

//       {Array.isArray(locations) &&
//         locations
//           .filter(
//             (loc) =>
//               typeof loc.latitude === "number" &&
//               typeof loc.longitude === "number"
//           )
//           .map((loc) => (
//             <Marker
//               key={loc._id}
//               position={[loc.latitude, loc.longitude]}
//               icon={
//                 selectedLocation?._id === loc._id
//                   ? selectedIcon
//                   : undefined
//               }
//             >
//               <Popup>
//                 <b>{loc.name}</b>
//                 <p>{loc.address}</p>
//               </Popup>
//             </Marker>
//           ))}
//     </MapContainer>
//   );
// }