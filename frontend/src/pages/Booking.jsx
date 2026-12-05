
import { useLocation, useParams, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { addNotification } from "../utils/notifications";

function Booking() {
  const { categoryName, serviceName } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const category = decodeURIComponent(categoryName);
  const service = decodeURIComponent(serviceName);
  const provider = location.state?.provider;

  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newBooking = {
      id: Date.now(),
      category,
      service,
      providerName: provider.name,
      providerPrice: provider.price,
      bookingDate,
      bookingTime,
      address,
      phone,
      notes,
      status: "Pending",
    };

    const existingBookings = JSON.parse(
      localStorage.getItem("myBookings") || "[]"
    );

    existingBookings.push(newBooking);

    localStorage.setItem("myBookings", JSON.stringify(existingBookings));

    // Create customer booking notification
    addNotification({
      title: "Booking Successful!",
      message: `Your ${service} booking with ${provider.name} has been submitted successfully.`,
      bookingId: newBooking.id,
      type: "booking",
    });

    alert("Your booking has been saved successfully!");

    navigate("/my-bookings");
  };

  if (!provider) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Provider details not found
        </h1>
        <Link
          to="/"
          className="mt-4 rounded-lg bg-blue-600 px-6 py-3 text-white"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <Link
          to={`/service-providers/${encodeURIComponent(category)}/${encodeURIComponent(service)}`}
          className="text-blue-600 hover:underline"
        >
          ← Back to Providers
        </Link>

        <div className="mt-8 rounded-2xl bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-bold text-slate-800">
            Book Your Service
          </h1>

          <p className="mt-2 text-slate-600">
            Complete the form to request your service.
          </p>

          <div className="mt-6 rounded-xl bg-blue-50 p-5">
            <h2 className="font-bold text-slate-800">Booking Details</h2>
            <p className="mt-2 text-slate-600">Category: {category}</p>
            <p className="text-slate-600">Service: {service}</p>
            <p className="text-slate-600">Provider: {provider.name}</p>
            <p className="mt-2 font-bold text-blue-700">
              Price: {provider.price}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Booking Date
              </label>
              <input
                type="date"
                required
                min={new Date().toISOString().split("T")[0]}
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Preferred Time
              </label>
              <input
                type="time"
                required
                value={bookingTime}
                onChange={(e) => setBookingTime(e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Service Address
              </label>
              <textarea
                required
                rows="3"
                placeholder="Enter your full address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Contact Number
              </label>
              <input
                type="tel"
                required
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Additional Notes (Optional)
              </label>
              <textarea
                rows="3"
                placeholder="Any special requirements?"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-3"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Confirm Booking →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Booking;
