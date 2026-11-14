// Demo data used until a backend is wired up.
// Each tenant has a house rent plus monthly water and trash-collection bills.
// Payment tuples are [month, amount] and are normalised into payment objects.
const RAW_TENANTS = [
  { id: 1, name: "Grace Wanjiku", unit: "A1", type: "1 Bedroom", phone: "+254711000001", rent: 15000, water: 500, trash: 200, pay: [["2026-09", 15700], ["2026-10", 15700], ["2026-11", 15700]] },
  { id: 2, name: "John Otieno", unit: "A2", type: "1 Bedroom", phone: "+254711000002", rent: 15000, water: 500, trash: 200, pay: [["2026-09", 15700], ["2026-10", 15700]] },
  { id: 3, name: "Mary Achieng", unit: "B1", type: "2 Bedroom", phone: "+254711000003", rent: 25000, water: 700, trash: 300, pay: [["2026-09", 26000], ["2026-10", 26000], ["2026-11", 26000]] },
  { id: 4, name: "Peter Kamau", unit: "B2", type: "2 Bedroom", phone: "+254711000004", rent: 25000, water: 700, trash: 300, pay: [["2026-09", 26000], ["2026-10", 10000], ["2026-11", 10000]] },
  { id: 5, name: "Fatuma Hassan", unit: "B3", type: "2 Bedroom", phone: "+254711000005", rent: 25000, water: 700, trash: 300, pay: [["2026-09", 26000], ["2026-10", 26000], ["2026-11", 26000]] },
  { id: 6, name: "Daniel Mutua", unit: "Shop 1", type: "Shop", phone: "+254711000006", rent: 40000, water: 1000, trash: 500, pay: [["2026-09", 41500], ["2026-10", 41500], ["2026-11", 41500]] },
  { id: 7, name: "Lucy Njeri", unit: "Shop 2", type: "Shop", phone: "+254711000007", rent: 40000, water: 1000, trash: 500, pay: [["2026-09", 41500]] },
  { id: 8, name: "Samuel Kiptoo", unit: "A3", type: "1 Bedroom", phone: "+254711000008", rent: 15000, water: 500, trash: 200, pay: [["2026-09", 15700], ["2026-10", 15700]] },
];

export const seedTenants = RAW_TENANTS.map((tenant) => ({
  ...tenant,
  pay: tenant.pay.map(([month, amount], index) => ({
    m: month,
    a: amount,
    date: `${month}-05`,
    method: "M-Pesa",
    no: `RCT-${tenant.id}${index}`,
  })),
}));
