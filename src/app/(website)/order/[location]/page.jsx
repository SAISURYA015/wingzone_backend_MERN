import ViewAllLocations from "../../_components/ViewAllLocations";


export default async function OrderPage({ params }) {
  const { location } = await params;

  const decodedLocation = decodeURIComponent(location);

  const locationsData = [
    // ================= HYDERABAD =================
    {
      city: "Hyderabad",
      area: "Jubilee Hills",
      name: "JUBILEE HILLS",
      address:
        "Building 806, Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033",
      phone: "7510123456",
      lat: 17.4326,
      lng: 78.4071,
    },
    {
      city: "Hyderabad",
      area: "Gachibowli",
      name: "GACHIBOWLI",
      address:
        "South India Shopping Mall, Gachibowli, Hyderabad, Telangana 500081",
      phone: "9646123456",
      lat: 17.4401,
      lng: 78.3489,
    },
    {
      city: "Hyderabad",
      area: "Kokapet",
      name: "KOKAPET",
      address:
        "One Golden Mile, Golden Mile Road, Kokapet, Hyderabad, Telangana 500075",
      phone: "8008604800",
      lat: 17.39,
      lng: 78.33,
    },
    {
      city: "Hyderabad",
      area: "Airport",
      name: "HYDERABAD AIRPORT",
      address:
        "Aero Plaza, Rajiv Gandhi International Airport, Shamshabad, Telangana 500409",
      phone: "9336445566",
      lat: 17.2403,
      lng: 78.4294,
    },
    {
      city: "Hyderabad",
      area: "Kompally",
      name: "KOMPALLY",
      address:
        "Cine Planet, Damro Building, Kompally, Hyderabad, Telangana 500014",
      phone: "9336445566",
      lat: 17.542,
      lng: 78.4875,
    },

    // ================= BANGALORE =================
    {
      city: "Bangalore",
      area: "PhoenixMall",
      name: "PHOENIX MALL",
      address:
        "Phoenix Marketcity, Whitefield Main Road, Mahadevapura, Bengaluru 560048",
      phone: "7892152279",
      lat: 12.9975,
      lng: 77.6963,
    },
    {
      city: "Bangalore",
      area: "BTM Layout",
      name: "BTM LAYOUT",
      address: "100 Feet Road, BTM Layout, Bengaluru",
      phone: "6360198721",
      lat: 12.9166,
      lng: 77.6101,
    },
    {
      city: "Bangalore",
      area: "JP Nagar",
      name: "JP NAGAR",
      address: "JP Nagar, Bengaluru",
      phone: "6360198721",
      lat: 12.9105,
      lng: 77.5803,
    },
    {
      city: "Bangalore",
      area: "Indiranagar",
      name: "INDIRANAGAR",
      address: "100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038",
      phone: "6360198721",
      lat: 12.9719,
      lng: 77.6412,
    },
    {
      city: "Bangalore",
      area: "Airport Quad",
      name: "BANGALORE AIRPORT QUAD",
      address: "Kempegowda International Airport, Bengaluru 560300",
      phone: "8951144608",
      lat: 13.1986,
      lng: 77.7066,
    },
    {
      city: "Bangalore",
      area: "Falcon Mall",
      name: "FALCON MALL",
      address: "Forum South Bangalore Mall, Konanakunte Cross, Bengaluru",
      phone: "7259558576",
      lat: 12.8895,
      lng: 77.5813,
    },
  ];

  return (
    <div>
      <ViewAllLocations
        locationsData={locationsData}
        locationName={decodedLocation}
      />
      
    </div>
  );
}
