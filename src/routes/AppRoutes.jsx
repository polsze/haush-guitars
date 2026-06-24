import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Artists from "../pages/Artists";
import Instruments from "../pages/Instruments";
import Contact from "../pages/Contact";
import InstrumentDetail from "../pages/instruments/InstrumentDetail";
import ArtistDetail from "../pages/artists/ArtistDetail";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/artists" element={<Artists />} />
      <Route path="/artists/:slug" element={<ArtistDetail />} />
      <Route path="/instruments" element={<Instruments />} />
      <Route path="/instruments/:slug" element={<InstrumentDetail />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default AppRoutes;