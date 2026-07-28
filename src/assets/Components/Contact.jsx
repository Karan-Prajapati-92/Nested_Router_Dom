import React from "react";
import { Link, Outlet } from "react-router-dom";

const Contact = () => {
  return (
    <>
    

      <div className="flex justify-center gap-8 text-3xl font-semibold my-8">
        <Link className="px-6 py-3 rounded-lg" to="/contact/men">Men</Link>
        <Link className="px-6 py-3 rounded-lg" to="/contact/women">Women</Link>
      </div>

      <Outlet />
    </>
  );
};

export default Contact;