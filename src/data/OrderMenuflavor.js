// export const choose2Flavor = [
//   { title: "Heat BBQ", Quantity: 20 },
//   { title: "Zone Sauce", Quantity: 20 },
//   { title: "Korean BBQ", Quantity: 20 },
//   { title: "Korean BBQ", Quantity: 20 },
// ];

// export const chooseALargeSide = [
//   { title: "Big Tots", checked: true },
//   { title: "Large Fries", checked: true },
//   { title: "Loaded Tots", checked: true, rate: "$4.50" },
// ];

// export const cookingInstructions = [{ title: "Extra Crispy", checked: true }];

// export const choose2DippingSauces = [
//   { title: "Ranch", Quantity: 2 },
//   { title: "No Dip", Quantity: 2 },
// ];

// export const menuSections = [
//   {
//     id: "choose2flavors",
//     label: "Choose 2 Flavours",
//     type: "quantity",
//     min: 1,
//     max: 20,
//     limitText: "select a total of 20",
//     data: choose2Flavor,
//   },
//   {
//     id: "choosealargeside",
//     label: "Choose a Large Side",
//     type: "checkbox",
//     data: chooseALargeSide,
//   },
//   {
//     id: "cookinginstructions",
//     label: "Cooking Instructions",
//     type: "checkbox",
//     data: cookingInstructions,
//   },
//   {
//     id: "choose2dippingsauces",
//     label: "Choose 2 Dipping Sauces",
//     type: "quantity",
//     limitText: "select a total of 20",
//     default: "active",
//     min: 1,
//     max: 20,
//     data: choose2DippingSauces,
//   },
// ];
export const choose2Flavor = [
  { title: "Heat BBQ", qty: 0 },
  { title: "Zone Sauce", qty: 0 },
  { title: "Korean BBQ", qty: 0 },
];

export const chooseALargeSide = [
  { title: "Big Tots", checked: false },
  { title: "Large Fries", checked: false },
  { title: "Loaded Tots", checked: false, rate: "$4.50" },
];

export const cookingInstructions = [
  { title: "Extra Crispy", checked: false },
];

export const choose2DippingSauces = [
  { title: "Ranch", qty: 0 },
  { title: "No Dip", qty: 0 },
];

export const menuSections = [
  {
    id: "choose2flavors",
    label: "Choose 2 Flavours",
    type: "quantity",
    min: 1,
    max: 20,
    limitText: "Select a total of 20",
    data: choose2Flavor,
  },
  {
    id: "choosealargeside",
    label: "Choose a Large Side",
    type: "checkbox",
    data: chooseALargeSide,
  },
  {
    id: "cookinginstructions",
    label: "Cooking Instructions",
    type: "checkbox",
    data: cookingInstructions,
  },
  {
    id: "choose2dippingsauces",
    label: "Choose 2 Dipping Sauces",
    type: "quantity",
    min: 1,
    max: 20,
    default: "active",
    limitText: "Select a total of 20",
    data: choose2DippingSauces,
  },
];