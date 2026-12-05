
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import CustomerDashboard from "./pages/CustomerDashboard";
import ServiceProviderDashboard from "./pages/ServiceProviderDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import ServiceCategory from "./pages/ServiceCategory";
import ServiceDetails from "./pages/ServiceDetails";
import ServiceProviders from "./pages/ServiceProviders";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";
import Notifications from "./pages/Notifications";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboards */}
        <Route
          path="/customer-dashboard"
          element={<CustomerDashboard />}
        />

        <Route
          path="/provider-dashboard"
          element={<ServiceProviderDashboard />}
        />

        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

        {/* Service Pages */}
        <Route
          path="/services/:categoryName"
          element={<ServiceCategory />}
        />

        <Route
          path="/services/:categoryName/:serviceName"
          element={<ServiceDetails />}
        />

        <Route
          path="/service-providers/:categoryName/:serviceName"
          element={<ServiceProviders />}
        />

        {/* Booking Pages */}
        <Route
          path="/booking/:categoryName/:serviceName/:providerId"
          element={<Booking />}
        />

        <Route
          path="/my-bookings"
          element={<MyBookings />}
        />

        {/* Notifications */}
        <Route
          path="/notifications"
          element={<Notifications />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
