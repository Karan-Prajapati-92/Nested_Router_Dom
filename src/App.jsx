import React from "react";
import Navbar from "./assets/Components/Navbar";
import Footer from "./assets/Components/Footer";
import { Route, Routes } from "react-router-dom";
import Home from "./assets/Components/Home";
import About from "./assets/Components/About";

import Contact from "./assets/Components/Contact";

import NotFound from "./assets/Components/NotFound";
import Men from "./assets/Components/Men";
import Women from "./assets/Components/Women";

const App = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main className="page-container pt-6 pb-24">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />}>
            <Route path="men" element={<Men />} />
            <Route path="women" element={<Women />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;
