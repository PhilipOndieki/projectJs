// data.mjs holds payments.
const payments = [
    { id: 1, tenant: { name: "Wanjiru", unit: "A1", phone: "0711000001" }, amount: 15000, method: "M-Pesa", tags: ["rent", "on-time"] },
    { id: 2, tenant: { name: "Otieno", unit: "B2", phone: "0711000002" }, amount: 12000, method: "Cash", tags: ["rent"] },
    { id: 3, tenant: { name: "Kamau", unit: "A3", phone: "0711000003" }, amount: 15000, tags: ["rent", "late"] },
    { id: 4, tenant: { name: "Achieng", unit: "C1", phone: "0711000004" }, amount: 5000, method: "M-Pesa", tags: ["deposit"] },
    { id: 5, tenant: { name: "Mwangi", unit: "B1", phone: "0711000005" }, amount: 12000, method: "Bank", tags: ["rent", "late"] },
    { id: 6, tenant: { name: "Njeri", unit: "A2", phone: "0711000006" }, amount: 8000, tags: ["water"] },
];

export default payments;

