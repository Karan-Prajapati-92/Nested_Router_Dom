import React from "react";

const Men = () => {
  const menProducts = [
    {
      id: 1,
      name: "Men's T-Shirt",
      price: "₹799",
      brand: "Nike",
    },
    {
      id: 2,
      name: "Blue Jeans",
      price: "₹1,499",
      brand: "Levi's",
    },
    {
      id: 3,
      name: "Running Shoes",
      price: "₹2,999",
      brand: "Adidas",
    },
    {
      id: 4,
      name: "Casual Shirt",
      price: "₹1,199",
      brand: "Puma",
    },
  ];

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4">Men's Collection</h2>

      <div className="grid grid-cols-2 gap-4">
        {menProducts.map((item) => (
          <div
            key={item.id}
            className="border rounded-lg p-4 shadow-md"
          >
            <h3 className="text-xl font-bold">{item.name}</h3>
            <p>Brand: {item.brand}</p>
            <p className="text-green-600 font-semibold">{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Men;