import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./components/userRegister";
import Login from "./components/userLogin";
import Dashboard from "./components/dashboard";
import Mall from "./components/mall";
import Food from "./components/food";
import Welcome from "./components/welcome";
import Book from "./components/booking";
import Manage from "./components/management";
import Seat from "./components/seatPage";
import MallFood from "./components/mallFood";

import UserOrders from "./components/userOrders";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/booking" element={<Book />} />
        <Route path="/management" element={<Manage />} />
        <Route path="/mall" element={<Mall />} />
        <Route path="/food" element={<Food />} />
        <Route path="/seatPage" element={<Seat />} />
        <Route path="/mallFood" element={<MallFood />} />
        <Route path="/my-orders" element={<UserOrders />} />
      </Routes>
    </Router>
  );
}

export default App;
