import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Details from "./pages/Details";
import Checkout from "./pages/Checkout";
import Result from "./pages/Result";
import Navbar from "./components/Navbar";
import Bookings from "./pages/Bookings";

import './App.css'
export default function App() {
  return (
    <BrowserRouter>
     <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experience/:id" element={<Details />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/result" element={<Result />} />
        <Route path="/result" element={<Result />} />
  <Route path="/bookings" element={<Bookings />} />
      </Routes>
    </BrowserRouter>
  );
}
