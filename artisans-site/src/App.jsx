import Footer from "./components/Footer";
import ArtisanDetail from "./pages/ArtisanDetail";
import "./App.css";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Batiment from "./pages/Batiment";
import Services from "./pages/Services";
import Fabrication from "./pages/Fabrication";
import Alimentation from "./pages/Alimentation";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

function App() {
  const [search, setSearch] = useState("");

  return (
    <BrowserRouter>
      <Navbar search={search} setSearch={setSearch} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/batiment" element={<Batiment search={search} />} />
        <Route path="/services" element={<Services search={search} />} />
        <Route path="/Fabrication" element={<Fabrication search={search} />} />
        <Route path="/alimentation" element={<Alimentation search={search} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/artisan" element={<ArtisanDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;