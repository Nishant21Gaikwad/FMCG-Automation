// RFP list data
const rfpData = [
  {
    id: 1,
    title: "Supply of 3C 240mm² Power Cables",
    dueDate: "2025-02-12",
    status: "Pending"
  },
  {
    id: 2,
    title: "HT Cable Tender – State PSU",
    dueDate: "2025-02-15",
    status: "In Progress"
  }
];

// Extracted technical specs
const specs = {
  conductor: "Aluminium",
  insulation: "XLPE",
  voltage: "1.1 kV",
  armouring: "Steel Wire Armoured",
  standard: "IS 7098"
};

// SKU Matches
const skuMatches = [
  { sku: "SKU-A240-3C-XLPE", match: 94 },
  { sku: "SKU-A240-IS7098", match: 91 },
  { sku: "SKU-A240-3C-AL-SW", match: 88 }
];

// Pricing data
const pricing = {
  quantity: 1500,
  unitPrice: 480,
  testCost: 2500
};
