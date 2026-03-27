// import { create } from "zustand";

// const useStore = create((set) => ({
//   locationData: [],
//   storeData: [],
//   loading: true,

//   city: "",
//   area: "",

//   setCity: (city) => set({ city, area: "" }),
//   setArea: (area) => set({ area }),

//   fetchData: async () => {
//     try {
//       const [locRes, storeRes] = await Promise.all([
//         fetch("http://localhost:4000/api/locations"),
//         fetch("http://localhost:4000/api/stores"),
//       ]);

//       const locData = await locRes.json();
//       const storeData = await storeRes.json();

//       set({
//         locationData: locData,
//         storeData: storeData,
//         loading: false,
//       });
//     } catch (err) {
//       console.error(err);
//       set({ loading: false });
//     }
//   },
//   // ✅ filtered stores
//   filteredStores: () => {
//     const { storeData, city, area } = get();

//     return storeData.filter((store) => {
//       if (area) return store.name === area;
//       if (city) return store.city === city;
//       return true;
//     });
//   },
// }));

// export default useStore;

// import { create } from "zustand";

// const useStore = create((set, get) => ({
//   locationData: [],
//   storeData: [],
//   loading: false,

//   city: "",
//   area: "",

//   setCity: (city) =>
//     set({
//       city,
//       area: "",
//     }),

//   setArea: (area) => set({ area }),

//   fetchData: async () => {
//     const { locationData, storeData } = get();

//     if (locationData.length && storeData.length) return;

//     set({ loading: true });

//     try {
//       const [locRes, storeRes] = await Promise.all([
//         fetch("http://localhost:4000/api/locations"),
//         fetch("http://localhost:4000/api/stores"),
//       ]);

//       const locData = await locRes.json();
//       const storeData = await storeRes.json();

//       set({
//         locationData: locData,
//         storeData: storeData.stores || storeData,
//         loading: false,
//       });
//     } catch (err) {
//       console.error(err);
//       set({ loading: false });
//     }
//   },

//   // ✅ NOW WORKS
//   filteredStores: () => {
//     const { storeData, city, area } = get();

//     return storeData.filter((store) => {
//       if (area) return store.name === area;
//       if (city) return store.city === city;
//       return true;
//     });
//   },
// }));

// export default useStore;

import { create } from "zustand";

export const useStore = create((set, get) => ({
  locationData: [],
  storeData: [],
  loading: false,

  city: "",
  area: "",

  setCity: (city) => set({ city, area: "" }),
  setArea: (area) => set({ area }),

  fetchData: async () => {
    const { locationData, storeData } = get();

    if (locationData.length && storeData.length) return;

    set({ loading: true });

    try {
      const [locRes, storeRes] = await Promise.all([
        fetch("http://localhost:4000/api/locations"),
        fetch("http://localhost:4000/api/stores"),
      ]);

      const locData = await locRes.json();
      const storeData = await storeRes.json();

      set({
        locationData: locData,
        storeData: storeData.stores || storeData,
        loading: false,
      });
    } catch {
      console.error(err);
      set({ loading: false });
    }
  },

  filteredStores: () => {
    const { storeData, city, area } = get();

    return storeData.filter((store) => {
      if (area) return store.name === area;
      if (city) return store.city === city;
      return true;
    });
  },
}));
