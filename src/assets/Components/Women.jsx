import React from "react";

const Women = () => {
  const womenProducts = [
    {
      id: 1,
      name: "Women's Kurti",
      price: "₹999",
      brand: "Biba",
    },
    {
      id: 2,
      name: "Handbag",
      price: "₹1,499",
      brand: "Lavie",
    },
    {
      id: 3,
      name: "Heels",
      price: "₹2,199",
      brand: "Metro",
    },
    {
      id: 4,
      name: "Floral Dress",
      price: "₹1,799",
      brand: "Zara",
    },
  ];

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4">Women's Collection</h2>

      <div className="grid grid-cols-2 gap-4">
        {womenProducts.map((item) => (
          <div
            key={item.id}
            className="border rounded-lg p-4 shadow-md"
          >
            <h3 className="text-xl font-bold">{item.name}</h3>
            <p>Brand: {item.brand}</p>
            <p className="text-pink-600 font-semibold">{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Women;