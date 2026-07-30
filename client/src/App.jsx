import { Routes, Route } from "react-router-dom";
import OfferHistory from "./pages/OfferHistory";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Candidates from "./pages/Candidates";
import Templates from "./pages/Templates";
import Offers from "./pages/Offers";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/candidates" element={<Candidates />} />
      <Route path="/templates" element={<Templates />} />
      <Route path="/offers" element={<Offers />} />
      <Route path="/offers/history" element={<OfferHistory />} />
    </Routes>
  );
}