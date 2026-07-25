import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import VIP from "./pages/VIP";
import Results from "./pages/Results";
import Contact from "./pages/Contact";
import FreeBetPage from "./pages/FreeBetPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/vip" element={<VIP />} />
      <Route path="/results" element={<Results />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/free-bet" element={<FreeBetPage />} />
    </Routes>
  );
}

export default App;