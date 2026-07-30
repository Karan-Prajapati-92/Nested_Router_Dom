import React from "react";
import { Link, Outlet } from "react-router-dom";

const Product = () => {
  return (
    <>
    

      <div className="flex justify-center gap-8 text-3xl font-semibold my-8">
        <Link className="px-6 py-3 rounded-lg" to="/product/men">Men</Link>
        <Link className="px-6 py-3 rounded-lg" to="/product/women">Women</Link>
      </div>

      <Outlet />
    </>
  );
};

export default Product;