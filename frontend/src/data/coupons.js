const coupons = [
  {
    code: "SAVE10",
    type: "percentage",
    value: 10,
    minOrder: 1000,
    description: "10% OFF on orders above ₹1,000",
  },
  {
    code: "SAVE20",
    type: "percentage",
    value: 20,
    minOrder: 5000,
    description: "20% OFF on orders above ₹5,000",
  },
  {
    code: "FLAT200",
    type: "fixed",
    value: 200,
    minOrder: 1000,
    description: "₹200 OFF on orders above ₹1,000",
  },
  {
    code: "WELCOME15",
    type: "percentage",
    value: 15,
    minOrder: 2000,
    description: "15% OFF on orders above ₹2,000",
  },
];

export default coupons;