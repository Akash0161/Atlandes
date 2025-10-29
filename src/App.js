import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Components/HomePage";
import Forgings from "./Components/Forgings"; 
import Pump from "./Components/Pump";
import Fabricated from "./Components/Fabricated";
import PrecisionMachined from "./Components/Precision";
import Scrolltop from "./Components/Scrolltop";

function App() {
  return (
    <Router>
      <Navbar />
      <Scrolltop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/forgings" element={<Forgings />} />
        <Route path="/pumps" element={<Pump />} />
        <Route path="/fabricated" element={<Fabricated />} />
        <Route path="/precision" element={<PrecisionMachined />} />
      </Routes>
    </Router>
  );
}

export default App;
